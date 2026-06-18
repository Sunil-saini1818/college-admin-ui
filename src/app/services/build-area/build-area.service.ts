import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BuildAreaService {

  private apiUrl =
    'http://localhost:8080/admin/create-buildarea';

  constructor(private http: HttpClient) {}



  getAllBuildAreas() {
  return this.http.get<any[]>(
    'http://localhost:8080/admin/get-buildarea-dto'
 
  );
}


  createBuildArea(area: any): Observable<any> {

  return this.http.post(
    this.apiUrl,
    area,
    { 
    }
  );
}
}