# Utiliser RoadbookNavi

Planifiez une sortie, transformez-la en roadbook et emportez-le à moto, en voiture ou à vélo. Aucun compte n’est nécessaire.

## Trouver ce dont vous avez besoin

- **J’ai une idée de sortie :** [De l’idée au roadbook](#de-lidée-au-roadbook).
- **Je veux changer un nom :** [Renommer un roadbook](#renommer-un-roadbook).
- **Je veux retirer un roadbook :** [Supprimer un roadbook](#supprimer-un-roadbook).
- **Il me faut un fichier à emporter :** [Exporter un roadbook](#exporter-un-roadbook).
- **J’ai reçu une trace GPX pour préparer un itinéraire.** [Utiliser un tracé GPX](#utiliser-un-tracé-gpx).
- **J’ai reçu un roadbook OpenRally GPX ou RN2.** [Ouvrir un roadbook reçu](#ouvrir-un-roadbook-reçu).
- **Je suis prêt à partir :** [Préparer une sortie](#préparer-une-sortie).
- **Quelque chose ne fonctionne pas :** [Résoudre un problème](#résoudre-un-problème).

Ce guide couvre la version web et l’application installée. Les différences sont précisées là où elles comptent. Les captures montrent un exemple réel dans la région allemande de l’Eifel : **Adenau → Nürburg**. Cliquez ou touchez une petite image pour ouvrir la capture complète. Les flèches orange désignent les commandes décrites. Les images montrent l’interface en allemand ; les instructions donnent les noms des commandes correspondantes en français.

## De l’idée au roadbook

**Exemple :** Vous souhaitez aller d’Adenau à Nürburg et créer un roadbook pour cette sortie.

1. Ouvrez **Planification** avec l’icône de carte en bas.
2. Sélectionnez **Nouveau roadbook**.
3. Choisissez un **Profil de routage** fourni. Cet exemple utilise **enduro-easy**. Le profil influence le tracé ; vérifiez que le résultat convient à votre véhicule et à votre sortie.
4. Recherchez **Adenau** ou déplacez la carte jusqu’au départ. Ajoutez votre premier point de passage.
5. Recherchez **Nürburg** ou ajoutez la destination sur la carte. À partir de deux points, l’application calcule leur liaison.
6. Vérifiez l’itinéraire. Ajoutez des points intermédiaires pour passer par un lieu ou une route en particulier.
7. Cliquez sur le bouton vert **Enregistrer le roadbook**.
8. Saisissez un nom utile, par exemple **Eifel : Adenau – Nürburg**, puis confirmez avec **Enregistrer**.
9. Attendez l’affichage du roadbook. La première création peut prendre plus de temps pendant la préparation des données et des dessins de carrefours.

[![Planificateur : la flèche 1 indique le profil de routage, la 2 les points de passage et la 3 Enregistrer le roadbook.](images/planning-small.jpg)](images/planning.jpg)

_1 : Choisissez un profil. 2 : Vérifiez le départ et l’arrivée. 3 : Créez et enregistrez votre roadbook._

[![Fenêtre d’enregistrement avec le nom Eifel : Adenau – Nürburg. Les flèches indiquent le champ du nom et Enregistrer.](images/create-small.jpg)](images/create.jpg)

_Cette action enregistre un projet dans l’application. L’exportation d’un fichier est une étape distincte._

**Résultat :** Votre projet se trouve dans **Liste des roadbooks**, prêt à être ouvert avec **Charger et naviguer**.

## Renommer un roadbook

**Exemple :** Remplacer « Eifel : Adenau – Nürburg » par « Eifel : sortie du dimanche ».

Pour un roadbook OpenRally importé, utilisez **Liste des roadbooks → Options → Renommer**. Pour un itinéraire dans le planificateur, suivez ces étapes.

1. Ouvrez **Planification**.
2. Choisissez le projet enregistré dans **Choisir un roadbook**.
3. Ouvrez le petit engrenage **Actions du roadbook** à côté du sélecteur.
4. Choisissez **Renommer**.
5. Saisissez le nouveau nom et confirmez avec **Enregistrer**.

[![Actions du roadbook : la flèche 1 indique l’engrenage et la 2 Renommer.](images/actions-small.jpg)](images/actions.jpg)

[![Fenêtre de changement de nom. Les flèches indiquent le nom et Enregistrer.](images/rename-small.jpg)](images/rename.jpg)

_Le nom du projet change dans l’application. Les fichiers déjà exportés conservent leur nom._

## Supprimer un roadbook

**Exemple :** Vous n’avez plus besoin d’un ancien itinéraire d’essai.

Si vous risquez d’en avoir besoin plus tard, [exportez d’abord une sauvegarde](#exporter-un-roadbook).

Pour un roadbook OpenRally importé, utilisez **Liste des roadbooks → Options → Supprimer**. Le projet est supprimé immédiatement. Pour les projets dans le planificateur, suivez ces étapes.

1. Ouvrez **Planification**.
2. Sélectionnez le roadbook à retirer.
3. Ouvrez l’engrenage **Actions du roadbook** à côté du sélecteur.
4. Choisissez **Supprimer**.
5. Vérifiez le roadbook sélectionné en haut à gauche, puis confirmez la suppression dans la fenêtre.

[![Fenêtre de suppression : la flèche 1 indique le roadbook sélectionné en haut à gauche et la 2 Supprimer.](images/delete-small.jpg)](images/delete.jpg)

> Il n’y a pas de corbeille. Les fichiers exportés restent sur votre appareil.

## Exporter un roadbook

**Exemple :** Vous préparez sur un ordinateur et souhaitez utiliser le roadbook sur un autre appareil ou l’imprimer.

1. Ouvrez **Liste des roadbooks** avec l’icône de liste en bas.
2. Retrouvez votre roadbook.
3. Cliquez sur l’icône de disquette **Enregistrer**. Vous pouvez aussi utiliser **Options → Exporter…**.
4. Choisissez un format.
5. Cliquez sur **Exporter…** et attendez le fichier.
6. Dans la version web, retrouvez-le dans les téléchargements du navigateur. L’application installée permet de choisir un emplacement.

[![Liste des roadbooks : la flèche 1 indique Charger et naviguer, la 2 l’icône d’exportation et la 3 Options.](images/library-small.jpg)](images/library.jpg)

[![Fenêtre d’exportation avec OpenRally, RN2, PDF A5, PDF en rouleau, GPX et GeoJSON. Les flèches indiquent les formats et Exporter.](images/export-small.jpg)](images/export.jpg)

| Je souhaite…                                                           | Choisir                           |
| ---------------------------------------------------------------------- | --------------------------------- |
| Partager un roadbook terminé avec ses cases et ses dessins             | **OpenRally (\*.gpx)**            |
| Conserver le fichier OpenRally reçu avec son titre d’origine           | **OpenRally d’origine (\*.gpx)**  |
| Sauvegarder un itinéraire planifié ou un projet RN2 importé            | **RallyNavigator (\*.rn2)**       |
| Imprimer des pages individuelles                                       | **PDF (\*.pdf, A5 portrait)**     |
| Utiliser un rouleau de papier continu                                  | **PDF (\*.pdf, rouleau continu)** |
| Utiliser la trace dans une autre application de carte ou de navigation | **GPX Track (\*.gpx)**            |
| Utiliser la trace dans un logiciel compatible GeoJSON                  | **GeoJSON (\*.geojson)**          |

**OpenRally** inclut la trace par défaut si elle existe. Décochez **Inclure la trace GPS** pour partager uniquement le roadbook et ses points. Pour les nouveaux roadbooks et les conversions de RN2, l’application utilise OpenRally Cross-Country 1.0.2 en kilomètres. Un roadbook OpenRally importé conserve son format et prend le nom actuel du projet à l’exportation. Choisissez **OpenRally d’origine** pour obtenir une copie inchangée.

**GPX Track** et **GeoJSON** exportent uniquement la trace. Ces options sont disponibles si le roadbook contient une trace. **PDF** sert à lire ou à imprimer.

> Avant de partager un fichier OpenRally, sachez que même sans trace, il contient les coordonnées des points de passage. Toute personne disposant du fichier peut les lire.

Pour un PDF A5, choisissez un format de papier adapté et vérifiez l’aperçu avant impression. Un PDF en rouleau nécessite des réglages adaptés à votre imprimante et à votre rouleau.

## Ouvrir ou installer l’application

[Lancez RoadbookNavi dans votre navigateur](https://roadbooknavi.de/app/?lng=fr) ou [téléchargez l’application](https://roadbooknavi.de/?lng=fr#download).

| Appareil                        | Téléchargement                                            |
| ------------------------------- | --------------------------------------------------------- |
| PC Windows avec processeur x64  | Programme d’installation Windows **.exe**                 |
| Mac avec Apple Silicon          | macOS **.dmg**                                            |
| PC Linux avec processeur x86_64 | **.AppImage** ou **.deb** pour Debian/Ubuntu              |
| Appareil Android ARM64          | Android **.apk**                                          |
| iPhone ou iPad                  | Version dans le navigateur ; pas d’application iOS native |

Ouvrez le fichier téléchargé et suivez les étapes de votre système. Sur Mac, faites glisser l’application du DMG ouvert vers **Applications**. Sous Linux, l’AppImage doit être exécutable. Sous Android, ouvrez l’APK pour lancer l’installation.

**Quelle version choisir ?** Les commandes de base sont les mêmes. Le navigateur a besoin d’internet pour calculer de nouveaux itinéraires. L’application installée peut calculer hors ligne si les données nécessaires de la zone sont déjà téléchargées. Préparez votre première sortie chez vous avec une connexion.

## Se repérer dans l’application

Les icônes du bas donnent accès à :

| Icône                 | Ouvre                                                                         |
| --------------------- | ----------------------------------------------------------------------------- |
| Livre                 | **Roadbook**, pour la lecture et la navigation                                |
| Carte                 | **Planification**, avec points de passage et profils                          |
| Liste                 | **Liste des roadbooks**, avec projets enregistrés, importation et exportation |
| Engrenage             | **Paramètres**, pour l’affichage et les commandes                             |
| Point d’interrogation | Ce guide d’**Aide**                                                           |

Utilisez **Retour à l’application** dans la navigation de l’aide pour revenir à la vue précédente. La consultation de l’aide ne remet pas votre compteur à zéro.

La vue roadbook propose deux commandes supplémentaires en bas à gauche : l’**icône de localisation pour le suivi automatique** et l’**icône de règle pour afficher ou masquer la zone du compteur**.

## Ajuster les points et l’itinéraire

### Ajouter des points sur la carte

Cliquez ou touchez un lieu. Le premier point est le départ et le dernier l’arrivée. Il faut au moins deux points.

Un nouveau point peut être inséré dans un segment approprié de l’itinéraire existant. Vérifiez ensuite la liste numérotée : son ordre détermine l’itinéraire.

### Déplacer ou retirer des points

- **Déplacer :** Faites glisser un marqueur vers sa nouvelle position.
- **Retirer :** Cliquez sur un marqueur ou sur le **×** à côté de son entrée dans la liste.
- **Réordonner :** Faites glisser la poignée à gauche d’une entrée vers le haut ou le bas.
- **Insérer un point intermédiaire :** Cliquez sur l’itinéraire.
- **Changer le tracé :** Faites glisser un segment vers un autre endroit pour créer un point supplémentaire.

[![Liste des points : la flèche 1 indique la poignée de réorganisation et la 2 le bouton de retrait.](images/waypoints-small.jpg)](images/waypoints.jpg)

L’application recalcule après une modification. Cliquer sur un marqueur existant le supprime ; faites-le glisser pour le déplacer.

### Ajuster un itinéraire enregistré

Sélectionnez-le dans le planificateur ou utilisez **Liste des roadbooks → Options → Modifier**. Modifiez les points ou le profil, puis choisissez **Enregistrer les modifications**. Tant que des modifications sont en attente, le **X** rouge à côté du bouton vert permet de les abandonner.

Cela modifie l’itinéraire. Il n’y a pas d’éditeur de dessin ou de texte pour les tulipes ou instructions individuelles.

### Créer une variante

Sélectionnez le projet dans le planificateur et utilisez **Actions du roadbook → Dupliquer**. Cela crée un projet distinct pour une variante de l’itinéraire. Pour conserver une copie complète d’un roadbook RN2 importé, utilisez l’exportation RN2.

## Rechercher des lieux et utiliser votre position

1. Saisissez au moins trois caractères dans la recherche d’adresse, par exemple **Adenau**.
2. Appuyez sur **Entrée** ou cliquez sur **Rechercher**.
3. Sélectionnez un résultat pour l’ajouter comme point de passage.

La recherche démarre à la validation, plutôt qu’à chaque frappe.

[![Recherche d’Adenau : la flèche 1 indique le champ de recherche, la 2 Rechercher et la 3 un résultat.](images/search-small.jpg)](images/search.jpg)

**Ajouter la position actuelle** ajoute un point à votre emplacement. L’icône de localisation à droite de la carte déplace la carte vers votre position. Les deux fonctions nécessitent une position fournie par l’appareil et l’autorisation de l’utiliser.

La recherche d’adresse nécessite une connexion et l’activation de la **Recherche de lieux en ligne**. Vous pouvez toujours placer des points directement sur la carte sans recherche.

## Choisir un profil de routage et une carte

Un profil de routage détermine la liaison entre les points. Il ne modifie pas les roadbooks déjà imprimés.

La version web propose **trekking** et les profils Enduro fournis **enduro-easy**, **enduro-medium**, **enduro-hard**, **enduro** et **enduro_new**. L’application installée peut proposer d’autres profils BRouter intégrés.

Essayez un profil, examinez le résultat et comparez avec un autre si nécessaire. Le nom d’un profil ne garantit ni la difficulté réelle ni l’adéquation du parcours. L’interface ne permet pas d’ajouter vos propres fichiers de profil.

L’icône de carte à droite propose **Liberty**, **Bright**, **Positron**, **Dark**, **Fiord**, **Liberty 3D** et **Natural Earth · Relief**. Le style change l’affichage, pas l’itinéraire. Le relief sert à une vue d’ensemble.

[![Choix du style de carte : la flèche indique le menu des affichages disponibles.](images/map-small.jpg)](images/map.jpg)

Utilisez **+ / −** pour le zoom et la boussole pour orienter la carte au nord. Définissez une carte et un profil par défaut dans **Paramètres → Application**.

## Vérifier les distances et les surfaces

Ouvrez **Détails (i)** à côté du bouton vert d’enregistrement. Vous y trouverez la longueur, la proportion estimée de tout-terrain et les longueurs des surfaces détectées. Les couleurs du tracé correspondent à ces surfaces.

[![Analyse de l’itinéraire de l’Eifel. Les flèches indiquent Détails et la répartition des surfaces.](images/analysis-small.jpg)](images/analysis.jpg)

Ces chiffres dépendent des données cartographiques disponibles. Les surfaces manquantes peuvent être estimées à partir d’autres caractéristiques des voies. **Inconnu ne signifie pas tout-terrain.** Vérifiez les sections importantes avant de partir.

## Utiliser un tracé GPX

**Exemple :** On vous a envoyé une trace GPX pour une sortie dans l’Eifel et vous souhaitez en faire un roadbook.

1. Ouvrez **Planification → Nouveau roadbook**.
2. Cliquez sur **Importer un tracé GPX**.
3. Sélectionnez le fichier **.gpx**.
4. Comparez la trace originale en fond avec l’itinéraire recalculé.
5. Choisissez un profil adapté et déplacez ou ajoutez des points si nécessaire.
6. Cliquez sur **Enregistrer le roadbook**, donnez-lui un nom et confirmez.

[![Tracé GPX : la flèche indique Importer un tracé GPX dans le planificateur.](images/gpx-small.jpg)](images/gpx.jpg)

> Le planificateur simplifie la trace, en extrait des points et recalcule leurs liaisons. Vérifiez l’itinéraire avant de l’enregistrer.

Pour conserver les cases et les distances d’un [roadbook OpenRally GPX terminé](#ouvrir-un-roadbook-reçu), ouvrez-le depuis **Liste des roadbooks**.

## Ouvrir un roadbook reçu

1. Enregistrez le fichier OpenRally **.gpx** ou le fichier **.rn2** sur votre appareil.
2. Ouvrez **Liste des roadbooks**.
3. Choisissez **Ouvrir (.rn2, .gpx)** et sélectionnez le fichier.
4. Vérifiez les informations d’importation et les éventuels avertissements avant de confirmer.
5. Ouvrez le projet importé avec **Charger et naviguer**.

**OpenRally GPX.** L’application ouvre les cases dans l’ordre du fichier sans recalculer l’itinéraire. Elle accepte OpenRally Cross-Country 1.0.2 et les fichiers compatibles de la version 1.0.3 avec un kilométrage continu. La trace est facultative. Une remise à zéro du compteur peut empêcher l’importation. Les distances en miles s’affichent en kilomètres. Les dessins et le CAP peuvent manquer dans le fichier.

Vous pouvez naviguer avec le roadbook, l’imprimer et le renommer. La modification directe de l’itinéraire et l’exportation en RN2 sont indisponibles. Comparez les cases avec l’original avant de partir. L’application ne surveille pas la vitesse et ne gère ni le classement ni les contrôles horaires.

Si une trace existe, choisissez **Options → Créer une copie de travail** pour créer un itinéraire distinct. Le planificateur simplifie la trace et recalcule l’itinéraire avec le profil par défaut. Les cases et les dessins importés restent dans le roadbook d’origine.

[![Importation OpenRally et RN2 dans Liste des roadbooks. La flèche indique le bouton pour ouvrir un roadbook.](images/import-small.jpg)](images/import.jpg)

RN2 version 4 est pris en charge. Les symboles connus et les images intégrées sont conservés. Les symboles indisponibles peuvent apparaître sous forme de noms ou de dessins de remplacement. Les images externes référencées ne sont pas téléchargées.

**Comparez le roadbook avec l’original avant de partir ou de convertir un RN2 en OpenRally.** L’application utilise les distances de la trace GPS. Les corrections manuelles des distances RN2 et les Smart Tags ne sont pas encore pris en compte.

Les dessins originaux inchangés sont conservés lors de l’échange RN2. Si vous modifiez un itinéraire importé, les dessins des carrefours concernés peuvent être régénérés. Exportez d’abord une sauvegarde et conservez le fichier original reçu.

## Lire un roadbook

Un roadbook décrit votre itinéraire par une suite de cases. Suivez-les dans l’ordre.

[![Roadbook de l’Eifel : la flèche 1 indique les distances, la 2 une tulipe et la 3 la colonne d’informations avec le cap.](images/roadbook-small.jpg)](images/roadbook.jpg)

- **Numéro de case :** Correspond au numéro de l’affichage de navigation.
- **Grande distance :** Distance totale du départ jusqu’à cette case.
- **Petit nombre en bas à droite :** Distance jusqu’à la case suivante. Par exemple, un total de 128 m plus 426 m jusqu’à la suivante donne un total de 554 m à cette case.
- **Tulipe :** Schéma d’un carrefour. Le point indique l’entrée et la flèche la sortie. Ce n’est pas une carte orientée au nord.
- **CAP dans une case :** Direction prévue à cet endroit, en degrés. Elle diffère du cap actuel dans le champ de navigation à vues multiples.
- **Notes et symboles :** Informations supplémentaires pour cette case, provenant du fichier dans le cas d’un roadbook importé.

**Exemple :** Le compteur indique 2,30 km et la prochaine case se situe à 2,50 km : il reste environ 200 m jusqu’à sa distance dans le roadbook. L’affichage de navigation peut montrer une autre distance, car il mesure directement jusqu’au point cible.

## Préparer une sortie

1. Ouvrez **Liste des roadbooks → Charger et naviguer**.
2. Attendez que le roadbook soit visible.
3. Autorisez la localisation et vérifiez que des coordonnées apparaissent.
4. Au départ, comparez le compteur au roadbook.
5. Activez le **suivi automatique** si vous le souhaitez.
6. Testez l’écran tactile, le clavier ou les commandes au guidon avant le départ.
7. Si vous serez hors ligne, effectuez la [vérification hors ligne](#voyager-sans-internet).

L’application demande la localisation dès son ouverture. Il n’y a pas de bouton distinct « démarrer la navigation » à actionner au préalable. Rouvrir un roadbook depuis la liste ou passer à un autre remet le compteur à zéro.

Gardez l’application ouverte et visible. La progression fiable n’est pas garantie avec l’écran verrouillé, en arrière-plan ou sans signal de localisation. Effectuez les réglages à un endroit où vous pouvez vous arrêter.

## Régler et corriger le compteur

Le **compteur** mesure la distance parcourue. Il affiche des mètres en dessous de 1 km, puis des kilomètres. Il avance à partir des relevés de position pendant le déplacement.

[![Compteur : la flèche 1 indique la moitié gauche pour diminuer la valeur et la 2 la moitié droite pour l’augmenter.](images/odometer-small.jpg)](images/odometer.jpg)

- **Toucher la moitié gauche :** Retire 10 m.
- **Toucher la moitié droite :** Ajoute 10 m.
- **Maintenir :** Continue à modifier la valeur.
- **Clavier par défaut :** **←** diminue et **→** augmente la valeur.

**Exemple :** À une case reconnaissable, le roadbook indique 3,20 km et le compteur 3,16 km. Touchez quatre fois la moitié droite pour ajouter 40 m.

S’il est masqué, affichez le compteur avec l’**icône de règle** en bas. Dans **Paramètres → Interface → Position du compteur**, choisissez **Automatique**, **À gauche** ou **En haut**.

## Suivi automatique et défilement

L’**icône de localisation en bas à gauche** active et désactive le suivi automatique. Lorsqu’il est activé, le roadbook suit le compteur et avance jusqu’à la prochaine case. Corriger le compteur change aussi la case ciblée.

[![Navigation du roadbook : la flèche 1 indique le suivi automatique et la 2 la règle qui affiche ou masque les informations.](images/follow-small.jpg)](images/follow.jpg)

Pour parcourir librement les cases précédentes ou suivantes, **désactivez le suivi automatique avec cette icône**. Faites ensuite défiler avec le tactile, la molette ou les touches configurées.

Dans **Paramètres → Application**, choisissez :

- **Par cases :** **↑ / ↓** passe à la case précédente ou suivante.
- **Continu :** Maintenez une touche pour un défilement fluide. Réglez sa vitesse en dessous.

Réactivez le suivi automatique avec l’icône de localisation pour que le roadbook suive à nouveau le compteur.

## Changer l’affichage de navigation

Touchez le champ d’informations à côté ou en dessous du compteur. Chaque toucher passe à la vue suivante :

1. **Prochaine case :** Numéro, distance directe au point cible et flèche de direction.
2. **Vitesse :** km/h, si l’appareil la fournit.
3. **GPS :** Latitude et longitude.
4. **Arrivée :** Distance et direction directes jusqu’à la destination du roadbook.
5. **Flèche du nord :** Direction du nord.
6. **CAP :** Direction actuelle du déplacement ou cap de la boussole en degrés.

[![Champ de navigation en mode CAP. La flèche indique la zone à toucher pour changer de vue.](images/dashboard-small.jpg)](images/dashboard.jpg)

**Une distance directe est une distance à vol d’oiseau.** « Prochaine case » et « Arrivée » n’indiquent pas la distance restante sur l’itinéraire. La cible est choisie à partir du roadbook et du compteur. Si vous quittez l’itinéraire, vérifiez-le et corrigez vous-même le compteur ; cet affichage ne remplace pas le calcul d’un nouvel itinéraire.

Les champs peuvent rester vides ou afficher **—** sans données de localisation utilisables. Les indications de direction dépendent des relevés de position et de boussole fournis par l’appareil.

## Configurer le clavier ou les commandes au guidon

Une commande au guidon peut fonctionner si votre appareil la reconnaît comme un clavier.

1. Connectez-la à votre appareil.
2. Ouvrez **Paramètres → Application**.
3. Cliquez sur la touche affichée pour **Diminuer le compteur**, **Augmenter le compteur**, **Faire défiler vers le haut** ou **Faire défiler vers le bas**.
4. Appuyez sur la touche souhaitée du clavier ou de la commande.
5. Utilisez des touches différentes pour des actions différentes.
6. Ouvrez le roadbook et testez à l’arrêt.

[![Réglages des touches : les flèches indiquent les boutons pour modifier les touches du compteur et du défilement.](images/keys-small.jpg)](images/keys.jpg)

Les valeurs par défaut sont **← / →** pour le compteur et **↑ / ↓** pour le défilement. Les touches simples sont prises en charge ; ces raccourcis ne sont pas prévus pour des combinaisons avec Ctrl, Alt, Maj ou Cmd. Utilisez l’icône de localisation de la vue roadbook pour le suivi automatique.

## Régler l’affichage et les préférences

Dans **Paramètres → Interface** :

- **Mode de couleur :** Clair, Sombre ou Système.
- **Langue :** Allemand, anglais, espagnol ou français.
- **Position du compteur :** Automatique selon l’orientation, toujours À gauche ou toujours En haut.

[![Paramètres d’interface : les flèches indiquent le thème, la langue et la position du compteur.](images/appearance-small.jpg)](images/appearance.jpg)

**Paramètres → Application** contient aussi **Garder l’écran allumé**, la carte et le profil par défaut, les raccourcis, le mode et la vitesse de défilement. Le maintien de l’écran allumé dépend de sa prise en charge par l’appareil ou le navigateur.

Le **Seuil de proximité** est réglable entre **100 et 1000 m**. Les cellules de distance vertes du PDF actuel indiquent des cases situées à moins de **200 m de la précédente**. Ce surlignage du PDF utilise toujours 200 m et ne change pas avec le curseur. Une flèche vers le bas dans une cellule indique que la case suivante est également proche.

[![Réglages de proximité : une flèche indique le curseur réglable.](images/threshold-small.jpg)](images/threshold.jpg)

### Recherche de lieux en ligne

Dans **Paramètres → Application → Recherche de lieux en ligne**, activez ou désactivez la recherche. Si vous utilisez un autre fournisseur compatible, saisissez son **URL du service Nominatim** et, si nécessaire, votre propre clé API. Utilisez **Tester la connexion** pour vérifier la réponse.

[![Recherche de lieux en ligne : les flèches indiquent l’interrupteur et Tester la connexion.](images/search-settings-small.jpg)](images/search-settings.jpg)

Sans recherche en ligne, vous pouvez toujours placer des points sur la carte ; les noms automatiques peuvent être remplacés par des coordonnées.

## Retrouver et sauvegarder vos roadbooks

Dans **Liste des roadbooks**, filtrez par nom et triez par date, nom ou longueur. La date est celle de la dernière modification ; les longueurs inconnues sont classées en dernier.

Les projets restent sur cet appareil. Les projets web appartiennent aussi à ce navigateur et à ce site précis. Un lien vers la vue roadbook ne transfère pas le projet vers un autre appareil.

**Sauvegardez régulièrement.** Exportez les projets importants en **RN2** ou en **OpenRally** et gardez les fichiers ailleurs. Conservez les fichiers d’origine des roadbooks importés. La navigation privée et l’effacement des données du site peuvent supprimer les projets web. Faites une sauvegarde avant de supprimer les données de l’application ou de changer d’appareil.

## Emporter un roadbook sur un autre appareil

**Exemple :** Vous planifiez sur votre portable et roulez avec votre téléphone Android.

1. Exportez le roadbook terminé en **OpenRally** ou en **RN2** sur le portable.
2. Transférez le fichier sur le téléphone avec votre méthode habituelle ou votre stockage personnel.
3. Ouvrez RoadbookNavi sur le téléphone.
4. Importez avec **Liste des roadbooks → Ouvrir (.rn2, .gpx)**.
5. Ouvrez-le une fois avec **Charger et naviguer**.
6. Effectuez la vérification hors ligne avant de partir.

Il n’y a ni compte ni synchronisation automatique. Les modifications ultérieures sur le portable nécessitent un nouvel export et un nouvel import sur l’autre appareil.

## Voyager sans internet

| Tâche                                              | Version web                                              | Application installée                                              |
| -------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------ |
| Afficher un roadbook déjà généré                   | Possible tant que l’application reste ouverte et chargée | Possible avec le roadbook local                                    |
| Démarrer l’application sans connexion              | Non pris en charge                                       | Pris en charge                                                     |
| Calculer de nouveaux itinéraires                   | Nécessite internet                                       | Possible avec les données de routage nécessaires déjà téléchargées |
| Générer de nouveaux dessins de carrefours          | Les données manquantes nécessitent internet              | Les données manquantes nécessitent internet                        |
| Recharger la carte ou rechercher de nouveaux lieux | Nécessite internet                                       | Nécessite internet                                                 |

### Vérification hors ligne avant une sortie

1. Créez ou importez le roadbook chez vous avec une connexion.
2. Ouvrez-le avec **Charger et naviguer**.
3. Parcourez les cases et vérifiez les dessins.
4. Coupez temporairement internet. Gardez l’application web ouverte.
5. Vérifiez l’affichage du roadbook, le défilement et la localisation.
6. Rétablissez la connexion souhaitée avant le départ ou restez hors ligne après un essai concluant.

L’application installée télécharge automatiquement les données de zone manquantes pendant le calcul et les réutilise ensuite. Enregistrer un itinéraire ne garantit pas que tout nouvel itinéraire voisin puisse être calculé hors ligne.

## Gérer le stockage et réinitialiser l’application

Dans **Paramètres → Application**, ces actions ont des effets différents :

[![Paramètres de stockage : les flèches indiquent les données géographiques, les aperçus et le bouton de réinitialisation.](images/storage-small.jpg)](images/storage.jpg)

| Action                                                  | Effet                                                                                                                                        |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tuiles OpenFreeMap → Supprimer les données**          | Retire les données de carrefours téléchargées. Elles devront peut-être être téléchargées à nouveau.                                          |
| **Segments de routage BRouter → Supprimer les données** | Retire les données de routage locales. Les nouveaux calculs natifs peuvent nécessiter internet. La version web ne conserve pas ces segments. |
| **Effacer les aperçus**                                 | Retire les aperçus PDF générés. Les projets restent ; leur affichage doit être préparé à nouveau.                                            |
| **Réinitialiser et recharger**                          | Réinitialise les préférences et les aperçus. Les projets et caches géographiques sont conservés.                                             |
| **Supprimer le roadbook**                               | Retire ce projet. Pour le restaurer ensuite, il faut un fichier exporté.                                                                     |

Effacez les données chez vous avec une connexion pour pouvoir télécharger à nouveau le contenu nécessaire. **Effacer les données du site dans le navigateur** diffère du bouton de réinitialisation de l’application et peut aussi supprimer vos roadbooks web enregistrés.

## Mises à jour et assistance

Dans l’application installée, ouvrez **Paramètres → À propos → Rechercher des mises à jour**. Si une mise à jour existe, **Télécharger la nouvelle version** ouvre sa page de téléchargement. Téléchargez et installez le bon paquet ; le bouton ne l’installe pas automatiquement.

Rechargez la version web avec une connexion pour la mettre à jour. Sauvegardez d’abord les roadbooks importants.

Pour signaler un problème, notez l’appareil, le système, le navigateur ou la version de l’application et les étapes pour le reproduire. La version est affichée dans **Paramètres → À propos**. Utilisez [GitHub Issues](https://github.com/pcace/RoadbookNavi/issues) pour les problèmes ou suggestions. Retirez les données personnelles des captures ou fichiers publiés.

## Résoudre un problème

### Je n’obtiens pas de position

Vérifiez l’autorisation de localisation de l’application ou du site et le service de localisation de l’appareil. Dans le navigateur, utilisez l’adresse HTTPS de RoadbookNavi. Essayez avec une vue dégagée du ciel et gardez l’application au premier plan. Un ordinateur de bureau peut ne pas fournir de position GPS utilisable.

**Accès refusé** évoque un problème d’autorisation ; **Délai dépassé** ou **Position indisponible** peuvent indiquer une absence de signal. Vous pouvez toujours consulter la carte et les roadbooks enregistrés.

### Le compteur ne correspond pas

À une case reconnaissable, comparez les distances à l’arrêt et corrigez avec la moitié gauche ou droite. Vérifiez la valeur de départ après un changement de roadbook. Une longue interruption de localisation peut nécessiter une correction.

### Le suivi automatique vise la mauvaise case

Vérifiez d’abord le compteur. Désactivez le suivi automatique, trouvez la bonne case et comparez sa distance. Corrigez le compteur, puis réactivez le suivi automatique.

### La recherche ne trouve aucun lieu

Validez avec **Entrée** ou **Rechercher**. Vérifiez internet et **Paramètres → Application → Recherche de lieux en ligne → Tester la connexion**. Essayez un nom plus précis ou placez les points directement sur la carte.

### L’itinéraire ne se calcule pas

Vérifiez qu’il y a au moins deux points sur des voies adaptées. Déplacez légèrement un point problématique ou essayez un autre profil fourni. Le navigateur a besoin d’internet ; l’application installée doit d’abord télécharger les données de zone manquantes.

### Le roadbook reste vide ou affiche une erreur PDF

Attendez la fin de la création, puis rouvrez le projet enregistré depuis la liste. Si nécessaire, effacez seulement les **Aperçus des roadbooks** dans **Paramètres → Application** et rouvrez avec une connexion. Sauvegardez les projets importants avant d’essayer des mesures de récupération plus larges.

### Mon roadbook manque sur un autre appareil

Les bibliothèques ne sont pas synchronisées. Exportez un fichier OpenRally ou RN2 depuis l’appareil d’origine et importez-le sur le second. Copier un lien ne suffit pas.

### Je ne trouve pas mon fichier exporté

Vérifiez les téléchargements du navigateur ou le dossier choisi dans la fenêtre d’enregistrement. **Enregistrer le roadbook** dans le planificateur crée un projet dans l’application ; l’exportation depuis la liste crée un fichier.

## Où vont mes données ?

Les projets restent sur votre appareil. Il n’y a pas de compte RoadbookNavi ni d’envoi automatique de votre bibliothèque.

- **Routage web :** Les points et le profil choisi sont envoyés à brouter.de.
- **Application installée :** Les itinéraires sont calculés sur l’appareil. Les données de routage et de carrefours manquantes sont téléchargées.
- **Cartes et données de carrefours :** Le contenu nécessaire provient d’OpenFreeMap.
- **Recherche de lieux en ligne :** Le texte de recherche et les coordonnées sont envoyés au fournisseur configuré. Vous pouvez désactiver la recherche.

**Autres façons de lire :** [Deutsch](de.md) · [English](en.md) · [Español](es.md) · [Markdown sur GitHub](https://github.com/pcace/RoadbookNavi/blob/main/public/help/fr.md) · [Site de RoadbookNavi](https://roadbooknavi.de/?lng=fr)

_Mis à jour le 1er novembre 2026. Les captures montrent l’interface web en allemand ; les commandes principales se trouvent aux mêmes endroits dans l’application installée._
