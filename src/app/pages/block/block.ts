import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Block } from '../../models/block.model';
import { BlockService } from '../../services/block/block';

@Component({
  selector: 'app-block',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './block.html',
  styleUrl: './block.css'
})
export class BlockComponent implements OnInit {

  blocks: any[] = [];

  block: Block = {

    blockId: 0,

    blockName: '',

    blockLocation: 'EAST',

    noOfFloor: 0,

    roomsPerFloor: 0,

    carpetArea: 0,

    collegeId: 'skit'
  };

  constructor(
    private blockService: BlockService
  ) {}

  ngOnInit(): void {

    this.loadBlocks();
  }

  loadBlocks(): void {

    this.blockService
      .getBlocks()
      .subscribe(data => {

        console.log(data);

        this.blocks = data;
      });
  }

  saveBlock(): void {

    console.log(this.block);

    this.blockService
      .createBlock(this.block)
      .subscribe(response => {

        console.log(response);

        alert('Block Saved');

        this.loadBlocks();
      });
  }
}
;
