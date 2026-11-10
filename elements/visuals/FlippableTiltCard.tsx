import styles from '@elements/visuals/FlippableTiltCard.module.css';

import * as React from 'react';

const FlippableTiltCard = (props) => {
  const [flipped, setFlipped] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const card = cardRef.current;

    if (!card) {
      return;
    }

    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const applyTilt = () => {
      frameId = 0;

      const { width, height, left, top } = card.getBoundingClientRect();
      const x = pointerX - left;
      const y = pointerY - top;
      const centerX = width / 2;
      const centerY = height / 2;
      const rotateX = ((y - centerY) / centerY) * -32;
      const rotateY = ((x - centerX) / centerX) * 32;

      card.style.transition = 'none';
      card.style.transform = `perspective(1400px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.2)`;
    };

    const handleMouseMove = (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;

      if (!frameId) {
        frameId = window.requestAnimationFrame(applyTilt);
      }
    };

    const handleMouseLeave = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }

      card.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg) scale(1)';
      card.style.transition = '400ms ease all';
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const onToggle = () => {
    setFlipped((value) => !value);
  };

  let style = {};
  if (flipped) {
    style = { transform: `rotateY(180deg)`, zIndex: 1 };
  }

  return (
    <div ref={cardRef} className={styles.spacing}>
      <div
        className={styles.card}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
        role="button"
        tabIndex={0}
      >
        <div className={styles.face} style={style}>
          <div className={styles.back}>{props.backElement}</div>
          <div className={styles.front}>{props.children}</div>
        </div>
      </div>
    </div>
  );
};

export default FlippableTiltCard;
