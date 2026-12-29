import { Component, inject, signal, computed } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { HousingLocationInfo } from '../housinglocation';

import { HousingService } from '../housing-service';

@Component({
  imports: [HousingLocation],
  selector: 'app-home',
  styleUrl: './home.css',
  template: `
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
  `,
})
export class Home {
  private housingService: HousingService = inject(HousingService);
  housingLocationList = signal<HousingLocationInfo[]>([]);

  searchText = signal('');
  filteredLocationList = computed(() => {
    const keyword = this.searchText().trim().toLowerCase();

    return this.housingLocationList().filter((location) =>
      location.city.toLowerCase().includes(keyword),
    );
  });

  constructor() {
    this.housingService.getAllHousingLocations().subscribe({
      next: (data: HousingLocationInfo[]) => {
        this.housingLocationList.set(data);
      },
      error: (error) => {
        console.log(`Failed to load housing locations:`, error);
      },
    });
  }

  filterResults(text: string): void {
    this.searchText.set(text);
  }
}
