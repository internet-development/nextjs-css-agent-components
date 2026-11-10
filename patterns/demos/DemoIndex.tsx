import styles from '@patterns/demos/DemoIndex.module.css';

import * as React from 'react';

export default function DemoIndex(props) {
  return (
    <div className={styles.root}>
      {props.data.map((theme, themeIndex) => {
        const nested = (theme.data || []).map((subject, subjectIndex) => {
          return (
            <div className={styles.subject} key={`${subject.page}-${subjectIndex}`}>
              <span className={styles.left}>{subject.name}</span>
              <span className={styles.right}>{subject.page}</span>
            </div>
          );
        });

        return (
          <div className={styles.themeParent} key={`${theme.page}-${themeIndex}`}>
            <div className={styles.theme}>
              <span className={styles.left} style={{ letterSpacing: 2 }}>
                {theme.name}
              </span>
              <span className={styles.right}>{theme.page}</span>
            </div>
            {nested.length ? <div className={styles.subjectParent}>{nested}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
