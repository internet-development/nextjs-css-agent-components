import styles from '@components/Checkbox.module.css';

import * as React from 'react';

import Checkmark from '@elements/icons/Checkmark';

function Checkbox(props) {
  const id = `${props.name}-checkbox-${React.useId()}`;

  return (
    <div className={styles.section} style={props.style}>
      <div className={styles.relative} style={props.checkboxStyle}>
        <label className={styles.figure} htmlFor={id}>
          {props.value ? <Checkmark height="16px" /> : null}
        </label>
        <input checked={!!props.value} className={styles.input} id={id} type="checkbox" name={props.name} onChange={props.onChange} readOnly={!props.onChange} />
      </div>
      {props.children ? (
        <label className={styles.right} htmlFor={id}>
          {props.children}
        </label>
      ) : (
        <div className={styles.right} />
      )}
    </div>
  );
}

export default Checkbox;
