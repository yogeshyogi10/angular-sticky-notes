import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Note } from './note.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NoteService {
  private apiUrl = 'http://192.168.1.4:8000/api/notes/';

  constructor(private http: HttpClient) {}

  createNote(note: Note): Observable<Note> {
    return this.http.post<Note>(this.apiUrl, note);
  }

  getNotes(): Observable<Note[]> {
    return this.http.get<Note[]>(this.apiUrl);
  }

    updateNote(note: Note): Observable<Note> {
    if (!note.id) {
      throw new Error('Note must have an id to be updated');
    }
    return this.http.put<Note>(`${this.apiUrl}${note.id}/`, note);
  }

}
