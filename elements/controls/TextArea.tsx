import styles from '@elements/controls/TextArea.module.css';

import * as React from 'react';

function TextArea(props) {
  const textAreaRef = React.useRef<HTMLTextAreaElement | null>(null);

  const resizeTextArea = () => {
    if (!textAreaRef.current) {
      return;
    }

    textAreaRef.current.style.height = 'auto'; // will not work without this!
    textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;
  };

  React.useEffect(() => {
    window.addEventListener('resize', resizeTextArea);
    return () => {
      window.removeEventListener('resize', resizeTextArea);
    };
  }, []);

  // Re-measure whenever a controlled value changes from outside (e.g. a document is loaded), not only on user input.
  React.useLayoutEffect(() => {
    resizeTextArea();
  }, [props.value]);

  return (
    <textarea
      className={styles.textArea}
      ref={textAreaRef}
      {...props}
      onChange={(e) => {
        resizeTextArea();
        if (props.onChange) {
          props.onChange(e);
        }
      }}
    />
  );
}

export default TextArea;
