import { Component, inject, computed } from '@angular/core';
import { ServiceService } from '../service.service';

@Component({
  selector: 'app-componente-secundario',
  standalone: true,
  imports: [],
  templateUrl: './componente-secundario.component.html', 
  styleUrl: './componente-secundario.component.css'
})
export class ComponenteSecundarioComponent {
  public service = inject(ServiceService);
  public totalItems = computed(() => this.service.dataSignal().length);
}