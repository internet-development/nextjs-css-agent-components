import styles from '@elements/scroll/ScrollCarouselHorizontal.module.css';

import * as React from 'react';

const ScrollCarouselHorizontal = (props) => {
  const doubledImages = [...props.images, ...props.images];
  return (
    <div className={styles.carousel}>
      <ul className={styles.scroller}>
        {doubledImages.map((src, i) => (
          <li key={i} className={styles.item}>
            <img src={src} className={styles.image} alt="" />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ScrollCarouselHorizontal;
