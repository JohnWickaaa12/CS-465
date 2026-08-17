import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
  providedIn: 'root',
})
export class TripData {
  private apiBaseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getTrips(): Observable<any> {
    return this.http.get<any>(`${this.apiBaseUrl}/trips`);
  }

  addTrip(trip: any): Observable<any> {
    return this.http.post<any>(`${this.apiBaseUrl}/trips`, trip);
  }

  getTrip(tripCode: string): Observable<any> {
    return this.http.get<any>(`${this.apiBaseUrl}/trips/${tripCode}`);
  }

  updateTrip(trip: any): Observable<any> {
    return this.http.put<any>(`${this.apiBaseUrl}/trips/${trip.code}`, trip);
  }

  login(user: User, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/login`, {
      email: user.email,
      password: password,
    });
  }

  register(user: User, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/register`, {
      name: user.name,
      email: user.email,
      password: password,
    });
  }
}
