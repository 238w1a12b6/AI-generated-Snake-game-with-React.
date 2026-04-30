import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCcw, Play } from 'lucide-react';
import { GAME_CONFIG } from '../constants';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(GAME_CONFIG.INITIAL_SPEED);
  
  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GAME_CONFIG.GRID_SIZE),
        y: Math.floor(Math.random() * GAME_CONFIG.GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        segment => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 5, y: 5 });
    setDirection('RIGHT');
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    setSpeed(GAME_CONFIG.INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Border collision
      if (
        newHead.x < 0 || 
        newHead.x >= GAME_CONFIG.GRID_SIZE || 
        newHead.y < 0 || 
        newHead.y >= GAME_CONFIG.GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collection
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(GAME_CONFIG.MIN_SPEED, prev - GAME_CONFIG.SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': // Spacebar
          if (isGameOver) resetGame();
          else setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver, speed]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      <div className="flex justify-between w-full max-w-[400px] mb-2 px-1">
        <div className="border-2 border-[#00FFFF] bg-black p-3 flex flex-col items-center justify-center min-w-[120px] shadow-[4px_4px_0_#FF00FF]">
          <span className="text-[#00FFFF] font-digital text-[9px] uppercase tracking-[0.4em] mb-1">SCORE.LOG</span>
          <span className="text-[#00FFFF] font-sans text-3xl font-black text-glitch">{score.toString().padStart(6, '0')}</span>
        </div>
        <div className="border-2 border-[#FF00FF] bg-black p-3 flex flex-col items-center justify-center min-w-[120px] shadow-[4px_4px_0_#00FFFF]">
          <span className="text-[#FF00FF] font-digital text-[9px] uppercase tracking-[0.4em] mb-1">HIGHSCORE</span>
          <span className="text-[#FF00FF] font-sans text-3xl font-black">{highScore.toString().padStart(6, '0')}</span>
        </div>
      </div>

      <div className="relative p-1 bg-black border-2 border-[#00FFFF]/40">
        <div 
          className="relative bg-[#050505] p-1 border-2 border-[#00FFFF]"
          style={{ 
            width: 'min(85vw, 400px)', 
            height: 'min(85vw, 400px)',
            display: 'grid',
            gridTemplateColumns: `repeat(${GAME_CONFIG.GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GAME_CONFIG.GRID_SIZE}, 1fr)`
          }}
        >
          {/* Snake */}
          {snake.map((segment, i) => (
            <motion.div
              key={`${i}-${segment.x}-${segment.y}`}
              className={`${i === 0 ? 'bg-[#00FFFF] z-10' : 'bg-[#00FFFF]/40 border-[1px] border-[#00FFFF]/10'}`}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
              }}
              initial={i === 0 ? false : { scale: 0.8 }}
              animate={{ scale: 1 }}
            />
          ))}

          {/* Food */}
          <motion.div
            className="bg-[#FF00FF] shadow-[0_0_15px_#FF00FF] z-20"
            style={{
              gridColumnStart: food.x + 1,
              gridRowStart: food.y + 1,
            }}
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{ repeat: Infinity, duration: 0.5 }}
          />

          {/* Overlays */}
          <AnimatePresence>
            {(isPaused || isGameOver) && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#000]/90 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-8 text-center"
              >
                {isGameOver ? (
                  <motion.div
                    initial={{ scale: 1.1, y: 10 }}
                    animate={{ scale: 1, y: 0 }}
                  >
                    <h2 className="text-5xl font-black text-[#FF00FF] mb-4 uppercase tracking-tighter font-digital glitch">FATAL_ERROR</h2>
                    <p className="text-[#00FFFF] mb-10 font-sans text-sm uppercase tracking-[0.5em] leading-relaxed opacity-60">
                      // PROCESS_TERMINATED{"\n"}
                      // GRID_COLLISION_DETECTED
                    </p>
                    <button 
                      onClick={resetGame}
                      className="border-2 border-[#FF00FF] bg-[#FF00FF] text-black px-12 py-4 font-black uppercase tracking-[0.2em] transition-all hover:bg-black hover:text-[#FF00FF] shadow-[4px_4px_0_#00FFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                    >
                      REBOOT_PROGRAM
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                  >
                    <h2 className="text-4xl font-black text-[#00FFFF] mb-4 uppercase tracking-[0.1em] font-digital glitch">INIT_SEQUENCE</h2>
                    <div className="text-[#FF00FF] mb-8 font-mono text-[10px] uppercase space-y-1">
                      <p>{" >> "} INPUT: ARROW_KEYS_REQUIRED</p>
                      <p>{" >> "} SYNC: MANUAL_OVERRIDE</p>
                    </div>
                    <button 
                      onClick={() => setIsPaused(false)}
                      className="border-2 border-[#00FFFF] bg-[#00FFFF] text-black px-12 py-4 font-black uppercase tracking-[0.2em] transition-all hover:bg-black hover:text-[#00FFFF] shadow-[4px_4px_0_#FF00FF]"
                    >
                      EXECUTE
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="flex gap-2 text-[#00FFFF]/40 font-mono text-[9px] uppercase tracking-[0.3em] bg-black p-2 border border-[#00FFFF]/20">
        <span>[SPACE] PAUSE_PROCESS</span>
        <span className="opacity-20">|</span>
        <span>[ARROWS] VECTORS</span>
      </div>
    </div>
  );
}
