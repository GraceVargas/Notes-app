import { Note } from '@/types';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const addNote = async (note: Partial<Note>) => {
  const res = await fetch('http://localhost:3001/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note),
  });
  if (!res.ok) throw new Error('Error on saving note');
  return res.json();
};

export const useAddNote = () => {
  const queryClient = useQueryClient();
   return useMutation({
    mutationFn: addNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
};
