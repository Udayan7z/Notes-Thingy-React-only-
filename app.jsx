import React, { useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import SearchBar from "./components/Searchbar";
import TagFilter from "./components/TagFilter"

export default function App() {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTag, setFilterTag] = useState("");

  const addNote = (title, content, tags) => {
    const newNote = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      tags: tags.map(tag => tag.trim()).filter(tag => tag !== ""),
      date: new Date().toLocaleString(),
    };
    setNotes([newNote, ...notes]);
  };


  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  // Edit note
  const editNote = (id, updatedTitle, updatedContent, updatedTags) => {
    setNotes(notes.map(note =>
      note.id === id
        ? {
            ...note,
            title: updatedTitle.trim(),
            content: updatedContent.trim(),
            tags: updatedTags.map(tag => tag.trim()).filter(tag => tag !== ""),
          }
        : note
    ));
  };

  // Filter + search logic
  const filteredNotes = notes.filter(note => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTag = filterTag
      ? note.tags.includes(filterTag)
      : true;

    return matchesSearch && matchesTag;
  });

  const allTags = [...new Set(notes.flatMap(note => note.tags))];

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Notes App</h1>

      <NoteForm addNote={addNote} />

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <TagFilter tags={allTags} filterTag={filterTag} setFilterTag={setFilterTag} />

      <NoteList notes={filteredNotes} editNote={editNote} deleteNote={deleteNote} />
    </div>
  );
}