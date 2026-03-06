import { Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { PeliculasComponent } from './peliculas/peliculas.component';
import { SeriesComponent } from './series/series.component';
import { GenerosComponent } from './generos/generos.component';
import { DescripcionComponent } from './descripcion/descripcion.component'; 
import { BusquedaComponent } from './busqueda/busqueda.component';


export const routes: Routes = [
  { path: '', component: MainComponent }, // Ruta principal
  { path: 'peliculas', component: PeliculasComponent },
  { path: 'series', component: SeriesComponent },
  { path: 'generos', component: GenerosComponent },
  { path: 'pelicula/:id', component: DescripcionComponent },  // Ruta de detalles de película
  { path: 'buscar', component: BusquedaComponent },

  
];
