"use client";
import React, { useEffect, useState } from 'react';
import { Image } from 'react-bootstrap';

const BelieveTextEffect: React.FC = () => {
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimated(true);
      setTimeout(() => setIsAnimated(false), 2000); // Reset after 2 seconds
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-Mono grid-cols-3 grid-rows-3 gap-4 m-4 min-h-screen bg-white grid items-center justify-center ">
      <div className='col-span-1 flex items-center justify-center'>
        <Image src="images/Unknown-6.jpg" alt='none' className="w-80 h-70 object-cover rounded-md"/>
      </div>
      <div className='col-span-2 flex items-center justify-center'><Image src="images/Unknown-6.jpg" alt='none' className="w-200 h-70 object-cover rounded-md"/></div>
      <div><Image src="images/Unknown-6.jpg" alt='none' className="w-full h-72 object-cover rounded-md"/></div>
      <div className="font-Mono flex items-center justify-center ">
        <div className="relative text-transparent uppercase text-[6em]">
        Believe

        {/* Top half */}
        <span
          className={`absolute top-0 left-0 text-black transition-transform duration-1000 overflow-hidden`}
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)',
            transform: isAnimated ? 'translateY(-18px)' : 'translateY(0)',
          }}
        >
          Believe
        </span>

        {/* Bottom half */}
        <span
          className={`absolute top-0 left-0 text-black transition-transform duration-1000 overflow-hidden`}
          style={{
            clipPath: 'polygon(0 50%, 100% 50%, 100% 100%, 0 100%)',
            transform: isAnimated ? 'translateY(18px)' : 'translateY(0)',
          }}
        >
          Believe
        </span>

        {/* "IN JESUS" bar */}
        <span
          className={`font-bitcount absolute top-1/2 left-0 origin-center transform transition-transform duration-1000 text-black font-medium text-center text-2xl tracking-[0.7em]  bg-yellow-300 pl-5 ml-1`}
          style={{
            transform: isAnimated
              ? 'translateY(-50%) scaleY(1)'
              : 'translateY(-50%) scaleY(0)',
            width: '100%',
          }}
        >
          IN JESUS
        </span>
      </div>
      </div>
      
      <div className='col-span-1 flex items-center justify-center'><Image src="images/Unknown-6.jpg" alt='none' className="w-60 h-60 object-cover rounded-md"/></div>
      <div className='col-span-2 flex items-center justify-center'><Image src="images/Unknown-6.jpg" alt='none' className="w-full h-72 object-cover rounded-md"/></div>
      <div className='flex items-center justify-center'><Image src="images/Unknown-6.jpg" alt='none' className="w-full h-72 object-cover rounded-md"/></div>
    </div>
  );
};

export default BelieveTextEffect;