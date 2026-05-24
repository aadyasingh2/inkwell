const express = require('express')
require('dotenv').config()
const mongoose = require('mongoose')
const port = process.env.PORT
const app = express()

app.get('/', (req, res) =>
    res.send('App is loading'))
app.listen(port)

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