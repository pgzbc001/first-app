import { Service, inject } from '@angular/core';
import { HousingLocationInfo } from './housinglocation';
import { Userinfo } from './userinfo';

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

  submitApplication(firstName: string, lastName: string, mail: string) {
    const body: Userinfo = {
      firstName,
      lastName,
      mail,
    };
    const result = this.http.post(`${this.basicUrl}/locations`, body);
    return result;
  }
}
