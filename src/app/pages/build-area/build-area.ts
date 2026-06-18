import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BuildAreaService } from '../../services/build-area/build-area.service';
import { FormsModule } from '@angular/forms';

import { CollegeBuildArea } from '../../models/college-build-area.model';
@Component({
  selector: 'app-build-area',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './build-area.html',
  styleUrl: './build-area.css'
})
export class BuildArea implements OnInit {

  areas: any[] = [];
  buildArea: CollegeBuildArea = {

  collegeBaId: '',

  instructionalArea: 0,

  administrativeArea: 0,

  amenitiesArea: 0,

  circulationArea: 0,

    collegeId: 'skit'

};

  constructor(
    private buildAreaService: BuildAreaService
  ) {}

  

ngOnInit(): void {

  this.buildAreaService.getAllBuildAreas().subscribe(data => {

      console.log(data);

      this.areas = data;
    });
}

saveArea(): void {

  console.log(this.buildArea);

  this.buildAreaService
      .createBuildArea(this.buildArea)
      .subscribe(response => {

        console.log(response);

        alert('Area Saved Successfully');

      });
}

}
