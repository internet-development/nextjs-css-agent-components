import styles from '@patterns/demos/DemoLockScreenFeyAgent.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

import Audio from '@elements/icons/Audio';
import CandlestickChart from '@elements/charts/CandlestickChart';

const IconSearch = (props) => {
  return (
    <svg fill="none" {...props} viewBox="-.5 -.5 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="m18.30421458 8.48125 3.1625 3.1625-1.03020833 1.03020833-3.18645833-3.18645833c-.36737708.27154375-.75071042.4671875-1.15.58697917s-.80610208.1796875-1.2204375.1796875c-1.15095833 0-2.13372917-.40527917-2.9483125-1.21588542s-1.221875-1.7948625-1.221875-2.95286458.40527917-2.14227271 1.21588542-2.95286458c.81060624-.81059188 1.79486249-1.21588542 2.95286458-1.21588542 1.15800208 0 2.14225833.40529354 2.95286458 1.21588542s1.21588542 1.7948625 1.21588542 2.95286458c0 .43125-.06789792.85449792-.20364583 1.26979167-.13574792.41529375-.31543542.790625-.5390625 1.12604167zm-3.424125.33541667c.76537292 0 1.411625-.26416458 1.93870833-.79254167.52708333-.52852083.790625-1.17539583.790625-1.940625 0-.76537292-.26416458-1.411625-.79254167-1.93870833-.52852083-.52708333-1.17539583-.790625-1.940625-.790625-.76537292 0-1.411625.26417896-1.93870833.79254167-.52708333.52852083-.790625 1.17539583-.790625 1.940625 0 .76537292.26416458 1.411625.79254167 1.93870833.52852083.52708333 1.17539583.790625 1.940625.790625zm-13.03525 12.26666666v-17.01041666h7.16354167c-.12779375.2875-.215625.575-.26354167.8625s-.071875.59095625-.071875.91041667c0 1.80487708.56699792 3.22239583 1.70104167 4.25260417 1.13404375 1.03020833 2.61946042 1.5453125 4.45625 1.5453125.26799792 0 .53604375-.01087708.80404167-.03258333.26799792-.02189792.54303958-.0589375.825125-.11116667l2.39583333 2.371875v7.21145832h-17.01041667z" fill="currentColor" />
    </svg>
  );
};

const IconFlashlight = (props) => {
  return (
    <svg fill="none" {...props} viewBox="-.5 -.5 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="m5.75 4.69583333v-2.77916666h11.5v2.77916667h-11.5zm5.7456875 10.49375c.33829167 0 .62722917-.11835417.8668125-.3550625.23958333-.23685208.359375-.52435208.359375-.8625 0-.33829167-.11835417-.62722917-.3550625-.8668125-.23685208-.23958333-.52435208-.359375-.8625-.359375-.33829167 0-.62722917.11835417-.8668125.3550625-.23958333.23685208-.359375.52435208-.359375.8625 0 .33829167.11835417.62722917.3550625.8668125.23685208.23958333.52435208.359375.8625.359375zm-3.5894375 5.89375v-10.61354166l-2.15625-3.1625v-1.17395834h11.5v1.17395833l-2.15625 3.1625v10.61354167z" fill="currentColor" />
    </svg>
  );
};

const IconCamera = (props) => {
  return (
    <svg fill="none" {...props} viewBox="-.5 -.5 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="m11.5 16.603125c1.15 0 2.11633542-.39133542 2.89895833-1.17395833.78262292-.78262292 1.17395833-1.74895833 1.17395833-2.89895833 0-1.16595625-.39133542-2.13626875-1.17395833-2.9109375-.78262292-.77466875-1.74895833-1.16197917-2.89895833-1.16197917-1.16595625 0-2.13626875.38731042-2.9109375 1.16197917s-1.16197917 1.74498125-1.16197917 2.9109375c0 1.15.38731042 2.11633542 1.16197917 2.89895833.77466875.78262292 1.74498125 1.17395833 2.9109375 1.17395833zm0-1.4375c-.76666667 0-1.39758542-.2515625-1.89270833-.7546875-.49512292-.503125-.74270833-1.13001875-.74270833-1.88072917 0-.76666667.24758542-1.39758542.74270833-1.89270833s1.12604167-.74270833 1.89270833-.74270833c.75071042 0 1.37760417.24758542 1.88072917.74270833.503125.49512292.7546875 1.12604167.7546875 1.89270833 0 .75071042-.2515625 1.37760417-.7546875 1.88072917s-1.13001875.7546875-1.88072917.7546875zm-9.58333333 4.959375v-15.165625h4.959375l1.74895833-2.084375h5.75l1.74895833 2.084375h4.959375v15.165625z" fill="currentColor" />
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

const Perplexity = (props) => {
  return (
    <svg {...props} viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M101.008 42L190.99 124.905V124.886V42.1913H208.506V125.276L298.891 42V136.524H336V272.866H299.005V357.035L208.506 277.525V357.948H190.99V278.836L101.11 358V272.866H64V136.524H101.008V42ZM177.785 153.826H81.5159V255.564H101.088V223.472L177.785 153.826ZM118.625 231.149V319.392L190.99 255.655V165.421L118.625 231.149ZM209.01 254.812V165.336L281.396 231.068V272.866H281.489V318.491L209.01 254.812ZM299.005 255.564H318.484V153.826H222.932L299.005 222.751V255.564ZM281.375 136.524V81.7983L221.977 136.524H281.375ZM177.921 136.524H118.524V81.7983L177.921 136.524Z" fill="currentColor" />
    </svg>
  );
};

const Fey = (props) => {
  return (
    <svg {...props} viewBox="0 0 18 29">
      <path fillRule="evenodd" clipRule="evenodd" d="M14.0023 4.86847C14.0023 4.27515 13.7658 3.70609 13.3447 3.2863L11.7281 1.67969L2.31641 11.0521C1.84958 11.5162 1.47921 12.0673 1.22652 12.674C0.973819 13.2808 0.84375 13.9312 0.84375 14.588C0.84375 15.2448 0.973819 15.8952 1.22652 16.502C1.47921 17.1087 1.84958 17.6598 2.31641 18.1238L3.89702 19.7011C3.69238 18.727 3.73484 17.7175 4.02053 16.7639C4.30622 15.8102 4.82614 14.9425 5.53327 14.2393L13.3447 6.45065C13.7658 6.03086 14.0023 5.4618 14.0023 4.86847ZM13.3424 11.0375C13.7649 11.4609 14.0022 12.0347 14.0022 12.6329C14.0022 13.2312 13.7649 13.805 13.3424 14.2284L9.38858 18.1839C8.8241 18.7451 8.37672 19.4129 8.07241 20.1486C7.76811 20.8842 7.61295 21.673 7.61595 22.4692C7.61692 22.8845 7.65997 23.2986 7.74446 23.7053L6.18599 22.1033C5.23793 21.1533 4.70544 19.8658 4.70544 18.5235C4.70544 17.1811 5.23793 15.8936 6.18599 14.9437L11.7279 9.40254L13.3424 11.0375ZM13.3021 22.7473C13.5238 22.9594 13.7 23.2126 13.8202 23.492C13.9405 23.7714 14.0024 24.0714 14.0024 24.3745C14.0024 24.6776 13.9405 24.9776 13.8202 25.257C13.7 25.5365 13.5238 25.7896 13.3021 26.0017L11.6954 27.5671L10.0621 25.9692C9.16557 25.092 8.63499 23.9208 8.57339 22.6831C8.51179 21.4454 8.92357 20.2295 9.72873 19.2716L13.3021 22.7473Z" fill="currentColor"></path>
    </svg>
  );
};

const IconAccountBalance = (props) => {
  return (
    <svg fill="none" {...props} viewBox="-.5 -.5 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="m4.3125 20.125c-.36736271 0-.69878313-.14375-.99427083-.43125-.29548771-.2875-.44322917-.62291667-.44322917-1.00625v-14.375c0-.36736271.14774146-.69878313.44322917-.99427083.29548771-.29548771.62690812-.44322917.99427083-.44322917h14.375c.38333333 0 .71875.14774146 1.00625.44322917s.43125.62690813.43125.99427083v1.29375h-7.23541667c-.92637292 0-1.69303958.30345625-2.3.91041667s-.91041667 1.365625-.91041667 2.27604167v5.43854166c0 .91041667.30345625 1.66908125.91041667 2.27604167s1.37362708.91041667 2.3.91041667h7.23541667v1.26979166c0 .38333333-.14375.71875-.43125 1.00625s-.62291667.43125-1.00625.43125zm8.57708333-4.14479167c-.54303958 0-.97428958-.15970625-1.29375-.47916667s-.47916667-.74270833-.47916667-1.26979167v-5.43854166c0-.54303958.15970625-.9703125.47916667-1.28177083s.75071042-.4671875 1.29375-.4671875h6.44479167c.54303958 0 .97428958.15572917 1.29375.4671875s.47916667.73873125.47916667 1.28177083v5.43854167c0 .52708333-.15970625.95033125-.47916667 1.26979167s-.75071042.47916667-1.29375.47916667h-6.44479167zm2.73125-2.946875c.39928958 0 .7546875-.15572917 1.06614583-.4671875s.4671875-.67481042.4671875-1.09010417c0-.39928958-.15572917-.75071042-.4671875-1.05416667s-.66685625-.45520833-1.06614583-.45520833-.7546875.15175208-1.06614583.45520833-.4671875.65487708-.4671875 1.05416667c0 .41529375.15572917.77864583.4671875 1.09010417.31145833.31145833.66685625.4671875 1.06614583.4671875z" fill="currentColor" />
    </svg>
  );
};

const IconCandleStick = (props) => {
  return (
    <svg fill="none" viewBox="-.5 -.5 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="m6.70833333 19.16666667v-2.15625h-1.91666667v-11.02083333h1.91666667v-2.15625001h1.4375v2.15625h1.91666667v11.02083333h-1.91666667v2.15625001zm8.14583333 0v-5.03125h-1.91666667v-6.22916667h1.91666667v-4.07291667h1.4375v4.07291667h1.91666667v6.22916667h-1.91666667v5.03125z" fill="currentColor" />
    </svg>
  );
};

const STOCKS = [
  {
    name: 'Novo-nordisk A S',
    ticker: 'NVO',
    shares: '1200',
    price_cents: '2634',
    last_price_cents: '2832',
  },
  {
    name: 'Palantir Technologies Inc',
    ticker: 'PLTR',
    shares: '2400',
    price_cents: '1462',
    last_price_cents: '1864',
  },
  {
    name: 'Nvidia Corporation',
    ticker: 'NVDA',
    shares: '2000',
    price_cents: '5852',
    last_price_cents: '3458',
  },
  {
    name: 'Meta Platforms Inc',
    ticker: 'META',
    shares: '5000',
    price_cents: '32211',
    last_price_cents: '31218',
  },
  {
    name: 'Broadcom Inc',
    ticker: 'AVGO',
    shares: '1800',
    price_cents: '14655',
    last_price_cents: '16255',
  },
  {
    name: 'Gilead Sciences Inc',
    ticker: 'GILD',
    shares: '4000',
    price_cents: '7017',
    last_price_cents: '6928',
  },
  {
    name: 'Advanced Micro Devices',
    ticker: 'AMD',
    shares: '10000',
    price_cents: '17135',
    last_price_cents: '17045',
  },
  {
    name: 'Novartis Ag',
    ticker: 'NVS',
    shares: '500',
    price_cents: '8951',
    last_price_cents: '8723',
  },
  {
    name: 'Etsy Inc',
    ticker: 'ETSY',
    shares: '2300',
    price_cents: '7525',
    last_price_cents: '7433',
  },
  {
    name: 'Coinbase Global Inc',
    ticker: 'COIN',
    shares: '1000',
    price_cents: '20345',
    last_price_cents: '22141',
  },
  {
    name: 'Qualcomm Inc',
    ticker: 'QCOM',
    shares: '2000',
    price_cents: '18424',
    last_price_cents: '20262',
  },
];

let totalPortfolioPriceCents = 0;
let totalPortfolioLastPriceCents = 0;
STOCKS.forEach((stock) => {
  totalPortfolioPriceCents = totalPortfolioPriceCents + Number(stock.shares) * Number(stock.price_cents);
  totalPortfolioLastPriceCents = totalPortfolioLastPriceCents + Number(stock.shares) * Number(stock.last_price_cents);
});

const TOTAL_PORTFOLIO_AMOUNT = totalPortfolioPriceCents * 0.01;
const DIFFERENCE = totalPortfolioPriceCents - totalPortfolioLastPriceCents;

const CHART_COLORS = {
  positive: ['transparent', 'var(--theme-success)'],
  negative: ['var(--theme-graph-negative-subdued)', 'var(--theme-graph-negative)'],
  reversePositive: ['var(--theme-success)', 'transparent'],
  reverseNegative: ['var(--theme-graph-negative)', 'var(--theme-graph-negative-subdued)'],
};

const EXAMPLE_DUMMY_DATA = [
  { date: 'JULY', open: 30, high: 110, low: 20, close: 105 },
  { date: 'AUG', open: 55, high: 120, low: 30, close: 115 },
  { date: 'SEPT', open: 55, high: 125, low: 45, close: 120 },
  { date: 'OCT', open: 80, high: 145, low: 70, close: 140 },
];

export default function DemoLockScreenFeyAgent(props) {
  return (
    <div className={styles.root}>
      <div className={styles.top} style={{ paddingTop: 88 }}>
        10-25-2024
      </div>
      <div className={styles.top} style={{ paddingTop: 0 }}>
        11:11 PM
      </div>
      <div className={styles.top} style={{ paddingTop: 0 }}>
        Seattle, Washington
      </div>
      <div className={styles.bottom}>
        <div className={styles.content}>
          <div className={styles.row} style={{ opacity: 0.4 }}>
            <IconFlashlight height="24px" />
          </div>
          <div className={styles.row} style={{ opacity: 0.4 }}>
            <IconCamera height="24px" />
          </div>
          <div className={styles.rowActive} style={{ opacity: 0.4 }}>
            <Perplexity height="24px" />
          </div>
          <div className={styles.rowActive}>
            <Fey height="24px" style={{ paddingLeft: 5 }} />
            <div className={styles.title}>Your Fey Agent is rebalancing your portfolio</div>
          </div>

          <div style={{ padding: `0 0 0 16px` }}>
            <CandlestickChart fontSize="var(--type-scale-fixed-tiny)" fontFamily="var(--font-family-mono)" colors={CHART_COLORS} isHidingYAxis data={EXAMPLE_DUMMY_DATA} height={188} />
          </div>

          <div className={styles.result}>
            <div className={styles.resultLeft}>
              <IconAccountBalance height="16px" />
            </div>
            <div className={styles.resultRight}>
              <div style={{ opacity: 0.6 }}>Managing {Utilities.formatDollars(TOTAL_PORTFOLIO_AMOUNT)}</div>
              <div>Your portfolio is actively being rebalanced by Fey Agent to align with the latest market conditions.</div>
            </div>
          </div>

          <div className={styles.result}>
            <div className={styles.resultLeft}>
              <IconCandleStick height="16px" />
            </div>
            <div className={styles.resultRight}>
              <div style={{ opacity: 0.6 }}>{STOCKS.length} Positions</div>
              <div>You’ve earned {Utilities.formatDollars(DIFFERENCE * 0.01)} since last month.</div>
            </div>
          </div>

          {STOCKS.map((each, index) => {
            let symbol = '├';
            if (index === 0) symbol = '┌';
            if (index === STOCKS.length - 1) symbol = '└';

            let style = { color: `var(--theme-success)` };
            if (Number(each.price_cents) < Number(each.last_price_cents)) {
              style = { color: `var(--theme-error)` };
            }

            return (
              <div className={styles.subResult} style={style} key={each.ticker}>
                <div className={styles.subResultLeft}>{symbol}</div>
                <div className={styles.subResultRight}>
                  <div className={styles.ticker}>
                    <span>{each.ticker}</span>
                    <span>{each.shares}</span>
                    <span>{Utilities.formatDollars(Number(each.price_cents) * 0.01)}</span>
                    <span>{Utilities.formatDollars(Number(each.shares) * Number(each.price_cents) * 0.01)}</span>
                  </div>
                </div>
              </div>
            );
          })}

          <div className={styles.row} style={{ opacity: 0.4 }}>
            <IconSearch height="24px" />
          </div>
          <div className={styles.row} style={{ opacity: 0.4 }}>
            <Audio height="24px" />
          </div>
        </div>
      </div>
      <div className={styles.top} style={{ paddingTop: 0, paddingBottom: 88, opacity: 0.4 }}>
        <SwipeUp height="16px" style={{ marginRight: 8 }} />
        Swipe up to open
      </div>
    </div>
  );
}
