import { Component, inject, signal } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { HousingLocationInfo } from '../housinglocation';

import { HousingService } from '../housing-service';

@Component({
  imports: [HousingLocation],
  selector: 'app-home',
  styleUrl: './home.css',
  template:`
     <section>
      <form>
        <input type="text" placeholder="Filter by city" #filter />
        <button class="primary" type="button" (click)="filterResults(filter.value)">Search</button>
      </form>
    </section>
    <section class="results">
      @for (housingLocation of filteredLocationList(); track $index) {
        <app-housing-location [housingLocation]="housingLocation" />
      }
    </section>
  `
})
export class Home {
  housingLocationList = signal<HousingLocationInfo[]>([]);
  housingService: HousingService = inject(HousingService);
  filteredLocationList = signal<HousingLocationInfo[]>([]);
  // changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);
  constructor() {
  //  this.housingService
  //   .getAllHousingLocations()
  //   .then((housingLocationList: HousingLocationInfo[]) => {
  //     this.housingLocationList = housingLocationList;
  //     this.filteredLocationList = housingLocationList;
  //     this.changeDetectorRef.markForCheck();
  //   })
    this.housingService.getAllHousingLocations().subscribe({
      next: (data: HousingLocationInfo[]) => {
        this.housingLocationList.set(data);
        this.filteredLocationList.set(data);
      },
    });
    // this.changeDetectorRef.markForCheck();

  }

  filterResults(text: string) {
    if (!text) {
      this.filteredLocationList = this.housingLocationList;
      return;
    }

    // this.filteredLocationList = this.housingLocationList.filter((housingLocation) => 
    //   housingLocation?.city.toLowerCase().includes(text.toLowerCase()),
    // );
    this.filteredLocationList.set(this.housingLocationList().filter(housingLocation =>
      housingLocation?.city.toLowerCase().includes(text.toLowerCase())
    ));
  }
}
