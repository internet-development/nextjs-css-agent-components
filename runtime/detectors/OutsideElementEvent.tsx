import * as React from 'react';

interface OutsideElementEventProps {
  className?: string;
  children: React.ReactNode;
  onOutsideEvent: (event: MouseEvent | TouchEvent) => void;
  style?: React.CSSProperties;
}

const OutsideElementEvent: React.FC<OutsideElementEventProps> = ({ className, children, onOutsideEvent, style }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const onOutsideEventRef = React.useRef(onOutsideEvent);

  React.useEffect(() => {
    onOutsideEventRef.current = onOutsideEvent;
  });

  React.useEffect(() => {
    // Ignore the event that caused this element to mount, which may still be propagating to `document`.
    const mountedAt = performance.now();

    const handleOutsideEvent = (event: MouseEvent | TouchEvent) => {
      if (event.timeStamp <= mountedAt) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      if (target.hasAttribute('data-detector-ignore-navigation')) {
        return;
      }

      if (ref.current && !ref.current.contains(target)) {
        onOutsideEventRef.current(event);
      }
    };

    document.addEventListener('mousedown', handleOutsideEvent);
    document.addEventListener('touchstart', handleOutsideEvent);

    return () => {
      document.removeEventListener('mousedown', handleOutsideEvent);
      document.removeEventListener('touchstart', handleOutsideEvent);
    };
  }, []);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};

export default OutsideElementEvent;
