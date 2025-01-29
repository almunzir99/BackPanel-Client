import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AppConstants } from './shared/constants/app_constants';
import { OverlayContainer } from '@angular/cdk/overlay';
import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { RequestStatus } from './core/enums/request-status.enum';
import { AuthService } from './core/services/auth.service';
import { GeneralService } from './core/services/general.service';
 

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    CommonModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  requestStatus = RequestStatus.Initial;
  theme: 'light' | 'dark' = 'light';
  constructor(private _authService: AuthService,
    private router: Router,
    private _generalService: GeneralService,
    @Inject('DIRECTION') public dir: string,
    private _translateService: TranslateService,
    private overlay: OverlayContainer) {
    // Configure Translations
    _translateService.addLangs(["en", "ar"]);
    _translateService.setDefaultLang("en");
    // Configure themes
    this._generalService.$theme.subscribe(value => {
      if (value == 'light') {
        var element = this.overlay.getContainerElement();
        if (element.classList.contains('dark-mode-theme'))
          element.classList.remove('dark-mode-theme')
        element.classList.add('light-mode-theme');
      }
      else {
        var element = this.overlay.getContainerElement();
        if (element.classList.contains('light-mode-theme'))
          element.classList.remove('light-mode-theme')
        element.classList.add('dark-mode-theme');
      }
      this.theme = value;
    });
    this.getData();
  }
  ngAfterContentInit() {
    this.loadLang();
    this._translateService.onLangChange.subscribe({
      next: (value: any) => {
        this.dir = value.lang == 'ar' ? 'rtl' : 'ltr';
      }
    })
  }
  async getData() {
    try {
      this.requestStatus = RequestStatus.Loading;
      // var result = await firstValueFrom(this._authService.getCurrentUser());
      // this._authService.setCurrentUser(result);
      this.requestStatus = RequestStatus.Success;
    } catch (error) {
      this.requestStatus = RequestStatus.Failed;
      this.router.navigate(['/', 'authentication']);
    }
  }
  loadLang() {
    var lang = localStorage.getItem(AppConstants.LanguageLocalStorageKey);
    this._translateService.use(lang ?? "en");
  }
  title = 'Wafi-online.Client';
}
