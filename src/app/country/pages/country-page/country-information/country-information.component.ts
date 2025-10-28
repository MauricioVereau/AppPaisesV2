import { Component, computed, input, OnInit } from '@angular/core';
import { Country } from '../../../interfaces/country.interface';
import { DatePipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'country-information',
  imports: [DecimalPipe],
  templateUrl: './country-information.component.html',
  providers: [DatePipe]
})
export class CountryInformationComponent {

  currentYear = computed(() => {
    return new Date().getFullYear()
  })

  country = input.required<Country>();

  intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      // Esto forza Angular a recalcular el template y por ende getHours/getMinutes/getSeconds
    }, 1000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  getTime(tz: string) {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const offset = parseInt(tz.replace('UTC', '').replace(':00', '')) * 60;
    return new Date(utc + offset * 60000);
  }

  getHours(tz: string) {
    return this.getTime(tz).getHours();
  }

  getMinutes(tz: string) {
    return this.getTime(tz).getMinutes();
  }

  getSeconds(tz: string) {
    return this.getTime(tz).getSeconds();
  }

}
