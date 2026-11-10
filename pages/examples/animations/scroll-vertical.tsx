import * as React from 'react';
import * as Server from '@common/server';

import GlobalModalManager from '@runtime/modals/GlobalModalManager';
import Navigation from '@patterns/chrome/Navigation';
import Page from '@patterns/chrome/Page';
import ScrollVertical from '@elements/scroll/ScrollVertical';

function ExampleScrollVertical(props) {
  return (
    <Page title="wireframes.internet.dev ➝ animations ➝ scroll vertical" description="A lightweight website template to test our design system. You can view this template on GitHub and see how we write websites." url="https://wireframes.internet.dev/examples/animations/scroll-vertical">
      <Navigation />
      <ScrollVertical colorEnd="var(--theme-text)" colorStart="var(--theme-background)" height="200vh" />
      <GlobalModalManager />
    </Page>
  );
}

export async function getServerSideProps(context) {
  const { sessionKey, viewer } = await Server.setup(context);

  return {
    props: { sessionKey, viewer },
  };
}

export default ExampleScrollVertical;
