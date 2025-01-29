import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ClientModel } from '../models/client.model';
import { AuthenticationModel } from '../models/authentication.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private moduleBaseUrl = ``;
  private authTokenKey = "auth_token";
  private _$currentUser = new BehaviorSubject<ClientModel | null>(null);
  public get $currentUser() {
    return this._$currentUser;
  }
  setCurrentUser(value: ClientModel) {
    this._$currentUser.next(value);
  }
  constructor(private http: HttpClient, @Inject("BASE_API_URL") baseUrl: string) {
    this.moduleBaseUrl = `${baseUrl}api/admins/`;
  }
  autthenticate(model: AuthenticationModel): Observable<ClientModel> {
    return this.http.post(`${this.moduleBaseUrl}authenticate`, model) as Observable<ClientModel>;
  }
  getCurrentUser(): Observable<ClientModel> {
    return this.http.get(`${this.moduleBaseUrl}profile`) as Observable<ClientModel>;

  }

  saveToken(token: string) {
    localStorage.setItem(this.authTokenKey, token);
  }
  getToken = (): string | null => localStorage.getItem(this.authTokenKey);

  logout() {
    localStorage.removeItem(this.authTokenKey);
    this.$currentUser.next(null);
  }
}
