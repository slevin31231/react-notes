import classes from '../styles/Note.module.css';

export default function Note({ title, text }) {
  return (
    <li className={classes.note}>
      {!title && !text && <p className={classes.placeholder}>. . .</p>}
      <p className={classes.title}>{title}</p>
      <p className={classes.text}>{text}</p>
    </li>
  );
}
