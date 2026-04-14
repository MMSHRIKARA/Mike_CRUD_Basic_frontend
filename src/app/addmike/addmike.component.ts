import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { MikeService } from '../services/mike.service';
import { Mike } from '../models/mike.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addmike',
  imports: [CommonModule, FormsModule],
  templateUrl: './addmike.component.html',
  styleUrl: './addmike.component.css'
})
export class AddmikeComponent {
  mike: Mike = {
    name: '',
    purchaseDate: '',
    qty: 0,
    price: 0
  };

  isLoading = false;
  errorMessage = '';

  constructor(private mikeService: MikeService, private router: Router) {}

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      // Convert input date 'yyyy-MM-dd' -> 'dd-MM-yyyy' (backend @JsonFormat pattern)
      const [year, month, day] = this.mike.purchaseDate.split('-');
      const formattedDate = `${day}-${month}-${year}`;

      const mikeToSend = {
        ...this.mike,
        purchaseDate: formattedDate
      };

      this.mikeService.addMike(mikeToSend).subscribe({
        next: (response) => {
          console.log('Mike added successfully:', response);
          alert('Mike added successfully!');
          form.resetForm({ qty: 1, price: 0 });
          this.isLoading = false;
          this.router.navigate(['/mikes']);
        },
        error: (error) => {
          console.error('Error adding mike:', error);
          this.errorMessage = error?.error?.message || 'Failed to add Mike. Please try again.';
          this.isLoading = false;
        }
      });
    }
  }
}
