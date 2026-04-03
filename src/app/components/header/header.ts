import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true, // Très important pour les versions récentes
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {}