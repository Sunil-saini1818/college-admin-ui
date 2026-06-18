import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Batch } from '../../../models/batch.model';
import { BatchService } from '../../../services/batch/batch';

@Component({
  selector: 'app-batch',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './batch.html',
  styleUrl: './batch.css'
})
export class BatchComponent {

  collegeId = '';

  sessionName = '';

  status = '';

  batches: Batch[] = [];

  constructor(
    private batchService: BatchService
  ) {}

  loadBatches() {

    this.batchService
      .getBatches(
        this.collegeId,
        this.sessionName,
        this.status
      )
      .subscribe({
        next: (data) => {
          this.batches = data;
        },

        error: (err) => {
          console.error('Error loading batches', err);
        }
      });
  }
}