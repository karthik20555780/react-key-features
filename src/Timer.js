import React, { useEffect } from 'react';

const Timer = () => {
  useEffect(() => {
    const timer = setInterval(() => console.log("Tick"), 1000);
    return () => clearInterval(timer);
  }, []);
  return <p>Timer running... check console</p>;
};

export default Timer;
