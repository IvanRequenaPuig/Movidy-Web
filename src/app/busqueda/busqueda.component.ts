import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';  // Importa Router para la redirección

@Component({
  selector: 'app-busqueda',
  templateUrl: './busqueda.component.html',
  styleUrls: ['./busqueda.component.css'],
  standalone: true,
  imports: [CommonModule]
  
})
export class BusquedaComponent implements OnInit {
  searchTerm: string = '';
  resultados: any[] = [];
  isFlipped: { [key: number]: boolean } = {};  // Para manejar el volteo de cada carta individualmente

  peliculas = [
    { id: 1, title: 'Paddington in Peru', description: 'Una aventura increíble en Perú', image: 'assets/imagenes/Peru.jpg', year: 2023, genre: 'Aventura', duration: 100 },
    { id: 2, title: 'Nosferatu', description: 'Un clásico del terror', image: 'assets/imagenes/nosferatu.jpg', year: 1922, genre: 'Terror', duration: 94 },
    { id: 3, title: 'Sonic 3', description: 'Sonic y sus amigos enfrentan nuevos desafíos', image: 'assets/imagenes/sonic3.jpg', year: 2024, genre: 'Animación', duration: 105 },
    { id: 4, title: 'Mufasa', description: 'Una historia épica de leones', image: 'assets/imagenes/mufasa.jpg', year: 2023, genre: 'Aventura', duration: 118 },
    { id: 5, title: 'RedOne', description: 'Acción sin límites', image: 'assets/imagenes/RedOne.jpg', year: 2024, genre: 'Acción', duration: 120 },
    { id: 6, title: 'MarioBros', description: 'Mario y Luigi en una nueva aventura', image: 'assets/imagenes/MarioBros.jpg', year: 2024, genre: 'Aventura', duration: 95 },
    { id: 7, title: 'El señor de los anillos', description: 'La épica lucha por la Tierra Media', image: 'assets/imagenes/anillos.jpg', year: 2001, genre: 'Fantasía', duration: 178 },
    { id: 8, title: 'Gladiator2', description: 'La lucha por la libertad continúa', image: 'assets/imagenes/Gladiator2.jpg', year: 2024, genre: 'Acción', duration: 150 },
    { id: 9, title: 'El Robo Perfecto', description: 'Un atraco meticulosamente planeado', image: 'assets/imagenes/elRoboPerfecto.jpg', year: 2023, genre: 'Crimen', duration: 128 },
    { id: 10, title: 'Venom The Last Dance', description: 'El simbionte regresa en una nueva batalla', image: 'assets/imagenes/venom3.jpg', year: 2024, genre: 'Acción', duration: 130 },
    { id: 11, title: 'Kraven', description: 'Un cazador se enfrenta a su destino', image: 'assets/imagenes/Kraven.jpg', year: 2024, genre: 'Acción', duration: 120 },
    { id: 12, title: 'Culpa mía', description: 'Un romance inesperado lleno de secretos', image: 'assets/imagenes/CulpaMia.jpg', year: 2023, genre: 'Drama', duration: 110 },
    { id: 13, title: 'El Cuervo', description: 'Un thriller oscuro y misterioso', image: 'assets/imagenes/cuervo.jpg', year: 2024, genre: 'Suspenso', duration: 135 },
    { id: 14, title: 'Barbie', description: 'Un mundo de fantasía y descubrimiento', image: 'assets/imagenes/Barbie.jpg', year: 2023, genre: 'Comedia', duration: 114 },
    { id: 15, title: 'Black Adam', description: 'El anti-héroe despierta con un poder inmenso', image: 'assets/imagenes/BlackAdam.jpg', year: 2022, genre: 'Acción', duration: 125 },
    { id: 16, title: 'Loki', description: 'El dios del engaño y sus aventuras temporales', image: 'assets/imagenes/Loki.jpg', year: 2021, genre: 'Ciencia Ficción', duration: 60 },
    { id: 17, title: 'Avatar: El sentido del agua', description: 'Una nueva aventura en Pandora', image: 'assets/imagenes/Avatar2.jpg', year: 2022, genre: 'Ciencia Ficción', duration: 192 },
    { id: 18, title: 'Deadpool y Lobezno', description: 'Dos antihéroes en una aventura inesperada', image: 'assets/imagenes/DeadpoolLobezno.jpg', year: 2024, genre: 'Acción', duration: 130 },
    { id: 19, title: 'El Gato con Botas: El último deseo', description: 'El Gato con Botas busca su última vida', image: 'assets/imagenes/GatoBotas.jpg', year: 2022, genre: 'Animación', duration: 100 },
    { id: 20, title: 'Super Mario Bros', description: 'Mario y Luigi en una gran aventura', image: 'assets/imagenes/MarioBros.jpg', year: 2023, genre: 'Animación', duration: 96 },
    { id: 21, title: 'Thor Love and Thunder', description: 'Thor regresa con nuevos desafíos', image: 'assets/imagenes/ThorLove.jpg', year: 2022, genre: 'Acción', duration: 119 },
    { id: 22, title: 'John Wick 4', description: 'John Wick continúa su venganza', image: 'assets/imagenes/JohnWick4.jpg', year: 2023, genre: 'Acción', duration: 169 },
    { id: 23, title: 'Oppenheimer', description: 'El hombre detrás de la bomba atómica', image: 'assets/imagenes/Oppenhaimer.jpg', year: 2023, genre: 'Drama', duration: 180 },
    { id: 24, title: 'Guardianes de la Galaxia', description: 'Una nueva misión intergaláctica', image: 'assets/imagenes/Guardianes.jpg', year: 2023, genre: 'Ciencia Ficción', duration: 150 },
    { id: 25, title: 'Juego de Tronos', description: 'El trono de hierro y sus conspiraciones', image: 'assets/imagenes/JuegoDeTronos.jpg', year: 2011, genre: 'Fantasía', duration: 60 },
    { id: 26, title: 'The Last of Us', description: 'Un viaje a través de un mundo post-apocalíptico', image: 'assets/imagenes/LastOfUs.jpg', year: 2023, genre: 'Drama', duration: 55 },
    { id: 27, title: 'The Walking Dead', description: 'Sobrevivir en un mundo invadido por zombis', image: 'assets/imagenes/WalkingDead.jpg', year: 2010, genre: 'Terror', duration: 45 },
    { id: 28, title: 'Stranger Things', description: 'Misterios y aventuras en Hawkins', image: 'assets/imagenes/StrangerThings.jpg', year: 2016, genre: 'Ciencia Ficción', duration: 50 },
    { id: 29, title: 'Rick y Morty', description: 'Viajes interdimensionales con humor negro', image: 'assets/imagenes/RickYMorty.jpg', year: 2013, genre: 'Animación', duration: 22 },
    { id: 30, title: 'El Juego Del Calamar', description: 'Un juego de supervivencia extremo', image: 'assets/imagenes/JuegoDelCalamar.jpg', year: 2021, genre: 'Drama', duration: 60 },
    { id: 31, title: '911', description: 'Rescatistas enfrentando emergencias', image: 'assets/imagenes/911.jpg', year: 2018, genre: 'Acción', duration: 42 },
    { id: 32, title: 'Los Simpsons', description: 'La icónica familia amarilla', image: 'assets/imagenes/LosSimpson.jpg', year: 1989, genre: 'Comedia', duration: 22 },
    { id: 33, title: 'Enmamuelle', description: 'La chica sexy', image: 'assets/imagenes/enmamuelle.jpg', year: 1989, genre: 'Comedia', duration: 22 },
    { id: 34, title: 'Flow', description: 'El gato asombroso', image: 'assets/imagenes/flow.jpg', year: 1989, genre: 'Comedia', duration: 22 },
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.searchTerm = params['q'] ? params['q'].toLowerCase().trim() : '';
      console.log("🔍 Término de búsqueda:", this.searchTerm);  // Asegúrate de ver esto en la consola
      this.buscarPeliculas();
    });
  }

  buscarPeliculas() {
    console.log("🔍 Buscando películas con el término:", this.searchTerm);  // Depuración
  
    this.resultados = this.peliculas.filter(p =>
      p.title.toLowerCase().includes(this.searchTerm) || p.id.toString().includes(this.searchTerm)
    );
  
    console.log("🎯 Resultados encontrados:", this.resultados);  // Depuración
  }

  verPelicula(id: number) {
    this.router.navigate(['/pelicula', id]);  // Redirige a la página de detalles de la película
  }

  flipCard(id: number) {
    this.isFlipped[id] = !this.isFlipped[id];  // Alternar estado de la carta
  }
}