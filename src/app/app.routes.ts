import { Routes } from '@angular/router';
import { BuildArea } from './pages/build-area/build-area';
import { BlockComponent } from './pages/block/block';
import { BatchService } from './services/batch/batch';
import { BatchComponent } from './pages/batch/batch/batch';
import { TotalAreaComponent } from './pages/total-area/total-area/total-area';
import { AdministrativeAreaComponent } from './pages/administrative-area/administrative-area/administrative-area';
import { RoomTypeComponent } from './pages/room-type/room-type/room-type';

export const routes: Routes = [

  {
    path: 'buildarea',
    component: BuildArea
  },

  {
  path: 'block',
  component: BlockComponent
},

{
    path: 'batch',
    component: BatchComponent
  },

  {
  path: 'totalarea',
  component: TotalAreaComponent
},

{
  path: 'administrativearea',
  component: AdministrativeAreaComponent
},
{
  path: 'roomtype',
  component: RoomTypeComponent
}


];