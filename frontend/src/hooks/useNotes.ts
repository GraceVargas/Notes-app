import { Note } from '@/types';
import { useQuery } from '@tanstack/react-query';

const fetchNotes = async (archived: boolean): Promise<Note[]> => {
  const res = await fetch(`http://localhost:3001/notes?archived=${archived}`);
  if (!res.ok) throw new Error('Error fetching notes');
  return res.json();
};

export const useNotes = (archived = false) => {
  return useQuery({
    queryKey: ['notes', archived],  
    queryFn: () => fetchNotes(archived),
  });
};
