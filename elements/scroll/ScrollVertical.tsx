import styles from '@elements/scroll/ScrollVertical.module.css';

import * as React from 'react';

function ScrollVertical(props) {
  const gradientId = React.useId();
  const [path, setPath] = React.useState('');

  React.useEffect(() => {
    let frameId = 0;

    const updatePath = () => {
      frameId = 0;

      const scrollPosition = window.scrollY;
      const width = window.innerWidth;
      const amplitudeBase = Math.min(width / 4, 100);
      const frequency = 0.02;
      const amplitudeIncrement = 0.3;
      const pathData: string[] = [];

      let x = width / 2;
      let y = 0;

      pathData.push(`M ${x} ${y}`);

      for (let i = 0; i < scrollPosition; i += 0.05) {
        y = i;
        const amplitude = amplitudeBase + i * amplitudeIncrement;
        const x1 = width / 2 + amplitude * Math.sin(frequency * (i - 5));
        x = width / 2 + amplitude * Math.sin(frequency * i);
        pathData.push(`Q ${x1} ${y - 5}, ${x} ${y}`);
      }

      setPath(pathData.join(' '));
    };

    // The path grows with scroll depth, so it is rebuilt at most once per animation frame instead of on every scroll event.
    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updatePath);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updatePath();

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className={styles.root} style={{ height: props.height }}>
      <div className={styles.gradient}></div>
      <svg width="100%" height={props.height} className={styles.svg}>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: props.colorStart, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: props.colorEnd, stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <path d={path} fill="none" stroke={`url(#${gradientId})`} strokeWidth="2" />
      </svg>
    </div>
  );
}

export default ScrollVertical;
