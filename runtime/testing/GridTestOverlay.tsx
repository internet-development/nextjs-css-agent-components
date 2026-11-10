'use client';

import * as React from 'react';

const GRID_SIZE = 16;
const GRID_COLOR = 'rgba(255, 0, 0, 0.35)';

const GridTestOverlay: React.FC = () => {
  const [height, setHeight] = React.useState(0);

  React.useEffect(() => {
    const measure = () => setHeight(document.body.scrollHeight);

    measure();
    window.addEventListener('resize', measure);

    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100vw',
        height,
        pointerEvents: 'none',
        zIndex: 1,
        backgroundImage: `linear-gradient(to right, ${GRID_COLOR} 1px, transparent 1px), linear-gradient(to bottom, ${GRID_COLOR} 1px, transparent 1px)`,
        backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
      }}
    />
  );
};

export default GridTestOverlay;
