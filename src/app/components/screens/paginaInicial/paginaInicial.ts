import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '../../shared/title/title';

@Component({
  imports: [Title, RouterLink],
  standalone: true,
  selector: 'app-paginaInicial',
  styleUrl: './paginaInicial.css',
  templateUrl: './paginaInicial.html',
})
export class PaginaInicial {}
