import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { NotesService } from './notes.service';
import { Note } from './note.entity';

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  getNotes(@Query('archived') archived?: string) {
    return this.notesService.findAll(archived === 'true');
  }

  @Post()
  create(@Body() noteData: { title: string; content: string }) {
    return this.notesService.create(noteData);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() updates: Partial<Note>) {
    return this.notesService.update(id, updates);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.notesService.delete(id);
  }
}
