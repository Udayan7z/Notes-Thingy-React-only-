import React, { useState } from "react";

export default function NoteList({ notes, editNote, deleteNote }) {
  const [editingId, setEditingId] = useState(null);
  const [updatedTitle, setUpdatedTitle] = useState("");
  const [updatedContent, setUpdatedContent] = useState("");
  const [updatedTags, setUpdatedTags] = useState("");

  const handleEditClick = (note) => {
    setEditingId(note.id);
    setUpdatedTitle(note.title);
    setUpdatedContent(note.content);
    setUpdatedTags(note.tags.join(", "));
  };

  const handleSave = (id) => {
    editNote(id, updatedTitle, updatedContent, updatedTags.split(","));
    setEditingId(null);
    setUpdatedTitle("");
    setUpdatedContent("");
    setUpdatedTags("");
  };

  if (notes.length === 0) return <p>No Notes Added.</p>;

  return (
    <div>
      {notes.map((note) => (
        <div key={note.id} className="note-card">

          {editingId === note.id ? (
            <>
              <input
                type="text"
                value={updatedTitle}
                onChange={(e) => setUpdatedTitle(e.target.value)}
                style={{ display: "block", width: "100%", marginBottom: "5px" }}
              />
              <textarea
                value={updatedContent}
                onChange={(e) => setUpdatedContent(e.target.value)}
                style={{ display: "block", width: "100%", marginBottom: "5px" }}
              />
              <input
                type="text"
                value={updatedTags}
                onChange={(e) => setUpdatedTags(e.target.value)}
                style={{ display: "block", width: "100%", marginBottom: "5px" }}
              />
              <button onClick={() => handleSave(note.id)}>Save</button>
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </>
          ) : (
            <>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              {note.tags.length > 0 && (
                <p><strong>Tags:</strong> {note.tags.join(", ")}</p>
              )}
              <small>Date: {note.date}</small>
              <br />
              <button onClick={() => deleteNote(note.id)}>Delete</button>
              <button onClick={() => handleEditClick(note)}>Edit</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}