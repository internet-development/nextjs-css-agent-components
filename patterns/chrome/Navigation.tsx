import styles from '@patterns/chrome/Navigation.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

import ModalAuthentication from '@patterns/modals/ModalAuthentication';
import ModalNavigationV2 from '@patterns/modals/ModalNavigationV2';

import { useModals } from '@runtime/modals/ModalContext';

function onKeyActivate(callback: () => void) {
  return (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      callback();
    }
  };
}

export default function Navigation() {
  const modals = useModals();

  const onTheme = () => Utilities.onHandleThemeChange();
  const onSignIn = () => modals.open(ModalAuthentication, { parentId: 'site-signin-button' });
  const onNavigation = () => modals.open(ModalNavigationV2, { parentId: 'site-navigation-button' });

  return (
    <nav className={styles.root}>
      <section className={styles.left}>
        <a href="/" className={styles.item}>
          Template
        </a>
      </section>
      <section className={styles.stretch}>
        <span className={styles.item} onClick={onTheme} onKeyDown={onKeyActivate(onTheme)} role="button" tabIndex={0}>
          Theme
        </span>
        <a className={styles.item} href="/examples/features/settings">
          Settings
        </a>
        <a className={styles.item} href="/examples/features/services">
          Services
        </a>
        <a className={styles.item} href="/examples/features/files-s3">
          Files
        </a>
        <span className={styles.item} id="site-signin-button" onClick={onSignIn} onKeyDown={onKeyActivate(onSignIn)} role="button" tabIndex={0}>
          Sign In
        </span>
      </section>
      <section className={styles.right}>
        <span className={styles.item} data-detector-ignore-navigation id="site-navigation-button" onClick={onNavigation} onKeyDown={onKeyActivate(onNavigation)} role="button" tabIndex={0}>
          Navigation
        </span>
      </section>
    </nav>
  );
}
