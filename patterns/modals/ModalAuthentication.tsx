import styles from '@patterns/modals/Modals.module.css';

import * as Queries from '@common/queries';
import * as React from 'react';
import * as Utilities from '@common/utilities';

import ActionItem from '@elements/marks/ActionItem';
import Apple from '@elements/icons/social/Apple';
import Bluesky from '@elements/icons/social/Bluesky';
import Button from '@components/Button';
import Cookies from '@modules/cookies';
import Google from '@elements/icons/social/Google';
import Input from '@elements/controls/Input';
import OutsideElementEvent from '@runtime/detectors/OutsideElementEvent';

import { FormSubHeading, FormParagraph, InputLabel } from '@elements/type/forms';
import { ModalComponent } from '@runtime/modals/ModalContext';

export interface ModalAuthenticationProps {
  active?: string;
  viewer?: any | null;
  parentId?: string;
}

const ModalAuthentication: ModalComponent<ModalAuthenticationProps> = (props) => {
  const [email, setEmail] = React.useState<string>('');
  const [password, setPassword] = React.useState<string>('');
  const [loading, setLoading] = React.useState<boolean>(false);
  const [showHandleInput, setShowHandleInput] = React.useState<boolean>(false);
  const [blueskyHandle, setBlueskyHandle] = React.useState<string>('');
  const id = React.useId();

  if (props.viewer) {
    return (
      <div className={styles.wrapper}>
        <OutsideElementEvent onOutsideEvent={() => props.onClose()} style={{ width: '100%', maxWidth: 488, margin: `0 auto 0 auto` }}>
          <div className={styles.childModal} style={{ width: '100%', padding: 24 }}>
            <FormSubHeading>You are authenticated</FormSubHeading>
            <FormParagraph>To clear your session, click on the button below.</FormParagraph>
            <Button
              loading={loading}
              onClick={async () => {
                const confirm = window.confirm('Are you sure?');
                if (!confirm) {
                  return;
                }

                Cookies.remove('sitekey');
                window.location.reload();
              }}
              style={{ marginTop: 24, width: '100%' }}
            >
              Sign out
            </Button>
          </div>
        </OutsideElementEvent>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <OutsideElementEvent onOutsideEvent={() => props.onClose()} style={{ width: '100%', maxWidth: 488, margin: `0 auto 0 auto` }}>
        <div className={styles.childModal} style={{ width: '100%', padding: 24 }}>
          <FormSubHeading>Join or sign in</FormSubHeading>
          <FormParagraph>Sign in or create an account to enhance your experience. Enter your e-mail and password or use an OAuth provider to get started.</FormParagraph>
          <InputLabel htmlFor={`${id}-email`} style={{ marginTop: 24 }}>
            E-mail
          </InputLabel>
          <Input id={`${id}-email`} onChange={(e) => setEmail(e.target.value)} name="email" style={{ marginTop: 8 }} type="text" placeholder="Your e-mail" value={email} />
          <InputLabel htmlFor={`${id}-password`} style={{ marginTop: 24 }}>
            Password
          </InputLabel>
          <Input id={`${id}-password`} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" name="password" style={{ marginTop: 8 }} type="password" value={password} />

          <div style={{ marginTop: 24 }}>
            <ActionItem icon={`⭢`} active={props.active === 'PERSONAL'} href="/examples/features/authentication/forgot-password">
              Forgot password?
            </ActionItem>
          </div>

          <Button
            loading={loading}
            onClick={async () => {
              if (Utilities.isEmpty(email)) {
                alert('You must provide an e-mail.');
                return;
              }

              if (Utilities.isEmpty(password)) {
                alert('You must provide a password.');
                return;
              }

              if (password.length < 4) {
                alert('You must use at least 4 characters for your password.');
                return;
              }

              setLoading(true);
              const response = await Queries.onPublicUserAuthenticate({ email, password });
              setLoading(false);
              if (!response) {
                alert('Something went wrong. This is also a lazy message. Ideally the error message would have told you that you forgot to put your email or password.');
                return;
              }
              Cookies.remove('sitekey');

              const confirm = window.confirm('Would you like to save your Cookie to maintain a session?');
              if (confirm) {
                Cookies.set('sitekey', response.user.key, { secure: true });
              }

              props.onClose();
              window.location.reload();
            }}
            style={{ marginTop: 24, width: '100%' }}
          >
            Continue with e-mail
          </Button>
          {loading ? null : (
            <Button loading={loading} href="https://api.internet.dev/authenticate-google?domain=REDIRECT_WIREFRAMES_INTERNET_DEV" style={{ marginTop: 16, width: '100%' }}>
              <Google height="16px" style={{ marginRight: 12 }} /> Sign in with Google
            </Button>
          )}
          {loading ? null : (
            <Button loading={loading} href="https://api.internet.dev/authenticate-apple?domain=REDIRECT_WIREFRAMES_INTERNET_DEV" style={{ marginTop: 16, width: '100%' }}>
              <Apple height="16px" style={{ marginRight: 12 }} /> Sign in with Apple
            </Button>
          )}
          {loading || showHandleInput ? null : (
            <Button onClick={() => setShowHandleInput(true)} style={{ marginTop: 16, width: '100%' }}>
              <Bluesky height="16px" style={{ marginRight: 12, color: '#0A7AFF' }} /> Sign in with Bluesky
            </Button>
          )}
          {showHandleInput && (
            <div style={{ marginTop: 24 }}>
              <InputLabel htmlFor={`${id}-bluesky`}>Enter your Bluesky handle:</InputLabel>
              <Input id={`${id}-bluesky`} value={blueskyHandle} onChange={(e) => setBlueskyHandle(e.target.value)} placeholder="e.g., @yourhandle.bsky.social" style={{ width: '100%', marginTop: 8 }} />
              <Button href={`https://api.internet.dev/authenticate-bluesky?domain=REDIRECT_WIREFRAMES_INTERNET_DEV&handle=${encodeURIComponent(blueskyHandle)}`} style={{ marginTop: 16, width: '100%' }}>
                Submit
              </Button>
            </div>
          )}
        </div>
      </OutsideElementEvent>
    </div>
  );
};

export default ModalAuthentication;
