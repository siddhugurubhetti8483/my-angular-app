import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from 'src/environments/environment';
import { CountryService } from './country.service';
describe('CountryService', () => {
  let countryService: CountryService;
  let httpController: HttpTestingController;
  let postExpectedData: any;
  let serverUrl = environment.baseURL;
  let api = 'api';
  let apiCountriesUrl = serverUrl + api + '/countries';
  let getCountriesUrl = apiCountriesUrl + '/GetCountries';
  let apiAddCountriesUrl = apiCountriesUrl + '/AddCountry';
  let apiEditCountriesUrl = apiCountriesUrl + '/UpdateCountry?Id=';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CountryService],
    });
    countryService = TestBed.inject(CountryService);
    httpController = TestBed.inject(HttpTestingController);
    postExpectedData = [
      {
        CountryId: '1',
        CountryName: "America",
        Region: "Veropl"
      }
      ,

      {
        CountryId: '1',
        CountryName: "America",
        Region: "Pimklo"
      }
    ]
  });

  it('should be created', () => {
    expect(countryService).toBeTruthy();
  });

  it('#getData should use GET Countries sets to retrieve data', () => {
    countryService.getCountries().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getCountriesUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('should throw error', () => {
    let error: any;
    countryService.getCountries().subscribe({
      next: () => { },
      error: (err: any) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getCountriesUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it("should call POST API to create a new object", () => {
    countryService.addCountries(postExpectedData).subscribe();
    let req = httpController.expectOne({ method: "POST", url: apiAddCountriesUrl });
    expect(req.request.body).toEqual(postExpectedData);
  });

  it('should pass the correct POST url', () => {
    countryService.addCountries(postExpectedData).subscribe();
    const testRequest = httpController.expectOne({
      method: 'POST',
      url: apiAddCountriesUrl,
    });
    expect(testRequest.request.method).toEqual('POST');
  });

  it('post method should throw error', () => {
    let error: any;
    countryService.addCountries(postExpectedData).subscribe({
      next: () => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'POST',
      url: apiAddCountriesUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('should call updateCountry and return the updated countries from the API', () => {
    const updateCountryById = [{
      CountryId: '2',
      CountryName: "America",
      Region: "Veloinka"
    }];
    countryService.updateCountryById(2, updateCountryById).subscribe((data: any) => {
      expect(data).toEqual(updateCountryById);
    });
    const req = httpController.expectOne({
      method: 'PUT',
      url: apiEditCountriesUrl + '2',
    });
    req.flush(updateCountryById);
  });
});
