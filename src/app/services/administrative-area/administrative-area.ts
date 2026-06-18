import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { AdministrativeArea } from '../../models/administrative-area';




@Injectable({
  providedIn: 'root'
})
export class AdministrativeAreaService {

  private apiUrl =
    'http://localhost:8080/admin/administrativearea';

  constructor(
    private http: HttpClient
  ) {}

  saveAdministrativeArea(
    area: AdministrativeArea
  ): Observable<string> {

    return this.http.post(
      this.apiUrl,
      [area],
      {
        responseType: 'text'
      }
    );
  }
}