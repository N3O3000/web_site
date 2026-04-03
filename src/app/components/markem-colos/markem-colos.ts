import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';

// Permet d’accéder aux paramètres de l’URL et de naviguer
import { ActivatedRoute, Router } from '@angular/router';

// Module Angular de base (ngIf, ngFor, etc.)
import { CommonModule } from '@angular/common';

// Service de traduction global (i18n)
import { TranslationService } from '../services/translation';

// Service de récupération des données industrielles (JSON assets)
import { IndustrialDataService } from '../services/industrial-data.service';

/**
 * Composant spécifique à l'application Markem Colos
 * - Affiche les lignes disponibles pour une ville donnée
 * - Charge les données dynamiquement depuis un fichier JSON
 */
@Component({
  selector: 'app-markem-colos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './markem-colos.html',
  styleUrl: './markem-colos.css'
})
export class MarkemColosComponent implements OnInit {

  /** Injection de la route active pour récupérer les paramètres d’URL */
  private route = inject(ActivatedRoute);

  /** Injection du Router pour la navigation */
  private router = inject(Router);

  /** Injection du service de données industrielles */
  private dataService = inject(IndustrialDataService);

  /** Permet de forcer la détection de changement Angular après un chargement async */
  private cdr = inject(ChangeDetectorRef);

  /** Service de traduction accessible dans le template */
  public translate = inject(TranslationService);

  /** Pays sélectionné (ex: france) */
  pays: string = '';

  /** Ville sélectionnée (ex: renescure) */
  ville: string = '';

  /** Liste des lignes industrielles récupérées depuis le JSON */
  lignes: any[] = [];

  /**
   * Hook exécuté à l'initialisation du composant
   */
  async ngOnInit() {

    /**
     * Récupération des paramètres de l'URL :
     * Exemple : /sites/france/renescure/markem-colos
     */
    this.pays = this.route.snapshot.paramMap.get('pays') || '';
    this.ville = this.route.snapshot.paramMap.get('ville') || '';
    
    /**
     * Chargement des données depuis un fichier JSON externe :
     * assets/data/markem-colos.json
     * Les données sont filtrées par ville
     */
    this.lignes = await this.dataService.getDataForApp('markem-colos', this.ville);
    
    /**
     * Force Angular à rafraîchir la vue après chargement async
     * Utile car Angular ne détecte pas toujours les changements hors zone Angular
     */
    this.cdr.detectChanges();

    // Debug console
    console.log('Markem Colos - Ville:', this.ville, 'Lignes:', this.lignes);
  }

  /**
   * Ouvre une URL dans un nouvel onglet
   * @param url lien de la ligne (ex: SCADA, interface web, etc.)
   */
  ouvrirLigne(url: string) {
    if (url && url !== '#') {
      window.open(url, '_blank');
    }
  }

  /**
   * Navigation retour vers la page des applications du site
   */
  goBack() {
    this.router.navigate(['/sites', this.pays, this.ville]);
  }
}