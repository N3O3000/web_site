import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';

// Accès aux paramètres de route (pays, ville)
import { ActivatedRoute, Router } from '@angular/router';

// Directives Angular de base (ngIf, ngFor, etc.)
import { CommonModule } from '@angular/common';

// Service de traduction global (i18n)
import { TranslationService } from '../services/translation';

// Service centralisé de récupération des données JSON
import { IndustrialDataService } from '../services/industrial-data.service';

/**
 * Composant dédié à l'application Ignition (SCADA)
 * - Affiche les terminaux / interfaces Ignition disponibles
 * - Charge dynamiquement les données depuis assets/data/ignition.json
 */
@Component({
  selector: 'app-ignition',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ignition.html',
  styleUrl: './ignition.css'
})
export class IgnitionComponent implements OnInit {

  /** Injection pour lire les paramètres d'URL */
  private route = inject(ActivatedRoute);

  /** Injection pour gérer la navigation */
  private router = inject(Router);

  /** Service de récupération des données industrielles */
  private dataService = inject(IndustrialDataService);

  /** Permet de forcer la mise à jour de l’UI après un appel async */
  private cdr = inject(ChangeDetectorRef);

  /** Service de traduction accessible dans le template */
  public translate = inject(TranslationService);

  /** Pays courant (ex: france) */
  pays: string = '';

  /** Ville/site courant (ex: renescure) */
  ville: string = '';

  /** Liste des terminaux / interfaces Ignition */
  lignes: any[] = [];

  /**
   * Hook d'initialisation du composant
   */
  async ngOnInit() {

    /**
     * Récupération des paramètres de route
     * Exemple URL : /sites/france/renescure/ignition
     */
    this.pays = this.route.snapshot.paramMap.get('pays') || '';
    this.ville = this.route.snapshot.paramMap.get('ville') || '';
    
    /**
     * Chargement des données depuis le fichier JSON :
     * assets/data/ignition.json
     * Les données sont filtrées par ville
     */
    this.lignes = await this.dataService.getDataForApp('ignition', this.ville);
    
    /**
     * Forçage du rafraîchissement Angular
     * Nécessaire après un chargement asynchrone hors cycle Angular
     */
    this.cdr.detectChanges();

    // Log de debug
    console.log('Ignition - Ville:', this.ville, 'Terminaux:', this.lignes);
  }

  /**
   * Ouvre une interface Ignition dans un nouvel onglet
   * @param url URL du terminal / SCADA
   */
  ouvrirLigne(url: string) {
    if (url && url !== '#') {
      window.open(url, '_blank');
    }
  }

  /**
   * Retour vers la page des applications du site
   */
  goBack() {
    this.router.navigate(['/sites', this.pays, this.ville]);
  }
}