import * as React from 'react';
import * as Server from '@common/server';

import AreaChart from '@elements/charts/AreaChart';
import Cookies from '@modules/cookies';
import GlobalModalManager from '@runtime/modals/GlobalModalManager';
import KeyHeader from '@patterns/chrome/KeyHeader';
import Page from '@patterns/chrome/Page';
import Table from '@components/Table';
import ThinAppLayout from '@elements/layouts/ThinAppLayout';
import ThinAppLayoutHeader from '@components/ThinAppLayoutHeader';

import { H1, Text, SubText, UnitLabel } from '@elements/type';
import { FormHeading, FormParagraph } from '@elements/type/forms';

const TABLE_HEADINGS = ['key', 'value'];

function ExampleStock(props) {
  const [key, setKey] = React.useState<string>(props.sessionKey);

  const symbol = String(props.symbol).toUpperCase();
  const stock = (props.stock && props.stock[symbol] && props.stock[symbol].quote) || {};

  // Memoized so typing in the KeyHeader does not hand AreaChart a new array and trigger a full D3 redraw.
  const parsedData = React.useMemo(
    () =>
      props.data && props.data.length
        ? props.data.map((item) => ({
            ...item,
            date: new Date(item.priceDate),
            close: +item.close,
            value: +item.close,
          }))
        : null,
    [props.data]
  );

  const isDataHydrated = stock && parsedData;

  const tableData = Object.keys(stock).map((each) => {
    return {
      id: each,
      data: [each, String(stock[each])],
    };
  });

  return (
    <Page title={`wireframes.internet.dev ➝ features ➝ stocks ➝ symbol: ${props.symbol}`} description="A lightweight website template to test our design system. You can view this template on GitHub and see how we write websites." url={`https://wireframes.internet.dev/examples/features/stocks/${props.symbol}`}>
      <KeyHeader onInputChange={setKey} value={key} viewer={props.viewer} />
      <ThinAppLayout>
        <ThinAppLayoutHeader
          token={key}
          onSignOut={() => {
            const confirm = window.confirm('Are you sure you want to sign out?');
            if (!confirm) {
              return;
            }

            setKey('');
            Cookies.remove('sitekey');
            window.location.reload();
          }}
        />
        {isDataHydrated ? (
          <>
            <Text style={{ marginTop: `1rem` }}>
              {stock.companyName} ({props.symbol})
            </Text>
            <H1 style={{ marginTop: `1rem` }}>
              {stock.iexRealtimePrice} <UnitLabel>USD</UnitLabel>
            </H1>
            <SubText style={{ marginTop: 8 }}>Last updated at {stock.latestTime}</SubText>
            <SubText style={{ marginTop: 4 }}>
              {props.symbol} is trading at {stock.peRatio} times earnings.
            </SubText>
          </>
        ) : (
          <FormHeading style={{ marginTop: 48 }}>Access denied</FormHeading>
        )}
        <br />
        <br />
        {isDataHydrated ? <AreaChart data={parsedData} /> : <FormParagraph>You must be signed in to view stock quotes</FormParagraph>}
        {isDataHydrated ? <Table data={tableData} headings={TABLE_HEADINGS} style={{ marginTop: 24 }} /> : null}
      </ThinAppLayout>
      <GlobalModalManager />
    </Page>
  );
}

export async function getServerSideProps(context) {
  let data = null;
  let stock = null;

  const { sessionKey, viewer } = await Server.setup(context);

  try {
    const response = await fetch('https://api.internet.dev/api/markets/stocks', {
      method: 'POST',
      headers: { 'X-API-KEY': sessionKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ tickers: context.params.ticker }),
    });
    const result = await response.json();
    if (result && result.data) {
      stock = result.data;
    }
  } catch (e) {}

  try {
    const response = await fetch(`https://api.internet.dev/api/markets/stocks/${context.params.ticker}`, {
      method: 'POST',
      headers: { 'X-API-KEY': sessionKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ range: '12m' }),
    });
    const result = await response.json();
    if (result && result.data) {
      data = result.data;
    }
  } catch (e) {}

  return {
    props: { sessionKey, viewer, data, stock, symbol: context.params.ticker },
  };
}

export default ExampleStock;
