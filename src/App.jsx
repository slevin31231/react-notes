import { useState, useEffect } from 'react';

import Header from './components/Header.jsx';
import NotesList from './components/NotesList.jsx';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notes, setNotes] = useState(JSON.parse(localStorage.getItem('notes')) || []);

  function hideModalHandler() {
    setIsModalOpen(false);
  }

  function showModalHandler() {
    setIsModalOpen(true);
  }

  function addNoteHandler(note) {
    setNotes((prevNotes) => [note, ...prevNotes]);
  }

  function clearNotesHandler() {
    localStorage.clear();
    setNotes([]);
  }

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  return (
    <>
      <Header onCreateNote={showModalHandler} onClear={clearNotesHandler} />
      <main>
        <NotesList isModalVisible={isModalOpen} onHideModal={hideModalHandler} onAddNote={addNoteHandler} notes={notes} />
      </main>
    </>
  );
}
