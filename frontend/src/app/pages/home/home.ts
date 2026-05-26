import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PropertyService } from '../../services/property.service';
import { Property } from '../../models/property.model';
import { NavbarComponent }       from '../../components/navbar/navbar';
import { PropertyCardComponent } from '../../components/property-card/property-card';

interface TypeSection {
  label:      string;
  icon:       string;
  properties: Property[];
  loading:    boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent,
    PropertyCardComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
  encapsulation: ViewEncapsulation.None
})
export class HomeComponent implements OnInit {

  sections: TypeSection[] = [
    { label: 'House',      icon: '🏠', properties: [], loading: true },
    { label: 'Apartment',  icon: '🏢', properties: [], loading: true },
    { label: 'Villa',      icon: '🏡', properties: [], loading: true },
    { label: 'Studio',     icon: '🏙️', properties: [], loading: true },
    { label: 'Commercial', icon: '🏬', properties: [], loading: true }
  ];

  showAddForm   = false;
  addLoading    = false;
  addError      = '';
  newProperty: Partial<Property> = {};
  propertyTypes = ['House', 'Apartment', 'Villa', 'Studio', 'Commercial'];
  year          = new Date().getFullYear();

  constructor(private propertyService: PropertyService) { }

  ngOnInit(): void {
    this.loadAll();
  }

  // Fire each request independently — one failure won't break the rest
  loadAll(): void {
    this.sections.forEach(s => { s.loading = true; s.properties = []; });

    this.sections.forEach((section, index) => {
      this.propertyService.getAll(section.label).subscribe({
        next: (props) => {
          this.sections[index].properties = props;
          this.sections[index].loading    = false;
        },
        error: () => {
          this.sections[index].loading = false;
        }
      });
    });
  }

  openAddForm(): void {
    this.newProperty = { type: 'House', status: 'For Sale' };
    this.showAddForm = true;
    this.addError    = '';
  }

  submitAdd(): void {
    if (!this.newProperty.title || !this.newProperty.price || !this.newProperty.type) {
      this.addError = 'Title, price and type are required.';
      return;
    }
    this.addLoading = true;
    this.propertyService.create(this.newProperty as Property).subscribe({
      next: () => {
        this.showAddForm = false;
        this.addLoading  = false;
        this.loadAll();
      },
      error: () => {
        this.addError   = 'Failed to add property.';
        this.addLoading = false;
      }
    });
  }

  deleteProperty(id: string): void {
    if (!confirm('Delete this property?')) return;
    this.propertyService.delete(id).subscribe(() => this.loadAll());
  }

  onBooking(data: any): void {
    console.log('Booking:', data);
    alert(`Booking confirmed for ${data.buyerName}! Agent will contact you.`);
  }
}