import styles from '@elements/controls/GradientButton.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

const GradientButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button {...rest} className={Utilities.classNames(className, styles.button)}>
      {children}
    </button>
  );
};
export default GradientButton;
