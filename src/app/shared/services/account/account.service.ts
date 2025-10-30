import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private apiAccountsUrl = this.serverUrl + this.api + '/accounts';
  private apiCountriesUrl = this.serverUrl + this.api+ '/countries';
  private addCreateAccountUrl = this.apiAccountsUrl + '/CreateAccount';
  private editAccountUrl = this.apiAccountsUrl + '/UpdateAccount';
  private countAccountUrl = this.apiAccountsUrl + '/AccountCounts';
  private getAccountsUrl = this.apiAccountsUrl + '/GetAccounts';
  private getCountriesUrl = this.apiCountriesUrl + '/GetCountries';
  private deleteAccountUrl=this.apiAccountsUrl+'/DeleteAccountsByIds'
  constructor(private http: HttpClient) {}
  addAccount(data: any) {
    return this.http.post(this.addCreateAccountUrl, data);
  }
  editAccount(id: number, account: any) {
    return this.http.put(`${this.editAccountUrl + `/${id}`}`, account);
  }
  getAccountById(id: any) {
    return this.http.get(`${this.apiAccountsUrl + `/${id}`}`);
  }
  getAccounts() {
    return this.http.get(this.getAccountsUrl);
  }
  getAccountCounts() {
    return this.http.get<any>(this.countAccountUrl);
  }
  getAccountDetails(): any {
    return this.http.get(this.getAccountsUrl);
  }
  getCountries(): any {
    return this.http.get(this.getCountriesUrl);
  }
  deleteAccount(data:any) {
    var options = {
       headers: new HttpHeaders({
         'Content-Type': 'application/json',
       }), 
       body:data  
     };
   return this.http.delete(this.deleteAccountUrl, options);
   }
}
