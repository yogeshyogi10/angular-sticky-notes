import { Component, OnInit } from '@angular/core';
import { Note } from './note.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NoteService } from './note.service';

@Component({
  selector: 'app-notes',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './notes.html',
  styleUrl: './notes.css'
})
export class Notes implements OnInit {
 notes: Note[] = [];
  newNote: Note = {
    title: '',
    content: '',
    x: 100,
    y: 100,
    color: 'lightyellow'
  };

  constructor(private noteService: NoteService) {}

  ngOnInit(): void {
    this.noteService.getNotes().subscribe((data) => (this.notes = data));
  }

  addNote() {
    this.noteService.createNote(this.newNote).subscribe({
      next :(savedNote) => {
      this.notes.push(savedNote);
      alert('Note saved!');
      this.newNote = {
        title: '',
        content: '',
        x: 100,
        y: 100,
        color: 'lightyellow'
      };
    },
     error: (err) => {
      console.error('Error saving note:', err);
      alert('Note not saved! Please try again.');
    }
  });
}

}
