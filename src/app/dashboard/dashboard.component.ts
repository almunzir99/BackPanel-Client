import { Component, Inject, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AppConstants } from '../shared/constants/app_constants';
import { GeneralService } from '../core/services/general.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: false

})
export class DashboardComponent implements OnInit {

  toggle = true;
  theme: 'light' | 'dark' = 'light';
  constructor(_generalService: GeneralService,private _translateService:TranslateService ,@Inject('DIRECTION') public dir: string) {
    _generalService.$theme.subscribe(value => this.theme = value);
    var lang = localStorage.getItem(AppConstants.LanguageLocalStorageKey);
    this.dir = lang == "ar" ? "rtl" : "ltr";
    
  }
  onLanguageChange(lang: string) {
    this.dir = lang == "ar" ? "rtl" : "ltr";
    this._translateService.use(lang)
    localStorage.setItem(AppConstants.LanguageLocalStorageKey,lang);
  }
  ngOnInit(): void {
  }

}
