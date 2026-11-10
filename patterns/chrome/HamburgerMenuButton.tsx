import styles from '@patterns/chrome/HamburgerMenuButton.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

import ModalHamburgerMenu from '@patterns/modals/ModalHamburgerMenu';

import { useModals } from '@runtime/modals/ModalContext';

// Matches the bar transition duration in HamburgerMenuButton.module.css.
const ANIMATION_MS = 300;

export default function HamburgerMenuButton(props) {
  const modals = useModals();

  const isAnimatingRef = React.useRef(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const isActive = modals.active?.component === ModalHamburgerMenu;

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // (@xBalbinus): The hamburger menu gets closed on click to any outside HTML element if we only use
  // onOutsideEvent, we need to check if the click is coming from the hamburger button specifically.
  function toggleModal() {
    if (isAnimatingRef.current) return;

    isAnimatingRef.current = true;

    if (!isActive) {
      modals.open(ModalHamburgerMenu, {
        content: { data: { navItems: props.navItems } },
      });
    } else {
      modals.close();
    }

    timeoutRef.current = setTimeout(() => {
      isAnimatingRef.current = false;
    }, ANIMATION_MS);
  }

  return (
    <div className={styles.body}>
      <div
        aria-expanded={isActive}
        aria-label="Menu"
        className={Utilities.classNames(styles.hamburger, { [styles.active]: isActive })}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleModal();
          }
        }}
        onMouseDown={toggleModal}
        role="button"
        tabIndex={0}
      >
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
      </div>
    </div>
  );
}
