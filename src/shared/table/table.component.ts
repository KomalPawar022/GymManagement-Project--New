import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css'],
  standalone:false
})
export class TableComponent implements OnInit {

  constructor() { }
  @Input() columns:string[]=[]
  @Input() tableData:any[]=[{}]
  @Output() rowClick = new EventEmitter<any>();
  ngOnInit() {
  }
  onRowClick(row: any) {
    this.rowClick.emit(row);
  }
  getInitials(name: string): string {
    if (!name) return '';
    return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  }
}