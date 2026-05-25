import { useState, useEffect } from 'react'
import './App.css'
import { motion, AnimatePresence } from 'framer-motion'

function App() {
  useEffect(() => {
    fetch("http://localhost:3000/notes").then((res) => {
      return res.json()
    }).then((data) => {
      setNotes(data)
    })
  }, []
  )
  const [currentNote, setCurrentNote] = useState("")
  const [notes, setNotes] = useState([])
  function addNote() {
    if (currentNote == "") {
      return
    }
    fetch("http://localhost:3000/notes", {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ note: currentNote })
    }).then(res => res.json())
      .then((data) => {
        setNotes([...notes, data])
        setCurrentNote("")
      })

  }
  function updateCurrentNote(event) {
    setCurrentNote(event.target.value)
  }
  function deleteNode(index) {
    fetch(`http://localhost:3000/notes/${index}`, {
      method: 'DELETE'
    })
      .then(() => {
        setNotes(notes.filter((note) => note._id != index))
      })
  }
  return (
    <>
      <div className='container'>
        <h1>My Notes</h1>
        <div className='input-area'><textarea onChange={updateCurrentNote} value={currentNote}></textarea>
          <button onClick={addNote}>Add</button>
        </div>
        <div className='notes-list'>
          <ul>
            {notes.map((note, index) => <li key={note._id}>{note.note}<button onClick={() => deleteNode(note._id)}>Delete</button></li>)}
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
