import styles from '@patterns/modals/Modals.module.css';

import * as Constants from '@common/constants';
import * as React from 'react';
import * as Utilities from '@common/utilities';

import OutsideElementEvent from '@runtime/detectors/OutsideElementEvent';

import { SubText } from '@elements/type';
import { ModalComponent } from '@runtime/modals/ModalContext';

const MODAL_WIDTH = 480;
const MODAL_GUTTER_OFFSET = 24;

const LABEL_STYLE = { opacity: 0.4, padding: `4px 16px` };
const LABEL_STYLE_SPACED = { ...LABEL_STYLE, padding: `16px 16px 4px 16px` };

export interface ModalNavigationV2Props {
  parentId?: string;
}

const ModalNavigationV2: ModalComponent<ModalNavigationV2Props> = (props) => {
  const style = Utilities.calculatePositionWithGutterById(props.parentId, MODAL_WIDTH, window.innerWidth, MODAL_GUTTER_OFFSET);

  return (
    <div className={styles.wrapper}>
      <OutsideElementEvent className={styles.modal} onOutsideEvent={() => props.onClose()} style={{ top: style.top, right: style.right }}>
        <div className={styles.wideFlexibleModal}>
          <div className={styles.wideFlexibleModalRow}>
            <div className={styles.wideFlexibleModalColumn}>
              <SubText style={LABEL_STYLE}>FEATURES</SubText>
              {Constants.TEMPLATE_EXAMPLES_FEATURES.map((each) => {
                return (
                  <a className={styles.wideFlexibleModalColumnItem} href={each.href} key={each.href}>
                    {each.label}
                  </a>
                );
              })}
            </div>
            <div className={styles.wideFlexibleModalColumn}>
              <SubText style={LABEL_STYLE}>EXAMPLES</SubText>
              {Constants.TEMPLATE_EXAMPLES_COMPONENTS.map((each) => {
                return (
                  <a className={styles.wideFlexibleModalColumnItem} href={each.href} key={each.href}>
                    {each.label}
                  </a>
                );
              })}
            </div>
          </div>
          <hr className={styles.divider} />
          <div className={styles.wideFlexibleModalRow}>
            <div className={styles.wideFlexibleModalColumn}>
              <SubText style={LABEL_STYLE}>ANIMATION</SubText>
              {Constants.TEMPLATE_EXAMPLES_ANIMATIONS.map((each) => {
                return (
                  <a className={styles.wideFlexibleModalColumnItem} href={each.href} key={each.href}>
                    {each.label}
                  </a>
                );
              })}
            </div>
            <div className={styles.wideFlexibleModalColumn}>
              <SubText style={LABEL_STYLE}>DESIGN SYSTEM</SubText>
              {Constants.TEMPLATE_EXAMPLES_SYSTEM.map((each) => {
                return (
                  <a className={styles.wideFlexibleModalColumnItem} href={each.href} key={each.href}>
                    {each.label}
                  </a>
                );
              })}

              <SubText style={LABEL_STYLE_SPACED}>EMPTY</SubText>
              {Constants.TEMPLATE_EXAMPLES_EMPTY.map((each) => {
                return (
                  <a className={styles.wideFlexibleModalColumnItem} href={each.href} key={each.href}>
                    {each.label}
                  </a>
                );
              })}
            </div>
          </div>

          <hr className={styles.divider} />

          <div className={styles.wideFlexibleModalRow}>
            <div className={styles.wideFlexibleModalColumn}>
              <SubText style={LABEL_STYLE}>POLICIES</SubText>
              {Constants.TEMPLATE_POSTS.map((each) => {
                return (
                  <a className={styles.wideFlexibleModalColumnItem} href={each.href} key={each.href}>
                    {each.label}
                  </a>
                );
              })}
            </div>
            <div className={styles.wideFlexibleModalColumn}>
              <SubText style={LABEL_STYLE}>SOCIAL</SubText>
              {Constants.TEMPLATE_LINKS.map((each) => {
                return (
                  <a className={styles.wideFlexibleModalColumnItem} href={each.href} key={each.href}>
                    {each.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </OutsideElementEvent>
    </div>
  );
};

export default ModalNavigationV2;
