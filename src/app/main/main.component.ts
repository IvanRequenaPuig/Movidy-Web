import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterModule } from '@angular/router'; // Importa RouterModule para usar routerLink

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [NgFor, RouterModule], // Agrega RouterModule aquí
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent  {
 
  top8 = [
    { id: 9, title: '', image: 'assets/imagenes/elRoboPerfecto.jpg' },
    { id: 33, title: '', image: 'assets/imagenes/enmamuelle.jpg' },
    { id: 34, title: ' ', image: 'assets/imagenes/flow.jpg' },
    { id: 10, title: '', image: 'assets/imagenes/venom3.jpg' },
    { id: 11, title: '', image: 'assets/imagenes/Kraven.jpg' },
    { id: 13, title: '', image: 'assets/imagenes/cuervo.jpg' },
    { id: 15, title: '', image: 'assets/imagenes/BlackAdam.jpg' },
    { id: 17, title: '', image: 'assets/imagenes/Avatar2.jpg' },

     
    
  
  ];
  estrenos = [
    { id: 1, title: 'Paddington in Peru', image: 'assets/imagenes/Peru.jpg' },
    { id: 2, title: 'Nosferatu', image: 'assets/imagenes/nosferatu.jpg' },
    { id: 3, title: 'Sonic 3', image: 'assets/imagenes/sonic3.jpg' },
    { id: 4, title: 'Mufasa', image: 'assets/imagenes/mufasa.jpg' },
    { id: 5, title: 'RedOne', image: 'assets/imagenes/RedOne.jpg' },
    { id: 6, title: 'MarioBros', image: 'assets/imagenes/MarioBros.jpg' },
    { id: 7, title: 'El señor de los anillos', image: 'assets/imagenes/anillos.jpg' },
    { id: 8, title: 'Gladiator2', image: 'assets/imagenes/Gladiator2.jpg' }
  ];

  anadidos = [
    { id: 9, title: 'El Robo Perfecto', image: 'assets/imagenes/elRoboPerfecto.jpg' },
    { id: 10, title: 'Venom The last Dance', image: 'assets/imagenes/venom3.jpg' },
    { id: 11, title: 'Kraven', image: 'assets/imagenes/Kraven.jpg' },
    { id: 12, title: 'Culpa mía', image: 'assets/imagenes/CulpaMia.jpg' },
    { id: 13, title: 'El Cuervo', image: 'assets/imagenes/cuervo.jpg' },
    { id: 14, title: 'Barbie', image: 'assets/imagenes/Barbie.jpg' },
    { id: 15, title: 'Black Adam', image: 'assets/imagenes/BlackAdam.jpg' },
    { id: 16, title: 'Loki', image: 'assets/imagenes/Loki.jpg' }
  ];

  populares = [
    { id: 17, title: 'Avatar: El sentido del agua', image: 'assets/imagenes/Avatar2.jpg' },
    { id: 18, title: 'Deadpool y Lobezno', image: 'assets/imagenes/DeadpoolLobezno.jpg' },
    { id: 19, title: 'El Gato con Botas: El último deseo', image: 'assets/imagenes/GatoBotas.jpg' },
    { id: 20, title: 'Super Mario Bros', image: 'assets/imagenes/MarioBros.jpg' },
    { id: 21, title: 'Thor Love and Thunder', image: 'assets/imagenes/ThorLove.jpg' },
    { id: 22, title: 'John Wick 4', image: 'assets/imagenes/JohnWick4.jpg' },
    { id: 23, title: 'Oppenhaimer', image: 'assets/imagenes/Oppenhaimer.jpg' },
    { id: 24, title: 'Guardianes de la Galaxia', image: 'assets/imagenes/Guardianes.jpg' }
  ];

  seriesPopulares = [
    { id: 25, title: 'Juego de Tronos', image: 'assets/imagenes/JuegoDeTronos.jpg' },
    { id: 26, title: 'The Last of Us', image: 'assets/imagenes/LastOfUs.jpg' },
    { id: 27, title: 'The Walking Dead', image: 'assets/imagenes/WalkingDead.jpg' },
    { id: 28, title: 'Stranger Things', image: 'assets/imagenes/StrangerThings.jpg' },
    { id: 29, title: 'Rick y Morty', image: 'assets/imagenes/RickYMorty.jpg' },
    { id: 30, title: 'El Juego Del Calamar', image: 'assets/imagenes/JuegoDelCalamar.jpg' },
    { id: 31, title: '911', image: 'assets/imagenes/911.jpg' },
    { id: 32, title: 'Los Simpsons', image: 'assets/imagenes/LosSimpson.jpg' }
  ];


  // Película seleccionada
  peliculaSeleccionada: any = null;

  // Función para mostrar los detalles de la película seleccionada
  mostrarDetalle(pelicula: any): void {
    this.peliculaSeleccionada = pelicula;
  }
}

