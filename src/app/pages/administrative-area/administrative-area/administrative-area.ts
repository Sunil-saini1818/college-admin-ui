import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { AdministrativeArea } from '../../../models/administrative-area';
import { AdministrativeAreaService } from '../../../services/administrative-area/administrative-area';





@Component({
  selector: 'app-administrative-area',

  standalone: true,

  imports: [FormsModule],

  templateUrl: './administrative-area.html',

  styleUrls: ['./administrative-area.css']
})
export class AdministrativeAreaComponent {

  area: AdministrativeArea = {

    collegeAdministrativeId: '',

    noOfRooms: 0,

    floorNum: 0,

    blockId: 0,

    roomTypeId: 0
  };

  constructor(
    private administrativeService:
      AdministrativeAreaService
  ) { }

  saveArea() {

    this.administrativeService.saveAdministrativeArea(this.area).subscribe({
      next: (response) => {
        alert(response);
      },
      error: (err) => {
        console.log(err);
        alert('Error');
      }
    });
  }
}