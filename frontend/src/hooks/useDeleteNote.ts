"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

const deleteNote = async (id: number) => {
      const res = await fetch(`http://localhost:3001/notes/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Error deleting note");
    }

export const useDeleteNote = () => {
  const queryClient = useQueryClient();
 return useMutation({
      mutationFn: deleteNote,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['notes'] });
      },
    });
};
