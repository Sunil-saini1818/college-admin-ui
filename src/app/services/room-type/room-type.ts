import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { RoomType } from '../../models/room-type.model';

@Injectable({
  providedIn: 'root'
})
export class RoomTypeService {

  private api =
    'http://localhost:8080/admin/roomtype-dto';

  constructor(
    private http: HttpClient
  ) {}

  saveRoomType(
      roomType: RoomType
  ): Observable<any> {

    return this.http.post(
      this.api,
      roomType
    );
  }
}