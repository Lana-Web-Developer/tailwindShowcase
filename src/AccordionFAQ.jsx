import AccItem from './AccItem';
import { useState, useEffect } from 'react';

const AccordionFAQ = () => {
  const [background, setBackground] = useState('grey');
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const isToday = new Date();
  const dayMonth = isToday.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
  });
  let mainArr = [
    { question: 'Date', answer: `${dayMonth}` },
    {
      question: 'Coordinates',
      answer: `X: ${coords.x}   Y: ${coords.y}`,
    },
    { question: 'A little smile?', answer: 'for confetti!' },
    { question: 'Time for a joke', answer: '' },
    { question: 'Surprise', answer: 'change background!' },
  ];

  useEffect(() => {
    const handleMouse = (event) => {
      setCoords({
        x: event.clientX,
        y: event.clientY,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);
  const getRandomColors = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };
  const getGradient = () => {
    const colorStart = getRandomColors();
    const colorMiddle = getRandomColors();
    const colorEnd = getRandomColors();
    return `linear-gradient(to right, ${colorStart}, ${colorMiddle}, ${colorEnd})`;
  };
  const handleChange = () => {
    const newGradient = getGradient();
    setBackground(newGradient);
  };
  return (
    <div
      id='lets'
      style={{ background }}
      className='flex flex-wrap flex-row items-center justify-around p-4  bg-red-100 w-screen min-h-[70vh]'
    >
      {mainArr.map((item, index) => (
        <AccItem
          key={index}
          question={item.question}
          answer={item.answer}
          onBgClick={
            item.answer === 'change background!' ? handleChange : undefined
          }
        />
      ))}
    </div>
  );
};

export default AccordionFAQ;
