import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Mike } from '../models/mike.model';

@Injectable({
  providedIn: 'root'
})
export class MikeService {
  private apiUrl = 'http://localhost:9292/mike'; // Replace with your backend URL

  constructor(private http: HttpClient) {}

  // Get all mikes
  getMikes(): Observable<Mike[]> {
    return this.http.get<Mike[]>(`${this.apiUrl}/viewMikes`);
  }

  // Get a single mike by ID
  getMikeById(id: number): Observable<Mike> {
    return this.http.get<Mike>(`${this.apiUrl}/viewMikeById/${id}`);
  }

  // Create a new mike
  addMike(mike: Mike): Observable<Mike> {
    return this.http.post<Mike>(`${this.apiUrl}/addMike`, mike);
  }

  // Update an existing mike
  updateMike(id: number, mike: Mike): Observable<Mike> {
    return this.http.put<Mike>(`${this.apiUrl}/updateMikeById/${id}`, mike);
  }

  // Delete a mike
  deleteMike(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/removeMikeById/${id}`, { responseType: 'text' });
  }
}
