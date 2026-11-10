import styles from '@patterns/demos/DemoLockScreenCalendar.module.css';

import * as React from 'react';

const IconEmergency = (props) => {
  return (
    <svg fill="none" viewBox="-.5 -.5 24 24" {...props} xmlns="http://www.w3.org/2000/svg">
      <path d="m5.03125 19.16666667v-1.4375h1.46145833l2.32395833-7.66666667h5.36666667l2.32395833 7.66666667h1.46145833v1.4375h-12.9375zm5.75-11.97916667v-4.3125h1.4375v4.3125zm5.63020833 2.34791667-1.03020833-1.03020833 3.06666667-3.04270833 1.00625 1.00625-3.04270833 3.06666667zm1.31770834 4.6v-1.4375h4.3125v1.4375zm-11.140625-4.6-3.04270834-3.06666667 1.00625-1.00625 3.06666667 3.04270833-1.03020833 1.03020833zm-5.63020834 4.6v-1.4375h4.3125v1.4375z" fill="currentColor" />
    </svg>
  );
};

const SwipeUp = (props) => {
  return (
    <svg fill="none" {...props} viewBox="-.5 -.5 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="m5.41467917 12.81780417c-.75069604-.97428958-1.32170458-2.03645833-1.71302083-3.18645833-.39132104-1.15-.58697917-2.33991458-.58697917-3.56979167 0-.51112708.03194125-1.02220625.09583333-1.53333333.06388729-.51111271.15972063-1.02222542.2875-1.53333333l-1.77291667 1.74895833-.67083333-.67083333 3.01875-3.01875 3.01875 3.01875-.67083333.67083333-1.86875-1.84479167c-.12777938.51110792-.23958333 1.03020833-.33541667 1.55729167-.09583333.52708333-.14375 1.06216875-.14375 1.60520833 0 1.10208333.17169979 2.16822917.51510417 3.1984375.34341875 1.03020833.85052083 1.98456458 1.52135417 2.86302083zm9.05625 7.52291667-7.403125-3.42604167.43125-1.62916667 3.378125-.26354167-3.04270833-8.31354167 1.365625-.52708333 2.61145833 7.21145833 1.509375-.55104167-1.46145833-4.04895833 1.34166667-.47916667 1.46145833 4.04895833 1.48541667-.55104167-1.12604167-3.13854167 1.34166667-.503125 1.15 3.1625 1.509375-.55104167-.503125-1.34166667 1.365625-.52708333 2.99479167 8.3375-8.409375 3.090625z" fill="currentColor" />
    </svg>
  );
};

const Column = (props) => {
  let style = { ...props.style };
  if (props.isActive) {
    style = { background: `#565151` };
  }

  return (
    <div className={styles.column} style={style}>
      {props.day ? (
        <div className={styles.columnRow}>
          <span className={styles.square}>{props.day}</span>
        </div>
      ) : null}
      {props.children}
    </div>
  );
};

export default function DemoLockScreenCalendar(props) {
  return (
    <div className={styles.root}>
      <div className={styles.top} style={{ paddingTop: 88 }}>
        10-23-2024
      </div>
      <div className={styles.top} style={{ paddingTop: 0 }}>
        11:11 AM
      </div>
      <div className={styles.top} style={{ paddingTop: 0 }}>
        <IconEmergency height="10px" style={{ color: 'var(--theme-error)', marginRight: 8 }} />
        89 notifications
      </div>
      <div className={styles.top} style={{ paddingTop: 0 }}>
        <IconEmergency height="10px" style={{ color: 'var(--theme-error)', marginRight: 8 }} />2 events today
      </div>
      <div className={styles.bottom}>
        <div className={styles.content}>
          <div className={styles.calendar}>
            <div className={styles.calendarRow}>
              <Column></Column>
              <Column></Column>
              <Column day="01"></Column>
              <Column day="02">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="03"></Column>
              <Column day="04">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="05">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                </div>
              </Column>
            </div>
            <div className={styles.calendarRow}>
              <Column day="06">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="07">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="08"></Column>
              <Column day="09"></Column>
              <Column day="10"></Column>
              <Column day="11">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="12">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                </div>
              </Column>
            </div>
            <div className={styles.calendarRow}>
              <Column day="13">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="14">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="15">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="16">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="17">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="18">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="19">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                </div>
              </Column>
            </div>
            <div className={styles.calendarRow}>
              <Column day="20"></Column>
              <Column day="21">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="22">
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                  <span className={styles.past}></span>
                </div>
              </Column>
              <Column day="23" isActive>
                <div className={styles.columnRow}>
                  <span className={styles.past}></span>
                  <span className={styles.event}></span>
                  <span className={styles.event}></span>
                </div>
              </Column>
              <Column day="24"></Column>
              <Column day="25">
                <div className={styles.columnRow}>
                  <span className={styles.event}></span>
                </div>
              </Column>
              <Column day="26">
                <div className={styles.columnRow}>
                  <span className={styles.event}></span>
                  <span className={styles.event}></span>
                  <span className={styles.event}></span>
                  <span className={styles.event}></span>
                </div>
              </Column>
            </div>
            <div className={styles.calendarRow}>
              <Column day="27"></Column>
              <Column day="28">
                <div className={styles.columnRow}>
                  <span className={styles.event}></span>
                </div>
              </Column>
              <Column day="29">
                <div className={styles.columnRow}>
                  <span className={styles.event}></span>
                  <span className={styles.event}></span>
                </div>
              </Column>
              <Column day="30"></Column>
              <Column day="31">
                <div className={styles.columnRow}>
                  <span className={styles.event}></span>
                  <span className={styles.event}></span>
                  <span className={styles.event}></span>
                  <span className={styles.event}></span>
                </div>
              </Column>
              <Column></Column>
              <Column></Column>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.top} style={{ paddingTop: 0, opacity: 0.4, paddingBottom: 88 }}>
        <SwipeUp height="16px" style={{ marginRight: 8 }} />
        Swipe up to open
      </div>
    </div>
  );
}
