import styles from '@elements/visuals/ResizableMonospaceWindow.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

export interface ResizableMonospaceWindowProps {
  children?: React.ReactNode;
  disableResize?: boolean;
  height: number;
  ref?: React.Ref<HTMLDivElement>;
  title?: string;
  width: number;
  x: number;
  y: number;
  onDelete?: () => void;
}

const MIN_SIZE = 100;

const ResizableMonospaceWindow = React.forwardRef<HTMLDivElement, ResizableMonospaceWindowProps>((props, ref) => {
  const [rect, setRect] = React.useState({ x: props.x, y: props.y, width: props.width, height: props.height });
  const [mode, setMode] = React.useState('');
  const pointerRef = React.useRef({ x: 0, y: 0 });

  // The document listeners are attached once per gesture and read the pointer from a ref, instead of being re-bound on every mousemove.
  React.useEffect(() => {
    if (!mode) {
      return;
    }

    const handleMouseMove = (e) => {
      const deltaX = e.clientX - pointerRef.current.x;
      const deltaY = e.clientY - pointerRef.current.y;
      pointerRef.current = { x: e.clientX, y: e.clientY };

      setRect((current) => {
        if (mode === 'drag') {
          return { ...current, x: current.x + deltaX, y: current.y + deltaY };
        }

        if (mode === 'right') {
          return { ...current, width: Math.max(MIN_SIZE, current.width + deltaX) };
        }

        if (mode === 'bottom') {
          return { ...current, height: Math.max(MIN_SIZE, current.height + deltaY) };
        }

        if (mode === 'left') {
          const width = Math.max(MIN_SIZE, current.width - deltaX);
          return width > MIN_SIZE ? { ...current, x: current.x + deltaX, width } : current;
        }

        if (mode === 'top') {
          const height = Math.max(MIN_SIZE, current.height - deltaY);
          return height > MIN_SIZE ? { ...current, y: current.y + deltaY, height } : current;
        }

        return current;
      });
    };

    const handleMouseUp = () => {
      setMode('');
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [mode]);

  const handleMouseDown = (e) => {
    if (e.target.dataset.resizer) {
      setMode(e.target.dataset.resizer);
    } else if (e.target.dataset.close) {
      if (props.onDelete) {
        props.onDelete();
      }
    } else if (e.target.dataset.header) {
      setMode('drag');
    } else {
      return;
    }
    pointerRef.current = { x: e.clientX, y: e.clientY };
    e.preventDefault();
  };

  return (
    <div
      ref={ref}
      className={styles.box}
      style={{
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        transform: `translate(${rect.x}px, ${rect.y}px)`,
      }}
      onMouseDown={handleMouseDown}
    >
      {props.title ? (
        <div className={styles.header} data-header="true">
          <div>{props.title}</div>
          <div className={styles.close} data-close="true">
            X
          </div>
        </div>
      ) : null}
      {props.children}
      <div className={Utilities.classNames(styles.handle, styles.right)} data-resizer="right"></div>
      <div className={Utilities.classNames(styles.handle, styles.bottom)} data-resizer="bottom"></div>
      <div className={Utilities.classNames(styles.handle, styles.left)} data-resizer="left"></div>
      <div className={Utilities.classNames(styles.handle, styles.top)} data-resizer="top"></div>
    </div>
  );
});

export default ResizableMonospaceWindow;
