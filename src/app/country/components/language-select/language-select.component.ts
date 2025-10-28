import { Component, inject, signal } from '@angular/core';
import { CountryService } from '../../services/country.service';

@Component({
  selector: 'language-select',
  imports: [],
  templateUrl: './language-select.component.html'
})
export class LanguageSelectComponent {

  countryServices = inject(CountryService);

  languagesList = signal<{
    languageCode: string;
    countries: { code: string; name?: string; flag?: string }[]
  }[]>([]);


  ngOnInit(): void {
    this.countryServices.listLanguagesWithCountries().subscribe({
      next: (langs) => {this.languagesList.set(langs), console.log(langs)},
      error: (err) => console.error(err)
    });
  }

}
