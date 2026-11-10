'use client';

import * as React from 'react';

import { FadeConfig } from './BlockFade';

export type FadeParamFn = (index: number) => number;
export type FadeParamInterval = { initial?: number; interval?: number };
export type FadeParam = FadeParamFn | FadeParamInterval | number;

export interface FadeManagerConfig {
  delay?: FadeParam;
  duration?: FadeParam;
  angle?: FadeParam;
  distance?: FadeParam;
}

class FadeManagerObject {
  entries: string[] = [];
  config: FadeManagerConfig = {
    delay: 0,
    duration: 0,
    angle: 0,
    distance: 0,
  };

  constructor(config?: FadeManagerConfig) {
    if (config) {
      Object.assign(this.config, config);
    }
  }

  register(id: string) {
    if (this.entries.indexOf(id) === -1) {
      this.entries.push(id);
    }
  }

  unregister(id: string) {
    const index = this.entries.indexOf(id);
    if (index !== -1) {
      this.entries.splice(index, 1);
    }
  }

  evalParam(id: string, param: FadeParam | undefined): number {
    const index = this.entries.indexOf(id);

    switch (typeof param) {
      case 'number':
        return param;
      case 'function':
        return param(index);
      case 'object': {
        const { initial: offset = 0, interval = 0 } = param;
        return offset + interval * index;
      }
      default:
        return 0;
    }
  }

  getConfig(id: string): FadeConfig {
    const { delay, duration, angle, distance } = this.config;
    return {
      delay: this.evalParam(id, delay),
      duration: this.evalParam(id, duration),
      angle: this.evalParam(id, angle),
      distance: this.evalParam(id, distance),
    };
  }
}

// A BlockFade rendered outside of a FadeManager uses its own props.
export const FadeManagerContext = React.createContext<FadeManagerObject | null>(null);

export type FadeManagerProps = FadeManagerConfig & { children?: React.ReactNode };

export default function FadeManager(props: FadeManagerProps) {
  const { duration = 0, delay = 0, angle = 0, distance = 0 } = props;

  // The manager is created once per mount; remount (for example with a `key`) to apply a new configuration.
  const [manager] = React.useState(() => new FadeManagerObject({ delay, duration, angle, distance }));

  return <FadeManagerContext.Provider value={manager}>{props.children}</FadeManagerContext.Provider>;
}
