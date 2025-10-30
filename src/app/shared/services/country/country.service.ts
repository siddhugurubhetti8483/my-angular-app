import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private apiCountriesUrl = this.serverUrl + this.api + '/countries';
  private getCountriesUrl = this.apiCountriesUrl + '/GetCountries';
  private getCountriesByNameUrl = this.apiCountriesUrl + '/GetCountryByName?name=';
  private apiAddCountriesUrl = this.apiCountriesUrl + '/AddCountry';
  private apiEditCountriesUrl = this.apiCountriesUrl + '/UpdateCountry?Id=';
  private apiGetCountriesById = this.apiCountriesUrl + this.api + '/GetCountryById?Id=';
  private apiGetCountriesByName = this.apiCountriesUrl + '/GetCountryByName';
  private apiDeleteCountryByIdUrl = this.apiCountriesUrl + '/deleteByCountryIds'

  constructor(private http: HttpClient) { }

  public getCountryDetails() {
    return this.http.get(this.getCountriesUrl);

  }

  getCountries(): any {
    return this.http.get(this.getCountriesUrl);
  }

  addCountries(data: any) {
    return this.http.post(this.apiAddCountriesUrl, data);
  }

  updateCountryById(id: number, countries: any) {
    return this.http.put(this.apiEditCountriesUrl + id, countries);
  }

  GetCountryByName(name: string) {
    return this.http.get(this.apiGetCountriesByName + `?name=${name}`);
  }
  getCountryById(id: number) {
    return this.http.get(this.apiGetCountriesById + "?Id=" + id);
  }

  deleteCountries(data: any) {
    var options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: data
    };
    return this.http.delete(this.apiDeleteCountryByIdUrl, options);
  }
}