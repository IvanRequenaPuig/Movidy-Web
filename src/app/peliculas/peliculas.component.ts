import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-imagenes',
  standalone: true,
  imports: [NgFor],
  templateUrl: './peliculas.component.html',
  styleUrls: ['./peliculas.component.css'],
})
export class PeliculasComponent {
  peliculasPopulares = [
    { title: '', image: 'assets/imagenes/Saw.jpg' },
    { title: '', image: 'assets/imagenes/smile.jpg' },
    { title: '', image: 'assets/imagenes/smile2.jpg' },
    { title: '', image: 'assets/imagenes/RedOne.jpg' },
    { title: '', image: 'assets/imagenes/longlegs.jpg' },
    { title: '', image: 'assets/imagenes/Avatar2.jpg' },
    { title: '', image: 'assets/imagenes/Barbie.jpg' },
    { title: '', image: 'assets/imagenes/BlackAdam.jpg' },
    
    { title: '', image: 'assets/imagenes/cuervo.jpg' },
    { title: '', image: 'assets/imagenes/DeadpoolLobezno.jpg' },
    { title: '', image: 'assets/imagenes/Gladiator2.jpg' },
    { title: '', image: 'assets/imagenes/GatoBotas.jpg' },
    { title: '', image: 'assets/imagenes/Kraven.jpg' },
    { title: '', image: 'assets/imagenes/mufasa.jpg' },
    { title: '', image: 'assets/imagenes/MarioBros.jpg' },
    { title: '', image: 'assets/imagenes/Terrifier.jpg' },

    { title: '', image: 'assets/imagenes/insidious.jpg' },
    { title: '', image: 'assets/Peliculas/capitanAmerica.jpg' },
    { title: '', image: 'assets/imagenes/JohnWick4.jpg' },
    { title: '', image: 'assets/imagenes/Oppenhaimer.jpg' },
    { title: '', image: 'assets/imagenes/wicked.jpg' },
    { title: '', image: 'assets/imagenes/spider.jpg' },
    { title: '', image: 'assets/imagenes/robotSalvaje.jpg' },
    { title: '', image: 'assets/imagenes/hombreLobo.jpg' },

    { title: '', image: 'assets/Peliculas/Vaiana2.jpg' },
    { title: '', image: 'assets/Peliculas/noHables.jpg' },
    { title: '', image: 'assets/Peliculas/ZippyYZappe.jpg' },
    { title: '', image: 'assets/Peliculas/SpiderHome.jpg' },
    { title: '', image: 'assets/Peliculas/Scream4.jpg' },
    { title: '', image: 'assets/Peliculas/Scream6.jpg' },
    { title: '', image: 'assets/Peliculas/Mercenarios2.jpg' },
    { title: '', image: 'assets/Peliculas/Transformers.jpg' },

    { title: '', image: 'assets/Peliculas/SpiderMan.jpg' },
    { title: '', image: 'assets/Peliculas/SpiderManRegresa.jpg' },
    { title: '', image: 'assets/Peliculas/SpiderMan2.jpg' },
    { title: '', image: 'assets/Peliculas/Comunidad.jpg' },
    { title: '', image: 'assets/Peliculas/DosTorres.jpg' },
    { title: '', image: 'assets/Peliculas/ElHobbit.jpg' },
    { title: '', image: 'assets/Peliculas/InfinityWar.jpg' },
    { title: '', image: 'assets/Peliculas/AmazingSpider.jpg' },
    
    
  ];
}
