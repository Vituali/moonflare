import { useState, useEffect, useRef, useMemo } from "react";
import { ChessBoard, type Move } from "./chess-board";
import { v4 as uuidv4 } from "uuid";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get, onValue, push, remove } from "firebase/database";

// Firebase config (same project as hosting)
const firebaseConfig = {
  apiKey: "AIzaSyBQ9qX8vQ9qX8vQ9qX8vQ9qX8vQ9qX8vQ",
  authDomain: "moonflare-portifolio.firebaseapp.com",
  databaseURL: "https://moonflare-portifolio-default-rtdb.firebaseio.com",
  projectId: "moonflare-portifolio",
  storageBucket: "moonflare-portifolio.appspot.com",
  messagingSenderId: "609523155030",
  appId: "1:609523155030:web:moonflare-chess"
};

// Initialize Firebase
let app: any;
let db: any;
try {
  app = initializeApp(firebaseConfig);
  db = getDatabase(app);
} catch (e) {
  console.error("Firebase init error:", e);
}

type PlayerColor = "white" | "black";

export function ChessGame({ roomCode, isHost }: { roomCode?: string; isHost?: boolean }) {
  const [myColor, setMyColor] = useState<PlayerColor | null>(null);
  const opponentColor = useMemo(() => myColor === "white" ? "black" : "white", [myColor]);
  const [roomId, setRoomId] = useState<string>(roomCode || "");
  const [isConnected, setIsConnected] = useState(false);
  const [whoseTurn, setWhoseTurn] = useState<PlayerColor | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [remoteMove, setRemoteMove] = useState<Move | null>(null);
  const [status, setStatus] = useState<string>("Initializing...");

  // WebRTC PeerConnection refs
  const peerConnections = useRef<Map<string, RTCPeerConnection>>(new Map());
  const dataChannels = useRef<Map<string, RTCDataChannel>>(new Map());

  // Generate room code if not provided
  const roomGenerated = useRef(false);
  useEffect(() => {
    if (!roomCode && !roomGenerated.current) {
      roomGenerated.current = true;
      setRoomId(`room-${uuidv4()}`);
    }
  }, [roomCode]);

  // Initialize as host or client
  const initialized = useRef(false);
  useEffect(() => {
    if (!roomId || initialized.current) return;
    initialized.current = true;

    if (isHost) {
      // Host
      initHost(roomId);
    } else {
      // Client
      initClient(roomId);
    }
  }, [roomId, isHost]);

  const initHost = async (rid: string) => {
    try {
      setStatus("Creating game room...");
      setMyColor("white");
      setWhoseTurn("white");

      const pc = new RTCPeerConnection({
        iceServers: [
          { urls: "stun:stun.l.google.com:19302" },
          { urls: "stun:stun1.l.google.com:19302" }
        ]
      });

      const dc = pc.createDataChannel("chess-moves", { protocol: "json" });
      
      dc.onopen = () => {
        setIsConnected(true);
        setStatus("Connected! Your turn (White)");
      };
      
      dc.onmessage = (event) => {
        const move = JSON.parse(event.data as string);
        setRemoteMove(move);
        setWhoseTurn("white"); // After black moves, it's white's turn
      };

      peerConnections.current.set("host", pc);
      dataChannels.current.set("host", dc);

      // Create offer
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      // Save offer to Firebase
      const roomRef = ref(db, `rooms/${rid}`);
      await set(roomRef, {
        offer: {
          type: offer.type,
          sdp: offer.sdp
        },
        createdAt: Date.now()
      });

      // Listen for answer
      const answerRef = ref(db, `rooms/${rid}/answer`);
      onValue(answerRef, async (snapshot) => {
        const answer = snapshot.val();
        if (answer && pc.signalingState === "have-local-offer") {
          await pc.setRemoteDescription(new RTCSessionDescription(answer));
          setStatus("Opponent joined! Your turn (White)");
        }
      });

      // Handle ICE candidates
      pc.onicecandidate = (event) => {
        if (event.candidate) {
          const candidatesRef = ref(db, `rooms/${rid}/hostCandidates`);
          push(candidatesRef, event.candidate.toJSON());
        }
      };

      // Listen for client ICE candidates
      const clientCandidatesRef = ref(db, `rooms/${rid}/clientCandidates`);
      onValue(clientCandidatesRef, (snapshot) => {
        const candidates = snapshot.val();
        if (candidates) {
          Object.values(candidates).forEach((candidate: any) => {
            pc.addIceCandidate(new RTCIceCandidate(candidate)).catch(e => console.error(e));
          });
        }
      });

      setStatus("Waiting for opponent to join...");
    } catch (error) {
      console.error("Host init error:", error);
      setStatus("Error creating game");
    }
  };

  const initClient = async (rid: string) => {
    try {
      setStatus("Joining game room...");
      setMyColor("black");

      const pc = new RTCPeerConnection({
        iceServers: [
          { urls: "stun:stun.l.google.com:19302" },
          { urls: "stun:stun1.l.google.com:19302" }
        ]
      });

      pc.ondatachannel = (event) => {
        const dc = event.channel;
        dc.onopen = () => {
          setIsConnected(true);
          setWhoseTurn("white");
          setStatus("Connected! Waiting for White's move");
        };
        dc.onmessage = (event) => {
          const move = JSON.parse(event.data as string);
          setRemoteMove(move);
          setWhoseTurn("black"); // After white moves, it's black's turn
        };
        dataChannels.current.set("client", dc);
      };

      peerConnections.current.set("client", pc);

      // Get offer from Firebase
      const roomRef = ref(db, `rooms/${rid}`);
      const snapshot = await get(roomRef);
      const roomData = snapshot.val();

      if (!roomData || !roomData.offer) {
        setStatus("Room not found. Check the code.");
        return;
      }

      await pc.setRemoteDescription(new RTCSessionDescription(roomData.offer));

      // Create answer
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      // Save answer to Firebase
      await set(ref(db, `rooms/${rid}/answer`), {
        type: answer.type,
        sdp: answer.sdp
      });

      // Handle ICE candidates
      pc.onicecandidate = (event) => {
        if (event.candidate) {
          const candidatesRef = ref(db, `rooms/${rid}/clientCandidates`);
          push(candidatesRef, event.candidate.toJSON());
        }
      };

      // Listen for host ICE candidates
      const hostCandidatesRef = ref(db, `rooms/${rid}/hostCandidates`);
      onValue(hostCandidatesRef, (snapshot) => {
        const candidates = snapshot.val();
        if (candidates) {
          Object.values(candidates).forEach((candidate: any) => {
            pc.addIceCandidate(new RTCIceCandidate(candidate)).catch(e => console.error(e));
          });
        }
      });

      setStatus("Connected! Waiting for White's move");
    } catch (error) {
      console.error("Client init error:", error);
      setStatus("Error joining game");
    }
  };

  const onMove = (move: Move) => {
    if (whoseTurn === null) return;

    // Only allow moves when it's this player's turn
    if ((whoseTurn === "white" && myColor !== "white") ||
        (whoseTurn === "black" && myColor !== "black")) {
      return;
    }

    // Send move via data channel
    const dc = dataChannels.current.get(myColor === "white" ? "host" : "client");
    if (dc && dc.readyState === "open") {
      dc.send(JSON.stringify(move));
    }

    // Update turn
    setWhoseTurn(myColor === "white" ? "black" : "white");
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      peerConnections.current.forEach((pc) => pc.close());
      dataChannels.current.forEach((dc) => dc.close());
    };
  }, []);

  return (
    <div className="chess-game-wrapper">
      <h2>Chess Game{roomId ? ` - Room: ${roomId}` : ""}</h2>
      
      <div className="game-status">
        <p>{status}</p>
        {myColor && (
          <div>
            <p>You are: <strong>{myColor}</strong></p>
            <p>Opponent: <strong>{opponentColor}</strong></p>
            <p>Turn: <strong>{whoseTurn || "waiting..."}</strong></p>
          </div>
        )}
        
        {gameOver && (
          <p>Game Over! Winner: <strong>{winner}</strong></p>
        )}
      </div>

      <ChessBoard onMove={onMove} remoteMove={remoteMove} />

      {!isConnected && <p>Connecting to opponent...</p>}
      
      {!roomCode && roomId && (
        <div className="room-info">
          <p>Your room code: <code>{roomId}</code></p>
          <p>Share this code with a friend to invite them</p>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(`https://chess-moonflare.web.app/room/${roomId}`);
              alert("Link copied to clipboard!");
            }}
          >
            Copy invite link
          </button>
        </div>
      )}
    </div>
  );
}