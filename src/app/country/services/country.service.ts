import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interfaces';
import { catchError, delay, map, Observable, of, tap, throwError } from 'rxjs';
import { CountryMapper } from '../mapping/Country.mapper';
import { Country } from '../interfaces/country.interface';
import { Region } from '../interfaces/region.type';

const API_URL = 'https://restcountries.com/v3.1'

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient)

  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<Region, Country[]>();

  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    console.log(this.queryCacheCapital);


    if (this.queryCacheCapital.has(query)) return of(this.queryCacheCapital.get(query) ?? [])

    console.log(`LLegando al servidor por ${query}`);

    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${query}`)
      .pipe(
        map(CountryMapper.mapRestCountryArrayToCountryArray),
        tap((countries) => this.queryCacheCapital.set(query, countries)),
        delay(1000),
        catchError(error => {
          console.log('Error fetching ', error);
          return throwError(() => new Error(`No se pudo encontrar paises con cuya capital sea ${query}`));
        })
      );
  }

  searchByCountry(query: string) {
    query = query.toLowerCase();

    console.log(this.queryCacheCountry);

    if (this.queryCacheCountry.has(query)) return of(this.queryCacheCountry.get(query));

    console.log(`LLegando al servidor por ${query}`);

    return this.http.get<RESTCountry[]>(`${API_URL}/name/${query}`)
      .pipe(
        map(CountryMapper.mapRestCountryArrayToCountryArray),
        tap((countries) => this.queryCacheCountry.set(query, countries)),
        delay(1000),
        catchError(error => {
          console.log('Error Fetching', error);
          return throwError(() => new Error(`No se pudo encontrar nigun país cuyo nombre sea ${query}`));
        })
      )
  }

  searchByRegion(region: Region) {

    if (this.queryCacheCountry.has(region)) return of(this.queryCacheCountry.get(region));

    console.log(`LLegando al servidor por ${region}`);

    return this.http.get<RESTCountry[]>(`${API_URL}/region/${region}`)
      .pipe(
        map(CountryMapper.mapRestCountryArrayToCountryArray),
        tap((countries) => this.queryCacheCountry.set(region, countries)),
        delay(1000),
        catchError(error => {
          console.log('Error Fetching', error);
          return throwError(() => new Error(`No se pudo encontrar nigun país cuyo nombre sea ${region}`));
        })
      )
  }

  searchByCountryByAlphacode(code: string) {

    return this.http.get<RESTCountry[]>(`${API_URL}/alpha/${code}`)
      .pipe(
        map(CountryMapper.mapRestCountryArrayToCountryArray),
        map((countries) => countries.at(0)),
        delay(1000),
        catchError(error => {
          console.log('Error Fetching', error);
          return throwError(() => new Error(`No se pudo encontrar países con el código: ${code}`));
        })
      )
  }

  listLanguagesWithCountries() {
    // pedimos solo los campos necesarios para no recibir 400 y ahorrar payload
    const fields = 'cca2,languages,name,flags';
    return this.http.get<any[]>(`${API_URL}/all?fields=${fields}`)
      .pipe(
        map(countries => {
          const mapLangToCountries: { [langCode: string]: { code: string, name?: any, flag?: any }[] } = {};

          countries.forEach(country => {
            const langObj = country.languages;
            const countryCode = country.cca2;
            const countryName = country.name?.common;
            const countryFlag = country.flags?.png;

            if (langObj) {
              Object.keys(langObj).forEach(langCode => {
                mapLangToCountries[langCode] ??= [];
                mapLangToCountries[langCode].push({
                  code: countryCode,
                  name: countryName,
                  flag: countryFlag
                });
              });
            }
          });

          return Object.entries(mapLangToCountries).map(([langCode, countries]) => ({
            languageCode: langCode,
            countries
          }));
        }),
        catchError(error => {
          console.error('Error al listar idiomas', error);
          return throwError(() => new Error('No se pudo listar idiomas'));
        })
      );
  }

}
