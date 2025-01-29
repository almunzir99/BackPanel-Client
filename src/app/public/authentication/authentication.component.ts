import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { RequestStatus } from '../../core/enums/request-status.enum';
import { GeneralService } from '../../core/services/general.service';
import { AuthService } from '../../core/services/auth.service';
import { AuthenticationModel } from '../../core/models/authentication.model';

@Component({
  selector: 'app-authentication',
  templateUrl: './authentication.component.html',
  styleUrls: ['./authentication.component.scss'],
  standalone:false,
})
export class AuthenticationComponent implements OnInit {
  requestStatus = RequestStatus.Initial;
  theme:'light' | 'dark' = 'light';
  constructor(private _authService: AuthService,
    private router:Router, _generalService:GeneralService) {
    _generalService.$theme.subscribe(value => this.theme = value);
   }
  formSubmitted(body:AuthenticationModel){
    this.authenticate(body);

  }
  async authenticate(model:AuthenticationModel) {
    try {
      // this.requestStatus = RequestStatus.Loading;
      // var result = await firstValueFrom(this._authService.autthenticate(model));
      // this._authService.setCurrentUser(result);
      // this._authService.saveToken(result.token!);
      // this.requestStatus = RequestStatus.Success;
      this.router.navigate(['/','dashboard']);
    } 
     
    catch (error) {
      this.requestStatus = RequestStatus.Failed;
       
    }
  }
  ngOnInit(): void {
    if(this._authService.$currentUser.value)
    this.router.navigate(['dashboard']); 
  }

}
