'use client';

import styles from './BlockFade.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

import { FadeManagerContext } from './FadeManager';

export type FadeConfig = {
  delay?: number;
  duration?: number;
  angle?: number;
  distance?: number;
};

function BlockFade(props: FadeConfig & { children?: React.ReactNode }) {
  const id = React.useId();
  const fadeManager = React.useContext(FadeManagerContext);

  const config: FadeConfig = { delay: props.delay, duration: props.duration, angle: props.angle, distance: props.distance };

  // Registration happens during render so each block's index follows render order. `register` is idempotent.
  if (fadeManager) {
    fadeManager.register(id);
    Object.assign(config, Utilities.filterUndefined(fadeManager.getConfig(id)));
  }

  const { delay = 0, duration = 0, angle = 0, distance = 0 } = config;

  const vars = {
    '--fade-delay': `${delay}s`,
    '--fade-duration': `${duration}s`,
    '--fade-initial-x': `${Math.cos(angle) * distance}px`,
    '--fade-initial-y': `${Math.sin(angle) * distance}px`,
  } as React.CSSProperties;

  return (
    <div className={styles.root} style={vars}>
      {props.children}
    </div>
  );
}

export default BlockFade;
