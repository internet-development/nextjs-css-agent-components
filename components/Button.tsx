import styles from '@components/Button.module.css';

import Loader from '@elements/controls/Loader';

export default function Button(props) {
  const { visual, loading, ...rest } = props;

  if (visual) {
    return (
      <button className={styles.visual} disabled style={props.style}>
        {props.children}
      </button>
    );
  }

  if (loading) {
    return (
      <div aria-busy className={styles.loader} style={props.style}>
        <Loader />
      </div>
    );
  }

  if (props.href) {
    return <a className={styles.root} {...rest} />;
  }

  return (
    <button className={styles.root} disabled={props.disabled} onClick={props.onClick} style={props.style}>
      {props.children}
    </button>
  );
}
