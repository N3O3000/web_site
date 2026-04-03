import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core'; // 1. Ajoute ChangeDetectorRef
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../services/translation';
import { IndustrialDataService } from '../services/industrial-data.service';

@Component({
  selector: 'app-leancure',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leancure.html',
  styleUrl: './leancure.css'
})
export class LeancureComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private dataService = inject(IndustrialDataService);
  private cdr = inject(ChangeDetectorRef); // 2. Injecte-le ici
  public translate = inject(TranslationService);

  pays: string = '';
  ville: string = '';
  lignes: any[] = [];

// Dans leancure.ts (et les autres)
// leancure.ts (à appliquer aussi sur Ignition, Erelia, Markem)
  async ngOnInit() {
    this.pays = this.route.snapshot.paramMap.get('pays') || '';
    this.ville = this.route.snapshot.paramMap.get('ville') || '';
    
    // 1. On attend les données industrielles
    this.lignes = await this.dataService.getDataForApp('leancure', this.ville);

    // 2. ON ATTEND QUE LA TRADUCTION SOIT PRÊTE (La ligne magique)
    await this.translate.waitForTranslations();

    // 3. On force le rafraîchissement final
    this.cdr.detectChanges();
  }

  ouvrirLigne(url: string) {
    if (url !== '#') window.open(url, '_blank');
  }

  goBack() {
    this.router.navigate(['/sites', this.pays, this.ville]);
  }
}