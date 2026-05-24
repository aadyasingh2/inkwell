import { useState } from 'react'
import './App.css'
import { motion, AnimatePresence } from 'framer-motion'

function App() {
  const [currentNote, setCurrentNote] = useState("")
  const [notes, setNotes] = useState([])
  function addNote() {
    if (currentNote == "") {
      return
    }
    setNotes([...notes, currentNote])
    setCurrentNote("")
  }
  function updateCurrentNote(event) {
    setCurrentNote(event.target.value)
  }
  function deleteNode(index) {
    setNotes(notes.filter((note, i) => i != index))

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
            {notes.map((note, index) => <li key={index}>{note}<button onClick={() => deleteNode(index)}>Delete</button></li>)}
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
