import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from './note.entity';

@Injectable()
export class NotesService {
  constructor(@InjectRepository(Note) private notesRepo: Repository<Note>) {}

  findAll(archived = false) {
    return this.notesRepo.find({ where: { archived } });
  }

  create(note: Partial<Note>) {
    const newNote = this.notesRepo.create(note);
    return this.notesRepo.save(newNote);
  }

  async update(id: number, updates: Partial<Note>) {
    await this.notesRepo.update(id, updates);
    return this.notesRepo.findOneBy({ id });
  }

  delete(id: number) {
    return this.notesRepo.delete(id);
  }
}
