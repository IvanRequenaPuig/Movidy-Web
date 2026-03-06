import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-series',
  standalone: true,
  imports: [NgFor],
  templateUrl: './series.component.html',
  styleUrls: ['./series.component.css'],
})
export class SeriesComponent {
  seriesPopulares = [
    { title: '', image: 'assets/Series/JuegoDeTronos.jpg' },
    { title: '', image: 'assets/Series/LastOfUs.jpg' },
    { title: '', image: 'assets/Series/WalkingDead.jpg' },
    { title: '', image: 'assets/Series/StrangerThings.jpg' },
    { title: '', image: 'assets/Series/RickYMorty.jpg' },
    { title: '', image: 'assets/Series/JuegoDelCalamar.jpg' },
    { title: '', image: 'assets/Series/911.jpg' },
    { title: '', image: 'assets/Series/LosSimpson.jpg' },
    
    { title: '', image: 'assets/Series/AdventureTime.jpg' },
    { title: '', image: 'assets/Series/beast.jpg' },
    { title: '', image: 'assets/Series/BlackSummer.jpg' },
    { title: '', image: 'assets/Series/BreakingBad.jpg' },
    { title: '', image: 'assets/Series/CastleGG.jpg' },
    { title: '', image: 'assets/Series/CobraKai.jpg' },
    { title: '', image: 'assets/Series/ElPueblo.jpg' },
    { title: '', image: 'assets/Series/hawai.jpg' },

    { title: '', image: 'assets/Series/HistoriasCorrientes.jpg' },
    { title: '', image: 'assets/Series/LaCasaPapel.jpg' },
    { title: '', image: 'assets/Series/LaPalma.jpg' },
    { title: '', image: 'assets/Series/LastOfUs.jpg' },
    { title: '', image: 'assets/Series/laUltima.jpg' },
    { title: '', image: 'assets/Series/Loki.jpg' },
    { title: '', image: 'assets/Series/LOLSerie.jpg' },
    { title: '', image: 'assets/Series/machosAlfa.jpg' },

    { title: '', image: 'assets/Series/mentesCriminales.jpg' },
    { title: '', image: 'assets/Series/Miercoles.jpg' },
    { title: '', image: 'assets/Series/muertos.jpg' },
    { title: '', image: 'assets/Series/OnePiece.jpg' },
    { title: '', image: 'assets/Series/PadreFamilia.jpg' },
    { title: '', image: 'assets/Series/PeakyBlinders.jpg' },
    { title: '', image: 'assets/Series/prisonBreak.jpg' },
    { title: '', image: 'assets/Series/SenorDeLosAnillos.jpg' },

    { title: '', image: 'assets/Series/SexEducation.jpg' },
    { title: '', image: 'assets/Series/ToyBoy.jpg' },
    { title: '', image: 'assets/Series/CameraCafe.jpg' },
    { title: '', image: 'assets/Series/Berlin.jpg' },
    { title: '', image: 'assets/Series/Lupin.jpg' },
    { title: '', image: 'assets/Series/reacher.jpg' },
    { title: '', image: 'assets/Series/escalofrio.jpg' },
    { title: '', image: 'assets/Series/entrevias.jpg' },
    
    
  ];
}
