import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const AccItem = ({ question, answer, onBgClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prank, setPrank] = useState('Time for a joke');
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (isOpen && question === 'A little smile?') {
      confetti({
        particleCount: 80,
        spread: 50,
        zIndex: 100,
        scalar: 1.5,
        shapes: ['square'],
        ticks: 150,
        startVelocity: 55,
      });
    }
  }, [isOpen, question]);

  useEffect(() => {
    if (isOpen && question === 'Time for a joke') {
      setLoading(true);
      fetch('https://v2.jokeapi.dev/joke/Any?type=single')
        .then((result) => result.json())
        .then((data) => {
          setPrank(data.joke);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
          setPrank('Cannot load the prank');
        });
    }
  }, [isOpen, question]);

  return (
    <div className='text-center'>
      <button
        type='button'
        onClick={() => setIsOpen(!isOpen)}
        className='hover:shadow-[0px_0px_10px_red] active:shadow-[0px_0px_10px_blue] bg-mauve-300 w-[200px] rounded-sm m-2 p-2 dark:bg-black dark:text-white'
      >
        <span className=''>{question}</span>
      </button>
      {isOpen && (
        <div
          className='dark:bg-sky-900 dark:text-white bg-white text-center rounded-sm p-2 max-w-[300px] w-[100%] opacity-0 translate-[30px, 30px] animate-appearance'
          onClick={onBgClick}
        >
          {question === 'Time for a joke' ? prank : answer}
          {loading && (
            <p className='text-pink-300 bg-purple-400'>Loading joke...</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AccItem;
