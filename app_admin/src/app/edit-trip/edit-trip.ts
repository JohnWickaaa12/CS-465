import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css',
})
export class EditTrip implements OnInit {
  trip: any = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: '',
  };

  constructor(
    private tripData: TripData,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const tripCode = localStorage.getItem('tripCode');

    if (!tripCode) {
      this.router.navigate(['/']);
      return;
    }

    this.tripData.getTrip(tripCode).subscribe({
      next: (value: any) => {
        if (value && value.length > 0) {
          this.trip = value[0];

          if (this.trip.start) {
            this.trip.start = new Date(this.trip.start).toISOString().split('T')[0];
          }
        }
      },

      error: (error: any) => {
        console.log('Error retrieving trip:', error);
      },
    });
  }

  updateTrip(): void {
    this.tripData.updateTrip(this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },

      error: (error: any) => {
        console.log('Error updating trip:', error);
      },
    });
  }
}
