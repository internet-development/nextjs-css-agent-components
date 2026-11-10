import * as React from 'react';

import DemoSearchComponent from '@patterns/demos/DemoSearchComponentOne';
import GlobalModalManager from '@runtime/modals/GlobalModalManager';
import Page from '@patterns/chrome/Page';

function ExampleSearchVersion1(props) {
  return (
    <Page isNotOpenSourceExample title="Components ➝ search concept I" description="A lightweight website template to test our design system. You can view this template on GitHub and see how we write websites." url="https://wireframes.internet.dev/examples/components/search-1">
      <DemoSearchComponent />
      <GlobalModalManager />
    </Page>
  );
}

export async function getServerSideProps(context) {
  return {
    props: {},
  };
}

export default ExampleSearchVersion1;
