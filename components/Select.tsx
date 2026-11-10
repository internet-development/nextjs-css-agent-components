import styles from '@components/Select.module.css';

import * as Utilities from '@common/utilities';

import Caret from '@elements/icons/Caret';

export default function Select(props) {
  if (!props.options || !props.options.length) {
    return (
      <figure className={styles.disabled} style={props.style}>
        <span className={styles.passiveText}>No options available</span>
      </figure>
    );
  }

  const selected = (!Utilities.isEmpty(props.value) && props.options.find((each) => each.value === props.value)) || props.options[0];
  const valueProps = props.onChange ? { value: selected.value, onChange: props.onChange } : { defaultValue: selected.value };

  return (
    <figure className={styles.root} style={props.style}>
      <span className={styles.activeText}>{selected.label}</span>
      <Caret height="12px" className={styles.icon} />
      <select className={styles.select} name={props.name} id={props.id} {...valueProps}>
        {props.options.map((each, index) => {
          return (
            <option key={`${each.value}-${index}`} value={each.value}>
              {each.label}
            </option>
          );
        })}
      </select>
    </figure>
  );
}
