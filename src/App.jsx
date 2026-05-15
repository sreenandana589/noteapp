import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  function addNote() {
    if (text.trim() === "") return;

    const newNote = {
      id: Date.now(),
      text: text,
    };

    setNotes([...notes, newNote]);
    setText("");
  }

  function deleteNote(id) {
    const updatedNotes = notes.filter(
      (note) => note.id !== id
    );

    setNotes(updatedNotes);
  }

  return (
    <div>
      <h1>Notes App</h1>

      <input
        type="text"
        placeholder="Enter note"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addNote}>
        Add
      </button>

      {notes.map((note) => (
        <div key={note.id}>
          <p>{note.text}</p>

          <button onClick={() => deleteNote(note.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;