import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ComponenteSecundarioComponent } from '../componente-secundario/componente-secundario.component';

@Component({
  selector: 'app-componente-main',
  standalone: true,
  imports: [RouterLink, RouterOutlet, ComponenteSecundarioComponent],
  templateUrl: './componente-main.component.html', 
  styleUrl: './componente-main.component.css'
})
export class ComponenteMainComponent {}