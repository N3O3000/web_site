import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslationService } from '../services/translation';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  private router = inject(Router);
  private translationService = inject(TranslationService); // Injection propre

  paysSelectionne: string = '';
  
  paysListe = [
    { nom: 'France', drapeau: 'https://flagcdn.com/w640/fr.png' },
    { nom: 'Hungary', drapeau: 'https://flagcdn.com/w640/hu.png' },
    { nom: 'Portugal', drapeau: 'https://flagcdn.com/w640/pt.png' },
    { nom: 'Italy', drapeau: 'https://flagcdn.com/w640/it.png' },
    { nom: 'Poland', drapeau: 'https://flagcdn.com/w640/pl.png' }
  ];

  async choisirPays(nom: string) {
    this.paysSelectionne = nom;
    const langMap: { [key: string]: string } = {
      'FRANCE': 'fr', 'ITALY': 'it', 'POLAND': 'pl', 'HUNGARY': 'hu', 'PORTUGAL': 'pt'
    };

    // On attend le chargement du JSON avant de changer de page
    await this.translationService.setLanguage(langMap[nom.toUpperCase()] || 'en');

    this.router.navigate(['/sites', nom.toLowerCase()]);
  }
}