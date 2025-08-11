import React, { useState, useEffect } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 5, y: 5 },
  { x: 4, y: 5 },
  { x: 3, y: 5 }
];

const GameBoard = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState(generateFood());
  const [direction, setDirection] = useState('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (isGameOver) return;

    const gameLoop = setInterval(() => {
      setSnake((prevSnake) => {
        const head = { ...prevSnake[0] };
        switch (direction) {
          case 'UP':
            head.y -= 1;
            break;
          case 'DOWN':
            head.y += 1;
            break;
          case 'LEFT':
            head.x -= 1;
            break;
          case 'RIGHT':
            head.x += 1;
            break;
          default:
            break;
        }

        const newSnake = [head, ...prevSnake.slice(0, -1)];

        if (head.x === food.x && head.y === food.y) {
          newSnake.push(prevSnake[prevSnake.length - 1]);
          setFood(generateFood());
        }

        if (isCollision(head, newSnake)) {
          setIsGameOver(true);
          clearInterval(gameLoop);
          return prevSnake;
        }

        return newSnake;
      });
    }, 200);

    return () => clearInterval(gameLoop);
  }, [direction, food, isGameOver]);

  const isCollision = (head, snake) => {
    return (
      head.x < 0 ||
      head.y < 0 ||
      head.x >= GRID_SIZE ||
      head.y >= GRID_SIZE ||
      snake.slice(1).some((segment) => segment.x === head.x && segment.y === head.y)
    );
  };

  const generateFood = () => {
    let x, y;
    do {
      x = Math.floor(Math.random() * GRID_SIZE);
      y = Math.floor(Math.random() * GRID_SIZE);
    } while (snake.some((segment) => segment.x === x && segment.y === y));
    return { x, y };
  };

  return (
    <div className="relative w-[400px] h-[400px] bg-gray-800 border border-gray-600">
      {isGameOver && (
        <div className="absolute inset-0 flex items-center justify-center text-red-500 text-2xl font-bold">
          Game Over
        </div>
      )}
      {snake.map((segment, index) => (
        <div
          key={index}
          className="absolute bg-green-500"
          style={{
            width: '20px',
            height: '20px',
            left: `${segment.x * 20}px`,
            top: `${segment.y * 20}px`
          }}
        />
      ))}
      <div
        className="absolute bg-red-500"
        style={{
          width: '20px',
          height: '20px',
          left: `${food.x * 20}px`,
          top: `${food.y * 20}px`
        }}
      />
    </div>
  );
};

export default GameBoard;
