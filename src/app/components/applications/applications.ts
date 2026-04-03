import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { TranslationService } from '../services/translation';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './applications.html',
  styleUrl: './applications.css'
})
export class ApplicationsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef); // ** Force la mise à jour de la vue $$
  public translate = inject(TranslationService);

  pays: string = '';
  villeId: string = '';
  appsDuSite: any[] = [];

  async ngOnInit() {
    this.pays = this.route.snapshot.paramMap.get('pays') || '';
    this.villeId = this.route.snapshot.paramMap.get('ville') || '';

    await this.translate.waitForTranslations();
    await this.chargerConfiguration();
  }

// Pour que Angular puisse trouver les fichiers JSON dans le dossier public/assets/data/
private async chargerConfiguration() {
  try {
    const [catalogue, matrice] = await Promise.all([
      firstValueFrom(this.http.get<any>('/assets/data/applications.json')),
      firstValueFrom(this.http.get<any>('/assets/data/application-by-site.json'))
    ]);

    const idsAppsDuSite = matrice[this.villeId] || [];

    // Mapping des IDs vers les objets complets
    this.appsDuSite = idsAppsDuSite
      .map((id: string) => catalogue[id])
      .filter((app: any) => app !== undefined);

    // On force Angular à rafraîchir l'écran
    this.cdr.detectChanges();

  } catch (error) {
    console.error("ERREUR : Vérifiez que les fichiers sont bien dans public/assets/data/", error);
  }
}

  openApp(app: any) {
    if (app.type === 'interne') {
      this.router.navigate(['/sites', this.pays, this.villeId, app.id]);
    } else {
      window.open(app.url, '_blank');
    }
  }

  goBack() {
    this.router.navigate(['/sites', this.pays]);
  }
}