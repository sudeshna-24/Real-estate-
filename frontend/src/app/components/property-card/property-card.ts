import { Component, Input, Output, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Property } from '../../models/property.model';

@Component({
  selector: 'app-property-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './property-card.html',
  styleUrl: './property-card.css',
  encapsulation: ViewEncapsulation.None
})
export class PropertyCardComponent {

  @Input()  property!: Property;
  @Output() onDelete = new EventEmitter<string>();
  @Output() onBook   = new EventEmitter<{ propertyId: string; buyerName: string; buyerPhone: string; buyerEmail: string }>();

  showBookForm = false;
  buyerName    = '';
  buyerPhone   = '';
  buyerEmail   = '';
  booked       = false;

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency', currency: 'USD', maximumFractionDigits: 0
    }).format(price);
  }

  toggleBookForm(): void {
    this.showBookForm = !this.showBookForm;
  }

  submitBooking(): void {
    if (!this.buyerName || !this.buyerPhone) return;
    this.onBook.emit({
      propertyId: this.property._id!,
      buyerName:  this.buyerName,
      buyerPhone: this.buyerPhone,
      buyerEmail: this.buyerEmail
    });
    this.booked       = true;
    this.showBookForm = false;
  }

  deleteProperty(): void {
    this.onDelete.emit(this.property._id!);
  }
}