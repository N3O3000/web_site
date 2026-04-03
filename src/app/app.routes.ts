import { Routes } from '@angular/router';

// Import des composants utilisés dans le routing
import { HomeComponent } from './components/home/home';
import { SitesComponent } from './components/sites/sites';
import { ApplicationsComponent } from './components/applications/applications';
import { LeancureComponent } from './components/leancure/leancure';
import { EreliaComponent } from './components/erelia/erelia';
import { MarkemColosComponent } from './components/markem-colos/markem-colos';
import { IgnitionComponent } from './components/ignition/ignition';

/**
 * CONFIGURATION DES ROUTES DU PORTAIL INDUSTRIEL
 *
 * Structure hiérarchique :
 * Accueil → Pays → Site (ville) → Applications → Application spécifique
 */
export const routes: Routes = [

  /**
   * ROUTE RACINE
   * - URL : /
   * - Affiche la page d'accueil
   * - Permet de sélectionner un pays
   */
  { path: '', component: HomeComponent },

  /**
   * NIVEAU 1 : SÉLECTION DU SITE (VILLE)
   * - URL : /sites/:pays
   * - :pays est un paramètre dynamique (ex: france, italy)
   * - Charge la liste des villes correspondant au pays
   */
  { path: 'sites/:pays', component: SitesComponent },

  /**
   * NIVEAU 2 : LISTE DES APPLICATIONS DU SITE
   * - URL : /sites/:pays/:ville
   * - :pays → pays sélectionné
   * - :ville → site industriel (ex: estrees-mons)
   * - Affiche les applications disponibles pour ce site
   */
  { path: 'sites/:pays/:ville', component: ApplicationsComponent },

  /**
   * NIVEAU 3 : APPLICATIONS INDUSTRIELLES
   * - Chaque route correspond à une application spécifique
   * - Récupère :pays et :ville pour charger la config adaptée
   */

  /**
   * Application MES (Manufacturing Execution System)
   * - URL : /sites/:pays/:ville/leancure
   */
  { path: 'sites/:pays/:ville/leancure', component: LeancureComponent },

  /**
   * Application Qualité / Pesage
   * - URL : /sites/:pays/:ville/erelia
   */
  { path: 'sites/:pays/:ville/erelia', component: EreliaComponent },

  /**
   * Application Marquage / Codage industriel
   * - URL : /sites/:pays/:ville/markem-colos
   */
  { path: 'sites/:pays/:ville/markem-colos', component: MarkemColosComponent },

  /**
   * Application SCADA (Supervision industrielle)
   * - URL : /sites/:pays/:ville/ignition
   */
  { path: 'sites/:pays/:ville/ignition', component: IgnitionComponent },

];