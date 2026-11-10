import * as React from 'react';

import GlobalModalManager from '@runtime/modals/GlobalModalManager';
import GridLayout from '@elements/layouts/GridLayout';
import ImageBlock from '@elements/visuals/ImageBlock';
import IsometricProductBox from '@elements/visuals/IsometricProductBox';
import Navigation from '@patterns/chrome/Navigation';
import Page from '@patterns/chrome/Page';
import Table from '@components/Table';
import Tag from '@elements/marks/Tag';
import TwoColumnLayoutFull from '@elements/layouts/TwoColumnLayoutFull';

const TABLE_HEADINGS = [``, `CSS Variable`, `Preview`];

const TABLE_DATA = ['var(--theme-foreground)', 'var(--theme-foreground-secondary)', 'var(--theme-text)', 'var(--theme-border)', 'var(--theme-border-subdued)', 'var(--theme-primary)', 'var(--theme-input-active)', 'var(--theme-error)', 'var(--theme-error-subdued)', 'var(--theme-success)', 'var(--theme-success-subdued)', 'var(--theme-button)', 'var(--theme-button-text)', 'var(--theme-background)', 'var(--theme-background-overlay)', 'var(--theme-background-box-top)', 'var(--theme-background-box-side)', 'var(--theme-background-box-front)'].map((backgroundColor) => {
  return { data: [``, <Tag>{backgroundColor}</Tag>, <ImageBlock style={{ backgroundColor }} />] };
});

function ExampleSystemColors(props) {
  return (
    <Page title="wireframes.internet.dev ➝ system ➝ colors" description="A lightweight website template to test our design system. You can view this template on GitHub and see how we write websites." url="https://wireframes.internet.dev/examples/system/colors">
      <Navigation />
      <TwoColumnLayoutFull
        sidebar={
          <GridLayout style={{ overflow: 'hidden' }}>
            <IsometricProductBox x={228} y={300} />
          </GridLayout>
        }
      >
        <Table data={TABLE_DATA} headings={TABLE_HEADINGS} style={{ marginTop: 64 }} />
      </TwoColumnLayoutFull>
      <GlobalModalManager />
    </Page>
  );
}

export async function getServerSideProps(context) {
  return {
    props: {},
  };
}

export default ExampleSystemColors;
