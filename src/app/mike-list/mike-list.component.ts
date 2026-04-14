import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MikeService } from '../services/mike.service';
import { Mike } from '../models/mike.model';

@Component({
  selector: 'app-mike-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './mike-list.component.html',
  styleUrl: './mike-list.component.css'
})
export class MikeListComponent implements OnInit {
  mikes: Mike[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(private mikeService: MikeService) {}

  ngOnInit() {
    this.loadMikes();
  }

  loadMikes() {
    this.isLoading = true;
    this.errorMessage = '';

    this.mikeService.getMikes().subscribe({
      next: (data) => {
        this.mikes = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading mikes:', error);
        this.errorMessage = error?.error?.message || 'Failed to load mikes. Please try again.';
        this.isLoading = false;
      }
    });
  }

  deleteMike(id: number) {
    if (confirm('Are you sure you want to delete this mike?')) {
      this.mikeService.deleteMike(id).subscribe({
        next: () => {
          this.mikes = this.mikes.filter(m => m.id !== id);
        //   this.errorMessage = '';
          alert('Mike deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting mike:', error);
          this.errorMessage = error?.error?.message || 'Failed to delete mike. Please try again.';
        }
      });
    }
  }
}
