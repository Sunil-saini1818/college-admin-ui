import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-room-type',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './room-type.html',
  styleUrls: ['./room-type.css']
})
export class RoomTypeComponent {

  roomType = {
    roomTypeId: 0,
    collegeId: 'skit',
    areaType: '',
    roomType: ''
  };

  constructor(private http: HttpClient) {}

  saveRoomType() {

    console.log(this.roomType);

    this.http.post(
      'http://localhost:8080/admin/roomtype-dto',
      this.roomType,
      { responseType: 'text' }
    ).subscribe({

      next: (res) => {

        alert('Room Type Saved');

        this.roomType = {
          roomTypeId: 0,
          collegeId: 'skit',
          areaType: '',
          roomType: ''
        };
      },

      error: (err) => {
        console.log(err);
        alert('Error Saving');
      }
    });
  }
}