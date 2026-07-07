"use client";

import { useState } from "react";
import AddNoteForm from "./components/AddNoteForm";
import NotesList from "./components/NotesList";

export default function NotesPage() {
  const [ displayArchived, setDisplayArchived ] = useState(false);

  return (
  <main className="p-6">
    <div>
      <h1 className="text-5xl font-bold mb-6 text-center">The Note App</h1>
      <button className="bg-gray-700 text-white p-2 rounded hover:bg-blue-950 disabled:opacity-50 float-right" onClick={() => {setDisplayArchived((prevState) => !prevState)}}>{displayArchived ? "Show Active Notes" : "Show Archived Notes"}</button>
    </div>
    
    <NotesList archived={displayArchived} />
    <AddNoteForm />  
    
  </main>
)
  
}
