import { useState, useEffect } from 'react';
import './index.css';

const Header = () => {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);
  const toggleTheme = () => {
    setDark((previous) => !previous);
  };
  return (
    <nav className='transition-all duration-200 shadow-[inset_0px_0px_10px_red] hover:shadow-[inset_0px_0px_15px_blue] h-[20vh] flex items-center justify-around flex-row gap-2 p-2 bg-white dark:bg-black text-dark dark:text-white'>
      <h1 className='rounded-sm m-1.5  p-2 border-2 border-black dark:border-white'>
        Tailwindcss
      </h1>
      <svg
        className='w-[36px] h-[36px] animate-heart'
        xmlns='http://www.w3.org/2000/svg'
        width={24}
        height={24}
        viewBox='0 0 24 24'
      >
        <path
          fill='currentColor'
          d='M14.06 9.94L12 9l2.06-.94L15 6l.94 2.06L18 9l-2.06.94L15 12zM4 14l.94-2.06L7 11l-2.06-.94L4 8l-.94 2.06L1 11l2.06.94zm4.5-5l1.09-2.41L12 5.5L9.59 4.41L8.5 2L7.41 4.41L5 5.5l2.41 1.09zm-4 11.5l6-6.01l4 4L23 8.93l-1.41-1.41l-7.09 7.97l-4-4L3 19z'
        ></path>
      </svg>
      <button
        className='max-h-[50px] p-2 bg-white border-2 border-black text-black dark:border-white dark:bg-black dark:text-white rounded-sm'
        onClick={toggleTheme}
      >
        Change theme
      </button>
    </nav>
  );
};

export default Header;
