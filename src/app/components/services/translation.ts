import { Injectable, inject } from '@angular/core';

// Service HTTP pour récupérer les fichiers JSON de traduction
import { HttpClient } from '@angular/common/http';

// Permet de convertir un Observable en Promise
import { firstValueFrom } from 'rxjs';

/**
 * Service de gestion des traductions (i18n)
 * - Charge dynamiquement les fichiers JSON de langue
 * - Fournit une méthode pour traduire les clés dans toute l'application
 */
@Injectable({ providedIn: 'root' })
export class TranslationService {

  /**
   * Injection du HttpClient
   * - Permet de récupérer les fichiers JSON depuis assets/i18n
   */
  private http = inject(HttpClient);
  
  /**
   * Dictionnaire des traductions chargées en mémoire
   * Format attendu :
   * {
   *   "HELLO": "Bonjour"
   * }
   */
  private translations: any = {};
  
  /**
   * Langue actuellement sélectionnée
   * Par défaut : français
   */
  private currentLang = 'fr';
  
  /**
   * Clé utilisée pour stocker la langue dans le localStorage
   */
  private readonly STORAGE_KEY = 'selected_language';

  /**
   * Promesse utilisée pour synchroniser le chargement initial
   * - Permet aux composants d'attendre que les traductions soient prêtes
   */
  private loadPromise: Promise<void> | null = null;

  /**
   * Initialise la langue au démarrage de l'application
   * - Récupère la langue depuis le localStorage
   * - Sinon utilise 'fr' par défaut
   */
  async initLanguage() {
    const savedLang = localStorage.getItem(this.STORAGE_KEY) || 'fr';
    
    // Lance le chargement et stocke la promesse
    this.loadPromise = this.setLanguage(savedLang);
    return this.loadPromise;
  }

  /**
   * Change la langue et charge le fichier JSON correspondant
   * @param lang Code langue (ex: 'fr', 'en', 'it')
   */
  async setLanguage(lang: string): Promise<void> {
    this.currentLang = lang;

    // Sauvegarde du choix utilisateur
    localStorage.setItem(this.STORAGE_KEY, lang);

    try {
      // Chargement du fichier de traduction depuis assets
      this.translations = await firstValueFrom(
        this.http.get(`./assets/i18n/${lang}.json`)
      );

    } catch (error) {
      console.error(`Erreur de chargement i18n [${lang}] :`, error);

      // Stratégie de fallback : tenter l'anglais si erreur
      if (lang !== 'en') {
        return this.setLanguage('en');
      }
    }
  }

  /**
   * Permet d'attendre que les traductions soient chargées
   * - Utile pour éviter d'afficher des clés non traduites au rendu
   */
  async waitForTranslations() {
    if (this.loadPromise) {
      await this.loadPromise;
    }
  }

  /**
   * Retourne la traduction associée à une clé
   * @param key Clé présente dans le JSON
   * @returns Traduction ou clé si non trouvée
   */
  translate(key: string): string {
    return this.translations[key] || key;
  }
}