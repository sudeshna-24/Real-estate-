import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Property } from '../models/property.model';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {

  private http = inject(HttpClient);
  private api  = 'http://localhost:5000/api/properties';

  getAll(type?: string): Observable<Property[]> {
    let params = new HttpParams();
    if (type) params = params.set('type', type);
    return this.http.get<Property[]>(this.api, { params });
  }

  getById(id: string): Observable<Property> {
    return this.http.get<Property>(`${this.api}/${id}`);
  }

  create(property: Property): Observable<Property> {
    return this.http.post<Property>(this.api, property);
  }

  update(id: string, property: Partial<Property>): Observable<Property> {
    return this.http.put<Property>(`${this.api}/${id}`, property);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

}
