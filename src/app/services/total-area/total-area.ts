import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { TotalArea }
from '../../models/total-area.model';

@Injectable({
  providedIn: 'root'
})
export class TotalAreaService {

  private apiUrl =
    'http://localhost:8080/admin';

  constructor(
    private http: HttpClient
  ) {}

  getTotalArea(
    collegeId: string
  ): Observable<TotalArea[]> {

    return this.http.get<TotalArea[]>(

      `${this.apiUrl}/totalarea-dto/${collegeId}`

    );
  }
}