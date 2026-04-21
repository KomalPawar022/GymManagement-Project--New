// import { Component, OnInit } from '@angular/core';
// import { SharedModule } from '../shared/shared.module';
// import { MemberDetailsComponent } from './member-details/member-details.component';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-member',
//   templateUrl: './member.component.html',
//   styleUrls: ['./member.component.css'],
//   standalone: true,
//   imports: [SharedModule,MemberDetailsComponent,CommonModule],
// })
// export class MemberComponent implements OnInit {
//   openDetail=false
//   column_names=["Sr. No.","Name","Phone No","Membership"]
//   tableData=[{
//     "Sr. No.":1,
//     "Name":"Komal Amol Bhojane",
//     "Phone No":"9087654321",
//     "Membership":"Monthly"
//   }]

// ngOnInit(): void {
// }
// handleNewMember(){
//   this.openDetail=true
// }
  
// }

import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { MemberDetailsComponent } from './member-details/member-details.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css'],
  standalone: true,
  imports: [SharedModule, MemberDetailsComponent, CommonModule, FormsModule],
})
export class MemberComponent implements OnInit {
  openDetail = false;
  searchQuery = '';
  selectedMember: any = null;

  column_names = ['Sr. No.', 'Name', 'Phone No', 'Membership'];

  tableData = [
    { 'Sr. No.': 1, Name: 'Komal Amol Bhojane', 'Phone No': '9087654321', Membership: 'Monthly' },
  ];

  get filteredData() {
    if (!this.searchQuery.trim()) return this.tableData;
    const q = this.searchQuery.toLowerCase();
    return this.tableData.filter(row =>
      row.Name.toLowerCase().includes(q) ||
      row['Phone No'].includes(q) ||
      row.Membership.toLowerCase().includes(q)
    );
  }

  ngOnInit(): void {}

  handleNewMember() {
    this.selectedMember = null;
    this.openDetail = true;
  }

  handleRowClick(row: any) {
    this.selectedMember = row;
    this.openDetail = true;
  }

  onSave(data: any) {
    if (this.selectedMember) {
      const idx = this.tableData.findIndex(r => r['Sr. No.'] === this.selectedMember['Sr. No.']);
      if (idx > -1) this.tableData[idx] = { ...this.tableData[idx], ...data };
    } else {
      this.tableData.push({ 'Sr. No.': this.tableData.length + 1, ...data });
    }
    this.openDetail = false;
  }
}
