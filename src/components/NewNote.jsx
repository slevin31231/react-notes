import classes from '../styles/NewNote.module.css';

export default function NewNote({ onInputChange, onCancel, onSubmit }) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = {
      date: new Date().toISOString(),
      title: event.target.title.value,
      text: event.target.text.value,
    }
    onSubmit(formData);
  }

  return (
    <form className={classes.form} onSubmit={handleSubmit}>
      <p>
        <label htmlFor='title'>Title</label>
        <input id='title' type='text' required onChange={onInputChange} />
      </p>
      <p>
        <label htmlFor='text'>Text</label>
        <textarea id='text' required onChange={onInputChange} />
      </p>
      <p className={classes.actions}>
        <button type='button' onClick={onCancel}>Cancel</button>
        <button>Add Note</button>
      </p>
    </form>
  );
}