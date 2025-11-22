import React, { useEffect, useState } from "react";
import "./index.css";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // ✨ Single URL variable
  const BASE_URL = "http://localhost:5001";

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`${BASE_URL}/user/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);

  const addNote = async () => {
    const res = await fetch(`${BASE_URL}/user/${userId}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, content: newContent })
    });

    const updated = await res.json();
    setUser(updated);
    setNewTitle("");
    setNewContent("");
  };

  const deleteNote = async (noteId) => {
    const res = await fetch(`${BASE_URL}/user/${userId}/notes/${noteId}`, {
      method: "DELETE",
    });

    const updated = await res.json();
    setUser(updated);
  };

  const startEdit = (note) => {
    setEditId(note._id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const saveEdit = async () => {
    const res = await fetch(`${BASE_URL}/user/${userId}/notes/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle, content: editContent })
    });

    const updated = await res.json();
    setUser(updated);
    setEditId(null);
  };

  if (!user) return <h2>Loading Dashboard...</h2>;

  return (
    <div className="dashboard-container">

      {/* Profile */}
      <div className="profile-card">
        <h2>Profile</h2>
        <p><b>Username:</b> {user.username}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Phone:</b> {user.phone}</p>
        <p><b>Age:</b> {user.age}</p>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>

      {/* Add Note */}
      <div className="card">
        <h3>Add New Note</h3>

        <input
          className="input"
          placeholder="Title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />

        <textarea
          className="input"
          placeholder="Content"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
        />

        <button className="btn" onClick={addNote}>
          Add Note
        </button>
      </div>

      <h2>Your Notes</h2>

      {user.notes.length === 0 ? (
        <p>No notes yet.</p>
      ) : (
        user.notes.map((note) => (
          <div key={note._id} className="card">
            {editId === note._id ? (
              <>
                <input
                  className="input"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <textarea
                  className="input"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                />
                <button className="btn" onClick={saveEdit}>
                  Save
                </button>
              </>
            ) : (
              <>
                <h3>{note.title}</h3>
                <p>{note.content}</p>

                <button className="btn-small" onClick={() => startEdit(note)}>
                  Edit
                </button>
                <button
                  className="btn-small delete"
                  onClick={() => deleteNote(note._id)}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Dashboard;
