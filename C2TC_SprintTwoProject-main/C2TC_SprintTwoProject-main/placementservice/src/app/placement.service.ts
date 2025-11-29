import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Placement {
  id?: number;
  studentName: string;
  registerNumber: string;
  department: string;
  cgpa: number;
  companyName: string;
  jobRole: string;
  placementStatus: string;
}

@Injectable({
  providedIn: 'root'
})
export class PlacementService {

  private apiUrl = 'http://localhost:8080/api/placements';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Placement[]> {
    return this.http.get<Placement[]>(this.apiUrl);
  }

  getById(id: number): Observable<Placement> {
    return this.http.get<Placement>(`${this.apiUrl}/${id}`);
  }

  create(placement: Placement): Observable<Placement> {
    return this.http.post<Placement>(this.apiUrl, placement);
  }

  update(id: number, placement: Placement): Observable<Placement> {
    return this.http.put<Placement>(`${this.apiUrl}/${id}`, placement);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
