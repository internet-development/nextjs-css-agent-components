import styles from '@elements/motion/TextSwapper.module.css';

import * as React from 'react';

type AnimationType = 'fade' | 'slideDown' | 'slideUp' | 'slideLeft' | 'slideRight' | 'blur';

type TextSwapProps = {
  style?: any;
  strings: string[];
  interval?: number;
  animationType?: AnimationType;
  animationDuration?: string;
};

const TextSwapper = ({ animationType = 'fade', animationDuration = '2.4s', interval = 2400, style, strings }: TextSwapProps) => {
  const [index, setIndex] = React.useState(0);
  const count = strings.length;

  React.useEffect(() => {
    if (count < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, interval);

    return () => {
      window.clearInterval(timer);
    };
  }, [count, interval]);

  const animationStyle = React.useMemo<React.CSSProperties>(() => ({ animation: `${animationType} ${animationDuration}`, animationFillMode: 'forwards' }), [animationType, animationDuration]);
  const safeIndex = count ? index % count : 0;

  return (
    <span className={styles.root} style={style}>
      <span className={styles.animation} key={safeIndex} style={animationStyle}>
        {strings[safeIndex]}
      </span>
    </span>
  );
};

export default TextSwapper;
