import { useState } from 'react';

import classes from '../styles/NotesList.module.css';
import Modal from './Modal.jsx';
import NewNote from './NewNote.jsx';
import Note from './Note.jsx';

export default function NotesList({ isModalVisible, onHideModal, onAddNote, notes }) {
  const [note, setNote] = useState({});

  function changeInputHandler(event) {
    if (event.target.id === 'title') {
      setNote((prevNote) => ({ ...prevNote, title: event.target.value }));
    } else {
      setNote((prevNote) => ({ ...prevNote, text: event.target.value }));
    }
  }

  function submitNoteHandler(note) {
    closeInputHandler();
    onAddNote(note);
  }

  function closeInputHandler() {
    setNote({});
    onHideModal();
  }

  return (
    <>
      {isModalVisible && (
        <Modal onClose={closeInputHandler}>
          <NewNote onInputChange={changeInputHandler} onSubmit={submitNoteHandler} onCancel={closeInputHandler} />
        </Modal>
      )}
      <ul className={classes.notes}>
        <Note title={note.title} text={note.text} />
        {notes.map((note) => (
          <Note key={note.date} title={note.title} text={note.text} />
        ))}
      </ul>
    </>
  );
}