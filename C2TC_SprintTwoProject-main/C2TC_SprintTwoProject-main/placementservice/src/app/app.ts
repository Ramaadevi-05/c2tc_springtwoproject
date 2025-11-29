import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  placements: any[] = [];

  placementForm = {
    studentName: '',
    registerNumber: '',
    department: '',
    cgpa: null,
    companyName: '',
    jobRole: '',
    placementStatus: 'Pending'
  };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadPlacements();
  }

  loadPlacements() {
    this.http.get<any[]>('http://localhost:8080/api/placements')
      .subscribe({
        next: (data) => this.placements = data,
        error: (err) => console.log("GET ERROR:", err)
      });
  }

  addPlacement() {
    this.http.post('http://localhost:8080/api/placements', this.placementForm)
      .subscribe({
        next: () => {
          this.loadPlacements();
          this.resetForm();
        },
        error: (err) => console.log("POST ERROR:", err)
      });
  }

  deletePlacement(id: number) {
    if (!id) return;

    this.http.delete(`http://localhost:8080/api/placements/${id}`)
      .subscribe({
        next: () => this.loadPlacements(),
        error: (err) => console.log("DELETE ERROR:", err)
      });
  }

  resetForm() {
    this.placementForm = {
      studentName: '',
      registerNumber: '',
      department: '',
      cgpa: null,
      companyName: '',
      jobRole: '',
      placementStatus: 'Pending'
    };
  }
}
