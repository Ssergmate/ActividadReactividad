import { Routes } from '@angular/router';
import { ComponenteMainComponent } from './componente-main/componente-main.component';
import { ComponenteSecundarioComponent } from './componente-secundario/componente-secundario.component';

export const routes: Routes = [
    { path: '', component: ComponenteMainComponent },
    { path: 'secundario', component: ComponenteSecundarioComponent }
];