"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdateNoteInput } from "@/types";

const updateNote = async (note: UpdateNoteInput) => {
      const res = await fetch(`http://localhost:3001/notes/${note.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(note),
      });
      if (!res.ok) throw new Error("Error updating note");
      return res.json();
    }

export const useUpdateNote = () => {
  const queryClient = useQueryClient();
  return useMutation<UpdateNoteInput, Error, UpdateNoteInput>({
      mutationFn: updateNote,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['notes'] });
      },
    });
};
