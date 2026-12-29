import { Service, inject } from '@angular/core';
import { HousingLocationInfo } from './housinglocation';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class HousingService {
  private http = inject(HttpClient);

  url = 'http://localhost:3000/locations';

  getAllHousingLocations(): Observable<HousingLocationInfo[]> {
    const result = this.http.get<HousingLocationInfo[]>(this.url);
    return result;
  }

  getHousingLocationById(id: number): Observable<HousingLocationInfo> {
    const result = this.http.get<HousingLocationInfo>(`${this.url}/${id}`);
    return result;
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(
      `Homes application received: firstName: ${firstName}, lastName: ${lastName}, email: ${email}.`,
    );
  }
}
