"use client";

import { useEffect, useState } from "react";
import { ChessGame } from "@/components/chess-game";

export default function ChessPage() {
  const [roomCode, setRoomCode] = useState<string | undefined>(undefined);
  const [isHost, setIsHost] = useState<boolean>(false);
  const [showLobby, setShowLobby] = useState(true);

  useEffect(() => {
    // Parse room code from URL path (/room/{code}) or query param (?room={code})
    const path = window.location.pathname;
    const pathMatch = path.match(/\/room\/(.+)/);
    let code: string | undefined;

    if (pathMatch) {
      code = pathMatch[1];
    } else {
      const urlParams = new URLSearchParams(window.location.search);
      code = urlParams.get("room") || undefined;
    }

    if (code) {
      setRoomCode(code);
      setShowLobby(false);
      // Check if this browser created this room
      const storedRole = localStorage.getItem(`chess_role_${code}`);
      setIsHost(storedRole === "host");
    }
  }, []);

  const createNewGame = () => {
    const newRoomCode = `room-${crypto.randomUUID()}`;
    localStorage.setItem(`chess_role_${newRoomCode}`, "host");
    window.history.pushState({}, "", `/room/${newRoomCode}`);
    setRoomCode(newRoomCode);
    setIsHost(true);
    setShowLobby(false);
  };

  const joinGame = (code: string) => {
    const trimmed = code.trim();
    if (trimmed) {
      window.location.href = `/room/${trimmed}`;
    }
  };

  if (showLobby) {
    return (
      <div className="chess-page">
        <div className="chess-lobby">
          <h1>♟ Chess Moonflare</h1>
          <p>Play chess with friends - P2P, no server needed</p>
          <div className="lobby-buttons">
            <button
              onClick={createNewGame}
              className="lobby-btn create-btn"
            >
              Create New Game
            </button>
            <div className="join-section">
              <input
                type="text"
                placeholder="Enter room code"
                className="room-input"
                id="room-code-input"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const input = e.target as HTMLInputElement;
                    joinGame(input.value);
                  }
                }}
              />
              <button
                onClick={() => {
                  const input = document.getElementById("room-code-input") as HTMLInputElement;
                  joinGame(input?.value || "");
                }}
                className="lobby-btn join-btn"
              >
                Join Game
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chess-page">
      <ChessGame roomCode={roomCode} isHost={isHost} />
    </div>
  );
}