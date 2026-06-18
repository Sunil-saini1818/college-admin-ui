import { Injectable } from '@angular/core';

import { HttpClient,HttpParams }
from '@angular/common/http';

import { Observable } from 'rxjs';
import { Batch } from '../../models/batch.model';



@Injectable({
  providedIn: 'root'
})
export class BatchService {

  private apiUrl =
    'http://localhost:8080/admin';

  constructor(
    private http: HttpClient
  ) { }

  getBatches(
    collegeId:string,
    sessionName:string,
    status:string
  ): Observable<Batch[]> {

    let params =
      new HttpParams()
      .set('collegeId',collegeId)
      .set('sessionName',sessionName)
      .set('status',status);

    return this.http.get<Batch[]>(
      `${this.apiUrl}/batch-dto`,
      { params }
    );
  }
}