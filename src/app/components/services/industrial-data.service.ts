// industrial-data.service.ts

import { Injectable, inject } from '@angular/core';

// Service HTTP Angular pour effectuer des requêtes vers les assets ou API
import { HttpClient } from '@angular/common/http';

// Permet de convertir un Observable en Promise (utilisation async/await)
import { firstValueFrom } from 'rxjs';

/**
 * Service de récupération des données industrielles
 * - Charge des fichiers JSON depuis assets
 * - Retourne les données filtrées selon l'application et la ville
 */
@Injectable({ providedIn: 'root' })
export class IndustrialDataService {

  /**
   * Injection du HttpClient
   * - Permet de lire les fichiers JSON stockés dans /assets
   */
  private http = inject(HttpClient);

  /**
   * Récupère les données associées à une application et une ville
   * @param appId Identifiant de l'application (ex: leancure, erelia)
   * @param villeId Identifiant de la ville/site (ex: renescure)
   * @returns Liste de données correspondant à la ville
   */
  async getDataForApp(appId: string, villeId: string): Promise<any[]> {
    try {
      // Chargement du fichier JSON correspondant à l'application
      // Exemple : ./assets/data/leancure.json
      const data = await firstValueFrom(
        this.http.get<any>(`./assets/data/${appId}.json`)
      );

      /**
       * Extraction des données spécifiques à la ville
       * - data est supposé être un objet structuré par ville
       * Exemple attendu :
       * {
       *   "renescure": [...],
       *   "lille": [...]
       * }
       */
      return data[villeId] || [];

    } catch (error) {

      /**
       * Gestion des erreurs :
       * - fichier non trouvé
       * - erreur de parsing JSON
       * - problème réseau
       */
      console.error('Erreur de chargement JSON:', error);

      // Retourne un tableau vide en cas d'échec
      return [];
    }
  }
}