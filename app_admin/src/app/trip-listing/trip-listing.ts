import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { TripData } from '../services/trip-data';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <div class="mb-4">
        <button type="button" class="btn btn-primary" *ngIf="isLoggedIn()" (click)="addTrip()">
          Add Trip
        </button>
      </div>

      <div class="row">
        @for (trip of trips(); track trip.code) {
          <div class="col-md-4 mb-4">
            <div class="card h-100">
              <div class="card-header">
                <strong>{{ trip.name }}</strong>
              </div>

              <img [src]="'assets/images/' + trip.image" class="card-img-top" [alt]="trip.name" />

              <div class="card-body">
                <p class="card-text">
                  {{ trip.description }}
                </p>

                <button
                  type="button"
                  class="btn btn-danger"
                  *ngIf="isLoggedIn()"
                  (click)="editTrip(trip)"
                >
                  EDIT TRIP
                </button>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './trip-listing.css',
})
export class TripListing implements OnInit {
  trips = signal<any[]>([]);

  constructor(
    private tripData: TripData,
    private router: Router,
    private authenticationService: AuthenticationService,
  ) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripData.getTrips().subscribe({
      next: (data: any) => {
        console.log('API DATA:', data);

        this.trips.set(data);

        console.log('Trips loaded:', this.trips().length);
      },

      error: (error: any) => {
        console.error('Error retrieving trips:', error);
      },
    });
  }

  isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  addTrip(): void {
    this.router.navigate(['/add-trip']);
  }

  editTrip(trip: any): void {
    console.log('Editing trip:', trip.code);

    localStorage.setItem('tripCode', trip.code);

    this.router.navigate(['/edit-trip']);
  }
}
