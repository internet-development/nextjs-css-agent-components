import styles from '@elements/diagrams/ArrowLine.module.css';

import * as React from 'react';

const ArrowLine = ({ start, end }) => {
  const svgRef = React.useRef<SVGSVGElement>(null);
  const gradientId = React.useId();

  const updateArrow = React.useCallback(() => {
    const svg = svgRef.current;

    if (!start.current || !end.current || !svg) {
      return;
    }

    const startRect = start.current.getBoundingClientRect();
    const endRect = end.current.getBoundingClientRect();

    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    const endX = endRect.left + endRect.width / 2;
    const endY = endRect.top + endRect.height / 2;

    svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
    svg.querySelector('path')?.setAttribute('d', `M${startX},${startY} L${endX},${endY}`);
  }, [start, end]);

  React.useEffect(() => {
    if (!start.current || !end.current) {
      return;
    }

    updateArrow();

    const observerOptions = {
      attributes: true,
      attributeFilter: ['style', 'class'],
      subtree: false,
    };

    const observer = new MutationObserver(updateArrow);
    observer.observe(start.current, observerOptions);
    observer.observe(end.current, observerOptions);

    window.addEventListener('resize', updateArrow);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateArrow);
    };
  }, [start, end, updateArrow]);

  return (
    <svg ref={svgRef} className={styles.arrow}>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--theme-text)" />
          <stop offset="40%" stopColor="var(--theme-border)" />
          <stop offset="100%" stopColor="var(--theme-background)" />
        </linearGradient>
      </defs>
      <path stroke={`url(#${gradientId})`} />
    </svg>
  );
};

export default ArrowLine;
