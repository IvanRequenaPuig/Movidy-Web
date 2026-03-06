import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FormsModule, RouterModule],  // Agregar FormsModule aquí
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  searchTerm: string = '';

  constructor(private router: Router) {}

  buscarPelicula() {
    if (this.searchTerm.trim()) {
      this.router.navigate(['/buscar'], { queryParams: { q: this.searchTerm } });
    }
  }
}
