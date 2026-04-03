import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

/** * Importation de la définition des routes 
 * Contient la hiérarchie Pays > Ville > Applications
 */
import { routes } from './app.routes';

/**
 * CONFIGURATION GLOBALE DE L'APPLICATION
 * Cet objet 'appConfig' est utilisé lors du "bootstrap" (démarrage) de l'application
 * dans le fichier main.ts. Il définit les services injectables au niveau racine.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    /**
     * GESTIONNAIRE D'ERREURS GLOBAL
     * Fournit des écouteurs pour capturer les erreurs non gérées par le navigateur,
     * utile pour le monitoring et la stabilité de l'application industrielle.
     */
    provideBrowserGlobalErrorListeners(),

    /**
     * CONFIGURATION DU ROUTAGE
     * Active le système de navigation Angular en utilisant les routes définies 
     * dans le fichier app.routes.ts.
     */
    provideRouter(routes)
  ]
};