import styles from '@components/MonospacePreview.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

import Cross from '@elements/icons/Cross';

export default function MonospacePreview(props) {
  return (
    <div className={Utilities.classNames(styles.root, props.isActive ? styles.active : null)} style={props.style}>
      <div className={styles.title}>
        <span className={styles.left}>{props.title}</span>
        {props.onDelete ? (
          <span
            aria-label="Delete"
            className={styles.right}
            onClick={props.onDelete}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                props.onDelete(e);
              }
            }}
            role="button"
            tabIndex={0}
          >
            <Cross height="12px" />
          </span>
        ) : null}
      </div>
      <div className={styles.children} onClick={props.onClick}>
        {props.children}
      </div>
    </div>
  );
}
