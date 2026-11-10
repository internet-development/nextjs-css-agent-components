import * as React from 'react';

import DemoLockScreenCalendar from '@patterns/demos/DemoLockScreenCalendar';
import GlobalModalManager from '@runtime/modals/GlobalModalManager';
import Page from '@patterns/chrome/Page';

function ExampleSearchVersionLockScreen(props) {
  return (
    <Page isNotOpenSourceExample title="Components ➝ search lockscreen" description="A lightweight website template to test our design system. You can view this template on GitHub and see how we write websites." url="https://wireframes.internet.dev/examples/components/search-lockscreen">
      <DemoLockScreenCalendar />
      <GlobalModalManager />
    </Page>
  );
}

export async function getServerSideProps(context) {
  return {
    props: {},
  };
}

export default ExampleSearchVersionLockScreen;
