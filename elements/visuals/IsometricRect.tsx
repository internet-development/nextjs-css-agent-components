import styles from '@elements/visuals/IsometricRect.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

interface IsometricRectProps {
  children?: React.ReactNode;
  disableResize?: boolean;
  ref?: React.Ref<HTMLDivElement>;
  size: number;
  src: string;
  x: number;
  y: number;
}

const IsometricRect = React.forwardRef<HTMLDivElement, IsometricRectProps>((props, ref) => {
  const width = props.size;
  const height = props.size;
  const [position, setPosition] = React.useState({ x: props.x, y: props.y });
  const [isDragging, setIsDragging] = React.useState(false);
  const pointerRef = React.useRef({ x: 0, y: 0 });

  // The document listeners are attached once per drag and read the pointer from a ref, instead of being re-bound on every mousemove.
  React.useEffect(() => {
    if (!isDragging) {
      return;
    }

    const handleMouseMove = (e) => {
      const deltaX = e.clientX - pointerRef.current.x;
      const deltaY = e.clientY - pointerRef.current.y;
      pointerRef.current = { x: e.clientX, y: e.clientY };
      setPosition((current) => ({ x: current.x + deltaX, y: current.y + deltaY }));
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = (e) => {
    if (!e.target.dataset.header) {
      return;
    }

    setIsDragging(true);
    pointerRef.current = { x: e.clientX, y: e.clientY };
    e.preventDefault();
  };

  return (
    <div
      data-header="true"
      className={styles.box}
      ref={ref}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
      onMouseDown={handleMouseDown}
    >
      <div
        className={styles.anchor}
        style={{
          width: `${width}px`,
          height: `${height}px`,
        }}
      >
        <div
          className={styles.cube}
          style={{
            width: `${width}px`,
            height: `${height}px`,
          }}
        >
          <div
            className={Utilities.classNames(styles.face, styles.front)}
            style={{
              width: `30px`,
              height: `${height}px`,
              transform: `translateZ(${height / 2}px)`,
              lineHeight: `${height}px`,
            }}
          ></div>

          <div
            className={Utilities.classNames(styles.face, styles.left)}
            style={{
              width: `${width}px`,
              height: `${height}px`,
              transform: `rotateY(-90deg) translateZ(${height / 2}px)`,
              lineHeight: `${height}px`,
            }}
          >
            <iframe src={props.src} title={props.src} className={styles.iframe} frameBorder="0"></iframe>
          </div>
          <div
            className={Utilities.classNames(styles.face, styles.top)}
            style={{
              width: `30px`,
              height: `${height}px`,
              transform: `rotateX(90deg) translateZ(${height / 2}px)`,
              lineHeight: `${height}px`,
            }}
          ></div>
        </div>
      </div>
    </div>
  );
});

export default IsometricRect;
