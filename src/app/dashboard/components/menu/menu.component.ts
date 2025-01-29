import { Component, Inject, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { GeneralService } from '../../../core/services/general.service';
import { MenuGroup } from './menu.group';
import { MenuList } from './menu.list';
import { CompanyInfo } from '../../../core/models/company-info.model';

@Component({
  selector: 'dahboard-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  standalone: false

})
export class MenuComponent implements OnInit {
  company: CompanyInfo | null = null;
  menuList = JSON.parse(JSON.stringify(MenuList)) as MenuGroup[];
  theme: 'light' | 'dark' = 'light';
  dir: 'rtl' | 'ltr' = 'ltr';
  constructor(
    _generalService: GeneralService,
    @Inject("BASE_API_URL") public baseUrl: string,
    _translateService: TranslateService) {
    this.dir = _translateService.currentLang == 'ar' ? 'rtl' : 'ltr';
    _translateService.onLangChange.subscribe({
      next: (value: any) => {
        this.dir = value.lang == 'ar' ? 'rtl' : 'ltr';
      }
    })
    _generalService.$theme.subscribe((value: any) => this.theme = value);
  }
  displayOnlyPermittedItems() {
    this.menuList = JSON.parse(JSON.stringify(MenuList)) as MenuGroup[];
    this.menuList.forEach(group => {
      group.children = group.children?.filter(c => {
        return this.checkIfMenuItemPermittedToDisplay(c.permissionName!);
      });
    });
    console.log(this.menuList)
  }
  checkIfMenuItemPermittedToDisplay(permissionName: string): boolean {

    return true;
  }
  ngOnInit(): void {
  }

}
