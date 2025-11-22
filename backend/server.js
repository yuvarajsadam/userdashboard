 const express = require('express')
const dot = require('dotenv')
const mongoose = require('mongoose')
const user = require('./model/userModel')
const cors=require("cors")
dot.config()
 
const app = express()
const port = process.env.PORT || 5000

app.use(cors())
// Middleware
app.use(express.json())

// DB Connect
const connect = async () => {
  try {
    await mongoose.connect(process.env.CONNECT)
    console.log("✓ Database connected")
  } catch (e) {
    console.log("✗ DB connection failed:", e.message)
  }
}
connect()

// GET users
app.get("/", async (req, res) => {
  try {
    const data = await user.find()
    res.json({data })
  } catch (e) {
    res.status(500).json({ success: false, error: e.message })
  }
})

// POST users
app.post("/", async (req, res) => {
  try {
    const result = await user.insertMany(req.body)
    res.status(201).json({ success: true, created: result })
  } catch (e) {
    res.status(400).json({ success: false, error: e.message })
  }
})
 app.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params
    const result = await user.findByIdAndDelete(id)

    if (!result) {
      return res.status(404).json({ success: false, message: "User not found" })
    }

    res.json({ success: true, deleted: result })
  } catch (e) {
    res.status(500).json({ success: false, error: e.message })
  }
})
 
// Get single user by ID
app.get("/user/:id", async (req, res) => {
  try {
    const u = await user.findById(req.params.id);
    res.json(u);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Add new note
app.post("/user/:id/notes", async (req, res) => {
  try {
    const u = await user.findById(req.params.id);
    u.notes.push(req.body);
    await u.save();
    res.json(u);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Delete note
app.delete("/user/:id/notes/:noteId", async (req, res) => {
  try {
    const u = await user.findById(req.params.id);
    u.notes = u.notes.filter(n => n._id != req.params.noteId);
    await u.save();
    res.json(u);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Update note
app.put("/user/:id/notes/:noteId", async (req, res) => {
  try {
    const u = await user.findById(req.params.id);
    const note = u.notes.id(req.params.noteId);

    note.title = req.body.title;
    note.content = req.body.content;
    note.updatedAt = new Date();

    await u.save();
    res.json(u);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

  
 


app.listen(port, () => {
  console.log(`⚡ Server running on port ${port}`)
})
