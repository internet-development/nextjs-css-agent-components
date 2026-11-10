import styles from '@patterns/chrome/KeyHeader.module.css';

import * as React from 'react';

import Cookies from '@modules/cookies';
import ModalNavigationTemplate from '@patterns/modals/ModalNavigationTemplate';

import { useModals } from '@runtime/modals/ModalContext';

export interface KeyHeaderProps {
  isHidden?: boolean;
  value: any;
  onInputChange: (value: string) => void;
  viewer: any | null;
}

export default function KeyHeader(props: KeyHeaderProps) {
  const modals = useModals();

  if (props.isHidden) {
    return <nav className={styles.root} />;
  }

  const onMenu = () => modals.open(ModalNavigationTemplate, { viewer: props.viewer, parentId: 'site-navigation-button' });

  return (
    <nav className={styles.root}>
      <section className={styles.left}>
        <span
          className={styles.item}
          data-detector-ignore-navigation
          id="site-navigation-button"
          onClick={onMenu}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onMenu();
            }
          }}
          role="button"
          tabIndex={0}
        >
          Menu
        </span>
      </section>

      <section className={styles.stretch}>
        <input
          aria-label="API key"
          autoComplete="off"
          className={styles.input}
          type="password"
          name="key"
          placeholder="« Use an API key to instantly authenticate »"
          value={props.value}
          onChange={(e) => {
            Cookies.remove('sitekey');
            props.onInputChange(e.target.value);
          }}
        />
      </section>
    </nav>
  );
}
