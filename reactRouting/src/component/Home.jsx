
import React, { useState, useEffect } from 'react';

const Home = () => {
  const [x, setX] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setX(e.clientX);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div style={{ height: '100vh', overflow: 'hidden', position: 'relative' }}>
      <img
        src="https://via.placeholder.com/100"
        alt="moving"
        style={{
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          left: `${x}px`,
          transition: 'left 0.05s linear',
        }}
      />
    </div>
  );
};

export default Home;
