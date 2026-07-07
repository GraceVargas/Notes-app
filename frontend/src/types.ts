export type Note = {
  id: number;
  title: string;
  content: string;
  archived: boolean;
  categories: Category[]
};

export interface Category {
  id: string;
  name: string;
}

export type UpdateNoteInput = {
  id: number;
  title: string;
  content: string;
  archived: boolean;
}
