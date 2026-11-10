import styles from '@elements/shells/ListItem.module.css';

import * as React from 'react';

export default function ListItem(props) {
  return (
    <li className={styles.item}>
      <span className={styles.column} style={!props.isWIP ? { opacity: 0 } : undefined} aria-hidden={!props.isWIP ? true : undefined}>
        WIP
      </span>
      <span className={styles.column}>{props.index}</span>
      <span>
        <a className={styles.link} href={props.href}>
          {props.children}
        </a>
      </span>
    </li>
  );
}
