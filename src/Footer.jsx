import React from 'react';
import telegramIcon from './assets/telegram_icon.png';

const Footer = () => {
  return (
    <div className='transition-all duration-200 shadow-[inset_0px_0px_10px_red] hover:shadow-[inset_0px_0px_15px_blue] h-[10vh] p-2 bg-white flex items-center justify-center text-black dark:text-white dark:bg-black dark:text-white'>
      <img
        className='w-[24px] h-[24px] mr-2'
        src={telegramIcon}
        alt='tg-icon'
      />
      <p className=''>Tg me: @LanaMurr</p>
    </div>
  );
};

export default Footer;
