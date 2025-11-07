import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  private http = inject(HttpClient);
  private url = 'https://jsonplaceholder.typicode.com/posts'; 

  public dataSignal = toSignal(this.http.get<any[]>(this.url), { initialValue: [] });
}