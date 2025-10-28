import { Component } from '@angular/core';
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { LanguageSelectComponent } from "../../components/language-select/language-select.component";

@Component({
  selector: 'app-by-language-page',
  imports: [CountryListComponent, LanguageSelectComponent],
  templateUrl: './by-language-page.component.html'
})
export class ByLanguagePageComponent {

}
