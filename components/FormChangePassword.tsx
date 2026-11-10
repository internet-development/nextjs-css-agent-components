import styles from '@components/FormChangePassword.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

import Button from '@components/Button';
import Input from '@elements/controls/Input';

import { FormHeading, FormParagraph, InputLabel } from '@elements/type/forms';

function FormChangePassword(props) {
  const id = React.useId();
  const [password, setPassword] = React.useState<string>('');
  const [confirm, setConfirm] = React.useState<string>('');

  const disabled = Utilities.isEmpty(password) || Utilities.isEmpty(confirm) || password !== confirm || password.length < 4;

  return (
    <div className={styles.root} style={props.style}>
      <FormHeading>Change password</FormHeading>
      <FormParagraph>Change your password for your account.</FormParagraph>

      <InputLabel htmlFor={`${id}-password`} style={{ marginTop: 48 }}>
        New password
      </InputLabel>
      <Input autoComplete="new-password" id={`${id}-password`} onChange={(e) => setPassword(e.target.value)} value={password} type="password" style={{ marginTop: 8 }} />
      <InputLabel htmlFor={`${id}-confirm`} style={{ marginTop: 24 }}>
        Confirm password
      </InputLabel>
      <Input autoComplete="new-password" id={`${id}-confirm`} onChange={(e) => setConfirm(e.target.value)} value={confirm} type="password" style={{ marginTop: 8 }} />

      <Button onClick={() => props.onSubmit?.({ password })} visual={disabled} style={{ marginTop: 24 }}>
        Change
      </Button>
    </div>
  );
}

export default FormChangePassword;
