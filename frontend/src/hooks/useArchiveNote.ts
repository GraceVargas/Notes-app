"use client"

import { UpdateNoteInput } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const manageArchiveNote = async (note: UpdateNoteInput) => {
    const archived = note.archived ? false : true;
      const res = await fetch(`http://localhost:3001/notes/${note.id}`, {
        method: "PATCH", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ archived }),
      });

      if (!res.ok) throw new Error("Error archiving note");
      return res.json();
    }

export const useArchiveNote = () => {
  const queryClient = useQueryClient();
    return useMutation<UpdateNoteInput, Error, UpdateNoteInput>({
        mutationFn: manageArchiveNote,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
        });
};
