import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-sidebar.html',
  styleUrl: './filter-sidebar.css'
})
export class FilterSidebarComponent {

  @Output() filterChange = new EventEmitter<string>();

  selectedType = '';
  types: string[] = ['House', 'Apartment', 'Villa', 'Studio', 'Commercial'];

  filter(): void  { this.filterChange.emit(this.selectedType); }
  reset(): void   { this.selectedType = ''; this.filterChange.emit(''); }
}
