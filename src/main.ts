import { bootstrapApplication } from '@angular/platform-browser';

// Configuration globale de l'application (providers, routing, etc.)
import { appConfig } from './app/app.config';

// Composant racine de l'application
import { AppComponent } from './app/app';

/**
 * POINT D’ENTRÉE DE L’APPLICATION ANGULAR
 *
 * bootstrapApplication :
 * - Lance l'application Angular
 * - Remplace l'ancien AppModule (Angular moderne standalone)
 * - Monte AppComponent comme racine de l'application
 */
bootstrapApplication(AppComponent, appConfig)

  /**
   * Gestion des erreurs au démarrage
   * - Capture les erreurs de bootstrap (config, injection, etc.)
   */
  .catch((err) => console.error(err));