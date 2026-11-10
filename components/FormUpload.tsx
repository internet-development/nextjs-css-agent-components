import styles from '@components/FormUpload.module.css';

import * as React from 'react';
import * as Utilities from '@common/utilities';

import ActionItem from '@elements/marks/ActionItem';
import Loader from '@elements/controls/Loader';

function FormUpload(props) {
  const id = `template-form-upload-input-${React.useId()}`;
  const [isDragOver, setIsDragOver] = React.useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      props.onSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      props.onSetFile(e.target.files[0]);
    }
  };

  if (props.isActionItem) {
    return (
      <ActionItem icon={props.loading ? <Loader style={{ height: 16, width: 16, borderRadius: 16 }} /> : `⊹`} htmlFor={id}>
        <input className={styles.input} id={id} type="file" onChange={handleChange} />
        {props.children}
      </ActionItem>
    );
  }

  return (
    <div className={styles.root} onDragOver={handleDragOver} onDragEnter={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} style={props.style}>
      <input className={styles.input} id={id} type="file" onChange={handleChange} />
      <label className={Utilities.classNames(styles.body, isDragOver ? styles.hover : null)} htmlFor={id}>
        {!props.loading ? `Upload a file from your machine` : <Loader />}
      </label>
    </div>
  );
}

export default FormUpload;
