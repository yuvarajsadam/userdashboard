const mongoose = require("mongoose");

const NoteSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },

  password: {
    type: Number,
    required: true
  },

  phone: {
    type: Number,
    required: true
  },

  age: {
    type: Number,
    required: true
  },

  notes: [NoteSchema]
});

module.exports = mongoose.model("User", UserSchema);
