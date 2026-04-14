import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MikeService } from '../services/mike.service';
import { Mike } from '../models/mike.model';

@Component({
  selector: 'app-mike-edit',
  imports: [CommonModule, FormsModule],
  templateUrl: './mike-edit.component.html',
  styleUrl: './mike-edit.component.css'
})
export class MikeEditComponent implements OnInit {
  mike: Mike = {
    id: 0,
    name: '',
    purchaseDate: '',
    qty: 0,
    price: 0
  };

  isLoading = false;
  isSaving = false;
  errorMessage = '';
  mikeId: number = 0;

  constructor(
    private mikeService: MikeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.mikeId = params['id'];
      this.loadMike();
    });
  }

  loadMike() {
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

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.isSaving = true;
      this.errorMessage = '';

      // Convert input date 'yyyy-MM-dd' -> 'dd-MM-yyyy' (backend @JsonFormat pattern)
      const [year, month, day] = this.mike.purchaseDate.split('-');
      const formattedDate = `${day}-${month}-${year}`;

      const mikeToSend = {
        ...this.mike,
        purchaseDate: formattedDate
      };

      this.mikeService.updateMike(this.mikeId, mikeToSend).subscribe({
        next: (response) => {
          console.log('Mike updated successfully:', response);
          alert('Mike updated successfully!');
          this.router.navigate(['/mikes']);
          this.isSaving = false;
        },
        error: (error) => {
          console.error('Error updating mike:', error);
          this.errorMessage =
            error?.error?.message ||
            error?.message ||
            'Failed to update Mike. Please try again.';
          this.isSaving = false;
        }
      });
    }
  }

  goBack() {
    this.router.navigate(['/mikes']);
  }
}
