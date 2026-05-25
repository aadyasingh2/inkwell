const express = require('express')
require('dotenv').config()
const mongoose = require('mongoose')
const port = process.env.PORT
const app = express()
app.use(express.json())
app.get('/', (req, res) =>
    res.send('App is loading'))
app.listen(port)
const cors = require('cors')
app.use(cors())

const uri = process.env.MONGO_URI
mongoose.connect(uri).then(() => console.log("it worked!")).catch(() => console.log("it failed!"))
const schema = new mongoose.Schema({
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    },
    note: {
        type: String,
        required: true
    }
})
const Note = mongoose.model('Note', schema)

//POST ROUTE

app.post('/notes', (req, res) => {
    body = req.body.note
    const noteObj = new Note({ note: body })
    noteObj.save().then(() => res.json(noteObj)).catch(() => res.status(500).json())
})

//get route

app.get('/notes', (req, res) => {
    Note.find().then((notes) => res.json(notes)).catch((err) => res.json(err))
})

//delete route

app.delete('/notes/:id', (req, res) => {
    Note.findByIdAndDelete(req.params.id).then((docs) => res.json(docs)).catch((err) => res.json(err))
})