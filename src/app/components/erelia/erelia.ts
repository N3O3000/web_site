
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../services/translation';
import { IndustrialDataService } from '../services/industrial-data.service';

@Component({
  selector: 'app-erelia',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erelia.html',
  styleUrl: './erelia.css'
})
export class EreliaComponent implements OnInit {

  // Injection des services Angular

  private route = inject(ActivatedRoute); // Accès aux paramètres de l'URL
  private router = inject(Router); // Navigation entre pages
  private dataService = inject(IndustrialDataService); // Service pour récupérer les données JSON
  private cdr = inject(ChangeDetectorRef); // Permet de forcer la détection des changements

  public translate = inject(TranslationService); // Service de traduction

  // Variables du composant

  pays: string = '';   // Pays sélectionné dans l'URL
  ville: string = '';  // Ville / site sélectionné
  lignes: any[] = [];  // Liste des lignes / équipements Erelia

  // Lifecycle Angular
  async ngOnInit() {

    // Récupération des paramètres depuis l'URL
    this.pays = this.route.snapshot.paramMap.get('pays') || '';
    this.ville = this.route.snapshot.paramMap.get('ville') || '';
    
    // Chargement des données dynamiques depuis un fichier JSON (assets)
    this.lignes = await this.dataService.getDataForApp('erelia', this.ville);
    
    // Forcer la mise à jour de l'affichage après chargement async
    this.cdr.detectChanges();

    // Debug console
    console.log('Erelia - Ville:', this.ville, 'Lignes de pesée:', this.lignes);
  }

  // Ouvre une ligne / interface dans un nouvel onglet
  ouvrirLigne(url: string) {
    if (url && url !== '#') {
      window.open(url, '_blank');
    }
  }

  // Retour vers la page des sites
  goBack() {
    this.router.navigate(['/sites', this.pays, this.ville]);
  }

}