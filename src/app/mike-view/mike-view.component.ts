import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MikeService } from '../services/mike.service';
import { Mike } from '../models/mike.model';

@Component({
  selector: 'app-mike-view',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './mike-view.component.html',
  styleUrl: './mike-view.component.css'
})
export class MikeViewComponent implements OnInit {
  mikeId: number | null = null;
  mike: Mike | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(
    private mikeService: MikeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // Check if ID is passed via route params
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.mikeId = +params['id'];
        this.loadMike();
      }
    });
  }

  loadMike() {
    if (!this.mikeId) return;

    this.isLoading = true;
    this.errorMessage = '';

    this.mikeService.getMikeById(this.mikeId).subscribe({
      next: (data) => {
        this.mike = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading mike:', error);
        this.errorMessage = error?.error?.message || 'Failed to load mike. Please try again.';
        this.isLoading = false;
      }
    });
  }

  onIdSubmit() {
    if (this.mikeId) {
      this.loadMike();
    }
  }

  editMike() {
    if (this.mikeId) {
      this.router.navigate(['/editMike', this.mikeId]);
    }
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
