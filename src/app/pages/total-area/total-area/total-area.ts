import { Component }
from '@angular/core';

import { CommonModule }
from '@angular/common';

import { FormsModule }
from '@angular/forms';
import { TotalArea } from '../../../models/total-area.model';
import { TotalAreaService } from '../../../services/total-area/total-area';



@Component({
  selector: 'app-total-area',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './total-area.html',

  styleUrls: ['./total-area.css']
})
export class TotalAreaComponent {

  collegeId = '';

  areas: TotalArea[] = [];

  constructor(
    private totalAreaService:
    TotalAreaService
  ) {}

  loadTotalArea() {

    this.totalAreaService
      .getTotalArea(this.collegeId)
      .subscribe(data => {

        this.areas = data;

      });
  }
}