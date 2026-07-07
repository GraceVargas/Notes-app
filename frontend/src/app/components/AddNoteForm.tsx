"use client";

import { useAddNote } from "@/hooks/useAddNote";
import { useState } from "react";

function AddNoteForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const mutation = useAddNote();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ title, content });
    setTitle("");
    setContent("");
  };

  return (
    <div className="max-w-md mx-auto mt-7 bg-gray-800 shadow-md rounded-lg p-6">
      <h3 className="text-xl font-semibold mb-4 text-gray-200">Add Note</h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setTitle(e.target.value)
          }
          required
          className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            setContent(e.target.value)
          }
          required
          rows={5}
          className="border border-gray-300 p-3 rounded-lg resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />

        <button
          type="submit"
          disabled={mutation.isPending}
          className="bg-blue-500 text-white font-medium py-2 px-4 rounded-lg shadow hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 disabled:opacity-50 transition-all duration-200"
        >
          {mutation.isPending ? "Saving..." : "Save Note"}
        </button>
      </form>
      {mutation.isError && (
        <p className="text-red-500 text-sm bg-red-100 p-2 rounded">
          {(mutation.error as Error).message}
        </p>
      )}
    </div>
  );
}

export default AddNoteForm;
