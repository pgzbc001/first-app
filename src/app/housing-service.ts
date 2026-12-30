import { Service, inject } from '@angular/core';
import { HousingLocationInfo } from './housinglocation';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../environments/environment';

@Service()
export class HousingService {
  private http = inject(HttpClient);

  private basicUrl = `${environment.apiBaseUrl}:${environment.backendPort}`;

  // url = 'http://localhost:3000/locations';

  getAllHousingLocations(): Observable<HousingLocationInfo[]> {
    const result = this.http.get<HousingLocationInfo[]>(`${this.basicUrl}/locations`);
    return result;
  }

  getHousingLocationById(id: number): Observable<HousingLocationInfo> {
    const result = this.http.get<HousingLocationInfo>(`${this.basicUrl}/locations/${id}`);
    return result;
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(
      `Homes application received: firstName: ${firstName}, lastName: ${lastName}, email: ${email}.`,
    );
  }
}
