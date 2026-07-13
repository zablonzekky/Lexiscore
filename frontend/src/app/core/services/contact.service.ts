import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ContactAcknowledgement, ContactRequest } from '../models/contact.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly baseUrl = `${environment.apiBaseUrl}/contact`;

  constructor(private readonly http: HttpClient) {}

  submitInquiry(request: ContactRequest): Observable<ContactAcknowledgement> {
    return this.http.post<ContactAcknowledgement>(`${this.baseUrl}/inquiries`, request);
  }
}
