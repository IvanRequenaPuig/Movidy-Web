import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterModule } from '@angular/router'; // Importa RouterModule para usar routerLink
@Component({
  selector: 'app-main',
  standalone: true,
  imports: [NgFor,RouterModule],
  templateUrl: './generos.component.html',
  styleUrls: ['./generos.component.css']
})
export class GenerosComponent { Accion = [
  { id:40, title: '', image: 'assets/imagenes/DeadpoolLobezno.jpg' },
  { id:41,title: '', image: 'assets/imagenes/JohnWick4.jpg' },
  { id:42,title: '', image: 'assets/imagenes/Kraven.jpg' },
  { id:43,title: '', image: 'assets/imagenes/Guardianes.jpg' },
  { id:44,title: '', image: 'assets/imagenes/elRoboPerfecto.jpg' },
  { id:45,title: '', image: 'assets/imagenes/RedOne.jpg' },
  { id:46,title: '', image: 'assets/imagenes/BlackAdam.jpg' },
  { id:47,title: '', image: 'assets/imagenes/Oppenhaimer.jpg' }
];


Animacion = [
  { id:48,title: '', image: 'assets/imagenes/RickYMorty.jpg' },
  { id:49,title: '', image: 'assets/Series/HistoriasCorrientes.jpg' },
  { id:50,title: ' ', image: 'assets/imagenes/LosSimpson.jpg' },
  { id:51,title: '', image: 'assets/Series/AdventureTime.jpg' },
  { id:52,title: '', image: 'assets/imagenes/Peru.jpg' },
  { id:53,title: '', image: 'assets/imagenes/sonic3.jpg' },
  { id:54,title: '', image: 'assets/imagenes/GatoBotas.jpg' },
  { id:55,title: '', image: 'assets/imagenes/mufasa.jpg' }
];

Ficcion = [
  { id:56,title: '', image: 'assets/imagenes/JuegoDeTronos.jpg' },
  {id:57, title: '', image: 'assets/imagenes/StrangerThings.jpg' },
  { id:27,title: '', image: 'assets/imagenes/WalkingDead.jpg' },
  { id:59,title: '', image: 'assets/imagenes/MarioBros.jpg' },
  { id:60,title: '', image: 'assets/imagenes/Avatar2.jpg' },
  { id:61,title: '', image: 'assets/Series/CobraKai.jpg' },
  { id:62,title: '', image: 'assets/Series/PadreFamilia.jpg' },
  { id:63,title: '', image: 'assets/Series/AdventureTime.jpg' }
];

Comedia = [
  { id:64,title: '', image: 'assets/Series/machosAlfa.jpg' },
  {id:65, title: '', image: 'assets/Series/muertos.jpg' },
  {id:66, title: '', image: 'assets/Series/PadreFamilia.jpg' },
  {id:67, title: '', image: 'assets/Series/LOLSerie.jpg' },
  { id:68,title: '', image: 'assets/Series/SexEducation.jpg' },
  { id:69,title: '', image: 'assets/imagenes/Barbie.jpg' },
  { id:70,title: '', image: 'assets/imagenes/JuegoDelCalamar.jpg' },
  { id:71,title: '', image: 'assets/imagenes/RedOne.jpg' }
];

Terror = [
  { id:72,title: '', image: 'assets/imagenes/Terrifier.jpg' },
  { id:73,title: '', image: 'assets/Peliculas/insidious.jpg' },
  { id:74,title: '', image: 'assets/Peliculas/smile.jpg' },
  { id:75,title: '', image: 'assets/Peliculas/smile2.jpg' },
  { id:76,title: '', image: 'assets/Peliculas/annabelle.jpg' },
  { id:77,title: '', image: 'assets/Peliculas/longlegs.jpg' },
  { id:78,title: '', image: 'assets/imagenes/cuervo.jpg' },
  { id:79,title: '', image: 'assets/Peliculas/Saw.jpg' }
];

Familia = [
  { id:80,title: '', image: 'assets/imagenes/sonic3.jpg' },
  {id:81, title: '', image: 'assets/imagenes/mufasa.jpg' },
  { id:82,title: '', image: 'assets/imagenes/venom3.jpg' },
  { id:83,title: '', image: 'assets/imagenes/ThorLove.jpg' },
  { id:84,title: '', image: 'assets/imagenes/BlackAdam.jpg' },
  { id:85,title: '', image: 'assets/imagenes/MarioBros.jpg' },
  { id:42,title: '', image: 'assets/imagenes/nosferatu.jpg' },
  { id:42,title: '', image: 'assets/imagenes/Avatar2.jpg' }
];

Romance = [
  { id:86,title: '', image: 'assets/imagenes/CulpaMia.jpg' },
  { id:87,title: '', image: 'assets/imagenes/ThorLove.jpg' },
  { id:88,title: '', image: 'assets/Peliculas/Lalala.jpg' },
  { id:89,title: '', image: 'assets/Peliculas/Grease.jpg' },
  { id:90,title: '', image: 'assets/Peliculas/Titanic.jpg' },
  { id:91,title: '', image: 'assets/Peliculas/missy.jpg' },
  { id:92,title: '', image: 'assets/Peliculas/laCita.jpg' },
  { id:93,title: '', image: 'assets/Peliculas/FamiliaInstante.jpg' }
];


Suspense = [
  { id:94,title: '', image: 'assets/Peliculas/Saw.jpg' },
  { id:95,title: '', image: 'assets/Peliculas/smile2.jpg' },
  { id:27,title: '', image: 'assets/imagenes/WalkingDead.jpg' },
  { id:42,title: '', image: 'assets/imagenes/Kraven.jpg' },
  { id:42,title: '', image: 'assets/imagenes/Miercoles.jpg' },
  { id:42,title: '', image: 'assets/imagenes/beast.jpg' },
  { id:42,title: '', image: 'assets/imagenes/911.jpg' },
  { id:42,title: '', image: 'assets/imagenes/JuegoDelCalamar.jpg' }
];

}