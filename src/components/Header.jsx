import { MdPostAdd, MdClear, MdMessage } from 'react-icons/md';

import classes from '../styles/Header.module.css';

export default function Header({ onCreateNote, onClear }) {
  return (
    <header className={classes.header}>
      <h1 className={classes.logo}>
        <MdMessage />
        React Notes
      </h1>
      <p className={classes.actions}>
        <button type="button" onClick={onClear}>
          <MdClear size={18} />
          Clear
        </button>
        <button onClick={onCreateNote}>
          <MdPostAdd size={18} />
          New Note
        </button>
      </p>
    </header>
  );
}
