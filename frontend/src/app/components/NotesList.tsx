"use client";

import { useNotes } from "@/hooks/useNotes";
import EditNoteModal from "./EditNoteModal";
import { Note } from "@/types";
import { useState } from "react";
import { useDeleteNote } from "@/hooks/useDeleteNote";
import { useArchiveNote } from "@/hooks/useArchiveNote";

export default function NotesList({ archived = false }: { archived: boolean }) {
  const { data: notes, isLoading, isError } = useNotes(archived);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const deleteNoteMutation = useDeleteNote();
  const archiveNoteMutation = useArchiveNote();

  if (isLoading) return <p>Loading...</p>;
  if (isError || !notes) return <p>Error loading notes</p>;

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">
        {archived ? "Archived Notes" : "My Notes"}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {notes.map((note) => (
          <div
            key={note.id}
            className="bg-gray-800 border border-gray-200 rounded-xl shadow-md p-5 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300"
          >
            <div className="mb-4">
              <h2 className="text-xl font-semibold mb-2 text-gray-200">
                {note.title}
              </h2>
              <p className="text-gray-300">{note.content}</p>
            </div>

            <div className="flex justify-end mt-4">
              {!archived && (
                <>
                  <button
                    className="px-3 py-1 rounded-md flex items-center gap-2 hover:bg-gray-500"
                    onClick={() => {
                      setEditingNote(note);
                      setIsModalOpen(true);
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                      />
                    </svg>
                  </button>
                  <button
                    className="px-3 py-1 rounded-md hover:bg-gray-500 transition-colors"
                    onClick={() => deleteNoteMutation.mutate(note.id)}
                    title="delete note"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="size-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                      />
                    </svg>
                  </button>
                </>
              )}

              <button
                className="px-3 py-1 rounded-md font-medium transition-colors hover:bg-gray-500"
                title={`${note.archived ? "unarchive" : "archived"} note`}
                onClick={() => archiveNoteMutation.mutate(note)}
              >
                {note.archived ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m6 4.125 2.25 2.25m0 0 2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <EditNoteModal
        note={editingNote}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
