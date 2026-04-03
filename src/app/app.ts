import { Component, OnInit, inject } from '@angular/core';

// Permet d'afficher les routes dynamiques dans le template (router-outlet)
import { RouterOutlet } from '@angular/router';

// Import du composant footer global
import { FooterComponent } from './components/footer/footer';

/**
 * Service de traduction centralisé
 * - Gère le chargement des fichiers JSON (i18n)
 * - Permet de traduire dynamiquement les textes
 */
import { TranslationService } from './components/services/translation';

@Component({
  selector: 'app-root', // Sélecteur principal utilisé dans index.html
  standalone: true,     // Composant standalone (pas besoin de module Angular)
  imports: [
    RouterOutlet,      // Permet l'utilisation de <router-outlet>
    FooterComponent    // Ajout du footer dans l'app
  ],
  templateUrl: './app.html', // Template HTML associé
  styleUrl: './app.css'      // Fichier de style associé
})
export class AppComponent implements OnInit {

  /**
   * Titre de l'application
   * - Peut être utilisé pour debug ou balise <title>
   */
  title = 'Portail Industriel Bonduelle';
  
  /**
   * Injection du service de traduction
   * - inject() = nouvelle façon Angular (plus moderne que constructor)
   * - private = utilisé uniquement dans ce composant
   */
  private translationService = inject(TranslationService);

  /**
   * Hook Angular exécuté au démarrage du composant
   * - S'exécute une seule fois
   * - Idéal pour les initialisations (API, config, langue, etc.)
   */
  async ngOnInit() {
    try {

      /**
       * INITIALISATION DE LA LANGUE
       * - Vérifie si une langue est stockée (localStorage)
       * - Charge le fichier JSON correspondant (ex: fr.json)
       * - Rend les traductions disponibles immédiatement
       */
      await this.translationService.initLanguage();
      
      // Log succès
      console.log('✅ Système de traduction initialisé avec succès.');

    } catch (error) {

      /**
       * Gestion d'erreur
       * - S'exécute si le chargement de la langue échoue
       */
      console.error('❌ Échec de l\'initialisation de la langue au démarrage :', error);
    }
  }
}