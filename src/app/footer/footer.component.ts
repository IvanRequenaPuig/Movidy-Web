import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer>
      <p>MOVIDY - PELÍCULAS Y SERIES ONLINE</p>
      <p>© MOVIDY.TOP</p>
      <p>ENTREPELICULASYSERIES</p>
    </footer>
  `,
  styles: [
    `
      footer {
        text-align: center;
        padding: 20px;
        background-color: #222;
        color: white;
        font-size: 14px;
      }
      footer p {
        margin: 5px 0;
      }
    `
  ]
})
export class FooterComponent {}