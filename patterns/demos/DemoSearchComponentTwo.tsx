import styles from '@patterns/demos/DemoSearchComponentTwo.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

import Audio from '@elements/icons/Audio';
import Focus from '@elements/icons/Focus';
import Plus from '@elements/icons/Plus';
import Globe from '@elements/icons/Globe';
import Search from '@elements/icons/Search';

export default function DemoSearchComponentTwo(props) {
  return (
    <div className={styles.root}>
      <div className={styles.layout}>
        <div className={styles.containerGradient} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.containerInput}>
            <input className={styles.input} placeholder="Ask the web anything" />
            <span className={styles.absoluteButton}>
              <span className={styles.transparentRoundButton}>
                <Audio height="24px" />
              </span>

              <span
                aria-label="Search"
                className={styles.roundButton}
                onClick={() => {
                  Utilities.onHandleThemeChange();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    Utilities.onHandleThemeChange();
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <Search height="24px" />
              </span>
            </span>
          </div>
        </div>
        <div className={styles.footer}>
          <ul className={styles.actions}>
            <li className={styles.item}>
              <span className={styles.icon}>
                <Plus height="14px" />
              </span>
              <span className={styles.words}>Attach</span>
            </li>
            <li className={styles.item}>
              <span className={styles.icon}>
                <Focus height="16px" />
              </span>
              <span className={styles.words}>Focus on web</span>
            </li>
            <li className={styles.item}>
              <span className={styles.icon}>
                <Globe height="16px" />
              </span>
              <span className={styles.words}>Discover</span>
            </li>
          </ul>
          <ul className={styles.history}>
            <li className={styles.record}>
              Yesterday, you searched for{' '}
              <a href="#" className={styles.link}>
                “What is the perfect dog food?”
              </a>{' '}
              We found{' '}
              <a href="#" className={styles.link}>
                4,288 relevant results
              </a>
              , and today we’ve discovered{' '}
              <a href="#" className={styles.link}>
                24 more
              </a>
              . We have a question for you,{' '}
              <a href="#" className={styles.link}>
                what kind of dog do you have?
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
