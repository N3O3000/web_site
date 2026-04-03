import { Component, inject, OnInit } from '@angular/core';

// Permet de récupérer les paramètres de l’URL et naviguer entre les pages
import { ActivatedRoute, Router } from '@angular/router';

// Module Angular de base (ngIf, ngFor, etc.)
import { CommonModule } from '@angular/common';

// Service de traduction
import { TranslationService } from '../services/translation';

/**
 * COMPOSANT SITES
 * - Permet de sélectionner une usine (ville)
 * - Se base sur le pays choisi précédemment
 */
@Component({
  selector: 'app-sites',     // Utilisation dans le HTML <app-sites>
  standalone: true,          // Composant standalone (pas de module Angular)
  imports: [CommonModule],   // Permet d'utiliser les directives Angular
  templateUrl: './sites.html',
  styleUrl: './sites.css'
})
export class SitesComponent implements OnInit {

  // ========================
  // 🔹 INJECTIONS
  // ========================

  // Récupère les paramètres de l'URL (ex: /sites/france)
  private route = inject(ActivatedRoute);

  // Permet de naviguer entre les pages
  private router = inject(Router);

  // Service de traduction accessible dans le HTML
  public translate = inject(TranslationService);

  // ========================
  // 🔹 PROPRIÉTÉS
  // ========================

  // Pays sélectionné (ex: france, italy)
  pays: string = '';

  // Données associées au pays (message, couleur, villes)
  donneesPage: any = null;

  // Ville sélectionnée par l'utilisateur
  villeSelectionnee: string = '';

  /**
   * BASE DE DONNÉES LOCALE
   * - Simule une config backend
   * - Contient :
   *   - message d’accueil
   *   - couleur UI (Tailwind)
   *   - liste des villes/usines
   */
  private configPays: any = {
    'france': {
      message: 'Bienvenue',
      couleur: 'bg-blue-600',
      villes: [
        'Estrées-Mons',
        'Renescure',
        'Vaulx Vraucourt',
        'Rosporden',
        'Saint Benoist',
        'Montreuil Bellay',
        'La tourte',
        'Doué la Fontaine',
        'Labenne',
        'Bordéres'
      ]
    },
    'italy': {
      message: 'Benvenuto',
      couleur: 'bg-emerald-600',
      villes: ['Batipaglia', 'San Paolo']
    },
    'hungary': {
      message: 'Isten hozta',
      couleur: 'bg-green-700',
      villes: ['Békešská Čaba', 'Nagykőrös', 'Níreďháza']
    },
    'poland': {
      message: 'Witajcie',
      couleur: 'bg-red-700',
      villes: ['Gniewkowo']
    },
    'portugal': {
      message: 'Bem-vindo',
      couleur: 'bg-red-600',
      villes: ['Santarem']
    }
  };

  // ========================
  // 🔹 INITIALISATION
  // ========================

  /**
   * ngOnInit :
   * - S’exécute au chargement du composant
   * - Récupère le paramètre :pays dans l’URL
   */
  ngOnInit() {
    this.route.params.subscribe(params => {

      // Récupération du pays depuis l'URL
      this.pays = params['pays'] || '';

      /**
       * Chargement des données du pays
       * - Si le pays existe → on charge sa config
       * - Sinon → fallback par défaut
       */
      this.donneesPage = this.configPays[this.pays] || { 
        message: 'Welcome', 
        couleur: 'bg-slate-800'
      };
    });
  }

  // ========================
  // 🔹 ACTIONS UTILISATEUR
  // ========================

  /**
   * Sélection d'une ville
   * - Stocke la ville choisie
   */
  selectVille(nom: string) {
    this.villeSelectionnee = nom;
  }

  /**
   * Confirmation du choix
   * - Transforme le nom pour une URL propre
   * - Navigue vers la page des applications
   */
  confirmerAcces() {

    const villeUrl = this.villeSelectionnee

      // Supprime les accents (é → e)
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")

      // Met en minuscules
      .toLowerCase()

      // Remplace espaces par tirets
      .replace(/ /g, '-');
      
    // Navigation vers : /sites/:pays/:ville
    this.router.navigate(['/sites', this.pays, villeUrl]);
  }

  /**
   * Retour à la page d'accueil
   */
  goBack() {
    this.router.navigate(['/']);
  }
}