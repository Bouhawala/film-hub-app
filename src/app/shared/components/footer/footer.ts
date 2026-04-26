import { HttpClient } from "@angular/common/http";
import { Component, inject, signal } from "@angular/core";
import { environment } from "../../../../environments/environment.development";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: 'app-footer',
  imports: [TranslateModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {

  private readonly http = inject(HttpClient);
  protected readonly version = signal('');

  constructor() {
    this.http.get<any>(`${environment.apiUrl}/actuator/info`)
      .subscribe(info => {
        console.log('info:', info);
        this.version.set(info.app?.version ?? '');
    });
  }
}