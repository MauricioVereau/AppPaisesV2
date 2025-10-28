import { Country } from "../interfaces/country.interface";
import { RESTCountry } from "../interfaces/rest-countries.interfaces";

export class CountryMapper{

  //RESTCountry => Country
  static mapRestCountryToCountry(restCountry: RESTCountry): Country{
    return {
      capital:restCountry.capital?.join(','),
      cca2: restCountry.cca2,
      cca3: restCountry.cca3,
      flag: restCountry.flag,
      flagSvg: restCountry.flags.svg,
      //name: restCountry.name.common,
      name: restCountry.translations['spa'].common ?? 'No Spanish Name',
      nameOf: restCountry.name.official,
      population: restCountry.population,
      region: restCountry.region,
      subRegion: restCountry.subregion,
      area: restCountry.area,
      timezones: restCountry.timezones
    };
  }

  //RESTCountry[] => Country[]
  static mapRestCountryArrayToCountryArray( restCountries: RESTCountry[] ) : Country[]{
    return restCountries.map( CountryMapper.mapRestCountryToCountry )
  }

}
