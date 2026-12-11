import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import "../styles/game.css";
import homeImage from "../assets/game/HomeImage.png";
import { LAYOUTS, getHighScore, startGame } from "../game/spaceGame.js";

const RESTART_COUNTDOWN_SECONDS = 5;

// Phones held upright get a tall playfield so the game fills the screen.
function detectLayout() {
  return window.matchMedia("(max-width: 700px) and (orientation: portrait)").matches
    ? "portrait"
    : "landscape";
}

function GameMenu({ onPlay, onBack }) {
  return (
    <div className="game-menu" style={{ backgroundImage: `url(${homeImage})` }}>
      <button className="game-play-button" type="button" onClick={onPlay}>
        Click to play!
      </button>
      <div className="game-menu-bottom">
        <h2>Current HighScore</h2>
        <p className="game-highscore">{getHighScore()}</p>
        <button className="game-link-button" type="button" onClick={onBack}>
          Back to Projects
        </button>
      </div>
    </div>
  );
}

GameMenu.propTypes = {
  onPlay: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
};

function GameScreen({ onMenu }) {
  const canvasRef = useRef(null);
  const [runId, setRunId] = useState(0);
  const [layoutName, setLayoutName] = useState(detectLayout);
  const [stats, setStats] = useState({ score: 0, level: 1 });
  const [countdown, setCountdown] = useState(null);

  const restart = useCallback(() => {
    setStats({ score: 0, level: 1 });
    setCountdown(null);
    setLayoutName(detectLayout());
    setRunId((id) => id + 1);
  }, []);

  useEffect(() => {
    return startGame(canvasRef.current, {
      layout: LAYOUTS[layoutName],
      onStats: (score, level) => setStats({ score, level }),
      onGameOver: () => setCountdown(RESTART_COUNTDOWN_SECONDS),
    });
  }, [runId, layoutName]);

  useEffect(() => {
    if (countdown === null) return undefined;
    if (countdown <= 0) {
      restart();
      return undefined;
    }
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, restart]);

  return (
    <div className="game-screen" data-layout={layoutName}>
      <div className="game-bar">
        <button className="game-bar-button" type="button" onClick={onMenu}>
          Home
        </button>
        <button
          className="game-bar-button"
          type="button"
          onClick={(event) => {
            event.currentTarget.blur();
            restart();
          }}
        >
          Restart
        </button>
        <div className="game-score">
          <span>
            Level <span className="game-points">{stats.level}</span>
          </span>
          <span>
            Score <span className="game-points">{stats.score}</span>
          </span>
        </div>
      </div>
      <div className="game-canvas-wrap">
        <canvas className="game-canvas" ref={canvasRef} aria-label="Space shooter game" />
        {countdown !== null && (
          <div className="game-over" role="status">
            Game Over
            <br />
            <span>{Math.max(countdown, 0)}</span>
          </div>
        )}
      </div>
      <p className="game-help">
        {layoutName === "portrait"
          ? "Drag on the game to move your ship. It fires automatically while you touch."
          : "Move with W A S D or the arrow keys · Hold Space to shoot · On touch screens, drag to move and fire"}
      </p>
    </div>
  );
}

GameScreen.propTypes = {
  onMenu: PropTypes.func.isRequired,
};

function Game({ setActiveTab }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <main className="game-page">
      {isPlaying ? (
        <GameScreen onMenu={() => setIsPlaying(false)} />
      ) : (
        <GameMenu onPlay={() => setIsPlaying(true)} onBack={() => setActiveTab("projects")} />
      )}
    </main>
  );
}

Game.propTypes = {
  setActiveTab: PropTypes.func.isRequired,
};

export default Game;
