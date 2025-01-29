import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { firstValueFrom } from 'rxjs';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { GeneralService } from '../../../core/services/general.service';
import { RequestStatus } from '../../../core/enums/request-status.enum';
dayjs.extend(relativeTime)
@Component({
  selector: 'dashboard-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone:false
})
export class HeaderComponent implements OnInit {
  @Output("toggleClick") toggleClickEventEmitter = new EventEmitter<boolean>();
  @Output("languageChange") languageChange = new EventEmitter<string>();
  @Input("toggle") toggle = false;
  opened = false;
  isFullScreen = false;
  unread = 0;
  notifications: any[] = [];
  readRequest = RequestStatus.Initial;
  theme: 'light' | 'dark' = 'light';
  currentLang = "en";
  constructor(private router: Router,
    private _generalService: GeneralService,
    private _translateService: TranslateService
  ) {
    _generalService.$theme.subscribe(value => this.theme = value);
    this.currentLang = _translateService.currentLang;
  }

  ngOnInit(): void {
  }
  toggleTheme() {
    if (this.theme == 'dark')
      this._generalService.$theme.next('light');
    else
      this._generalService.$theme.next('dark')

  }
  onToggle() {
    this.toggle = !this.toggle;
    this.toggleClickEventEmitter.emit(this.toggle);
  }
  logout() {
    this.router.navigate(['authentication']);
  }
  onReadNotificationClick() {
    this.readNotification();
  }
  openFullScreen() {
    var body = document.getElementById("main-body");
    if (body) {
      if (!this.isFullScreen) {
        body.requestFullscreen();
        this.isFullScreen = true;
      }
      else {
        document.exitFullscreen();
        this.isFullScreen = false;
      }
    }
  }
  async readNotification() {
    try {
      this.readRequest = RequestStatus.Loading;
      this.readRequest = RequestStatus.Success;


    } catch (error) {
      this.readRequest = RequestStatus.Failed;
    }
  }
  formatDate(date: string): string {
    return dayjs(date).fromNow()
  }

}
