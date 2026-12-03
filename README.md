# Boutique Afrique Style

## Présentation

**Boutique Afrique Style** est un site vitrine pour une boutique dédiée aux produits principalement d'origine africaine. Il propose une page d’accueil ainsi que des pages Catalogue et Contact.

Le projet est réalisé en HTML et CSS. Pour le consulter localement, ouvrez `index.html` dans un navigateur.

## Membres du projet Git & Github


| Membre | Rôle / contributions |
| --- | --- |
| REGONNE SPENCER CHRISTOPHER (Membre A) | Mainteneur + Page d'accueil + Design Global |
| MOUAFONDOUN MBALA BALKIS (Membre B) | Page Catalogue|
| NYANITH ANNE KADJIJA (Membre C) | Page Contact |
| TCHOUADJEU KEIRA (Membre D) | README |

## Liens utiles

- [Dépôt GitHub](https://github.com/Spencer99-ops/boutique-afrique-style)
- [Accueil](index.html)
- [Catalogue](catalogue.html)
- [Contact](contact.html)

## Retour d’expérience

### Ce qui a bien fonctionné

- **Découpage des tâches et planification :** la création des Issues (`#1` à `#5`), l’attribution de responsables et le tableau Kanban (`À faire`, `En cours`, `Terminé`) ont facilité le suivi de l’avancement.
- **Workflow Git et Pull Requests :** les branches dédiées (`feature/...`), les Pull Requests vers `main`, la protection de branche avec approbation obligatoire et la revue croisée ont contribué à garder une base de code relue et organisée.
- **Réactivité et entraide :** les échanges pour vérifier les Issues, ajuster les réglages et faire avancer les validations ont aidé à lever les blocages.

### Problèmes rencontrés

- **Accès au tableau GitHub Projects :** créé depuis un compte personnel ( Membre A), le tableau était privé par défaut. Les permissions ou la visibilité ont dû être ajustées pour que les collaborateurs puissent y accéder.
- **Synchronisation et vérifications :** quelques oublis ou décalages ont nécessité des contrôles supplémentaires, notamment la fermeture automatique des Issues, l’ajout des étiquettes et des relecteurs, ainsi que la vérification des fichiers avant un push.
- **Détails techniques :** les noms de fichiers et de dossiers, la séparation entre CSS commun et CSS spécifique, et la mise à jour de `main` avant de créer une branche ont demandé une vigilance particulière.

### Ce que nous ferions différemment

- **Configurer les accès dès le début :** vérifier les accès des membres au tableau Projects, sa visibilité et les règles de protection de branche avant de commencer le développement.
- **Utiliser une check-list avant chaque commit et Pull Request :** vérifier la branche active (`git branch`), les fichiers modifiés (`git status` et `git diff --name-only main`), le rendu dans le navigateur, la mention `Closes #N`, l’étiquette et le relecteur assigné.
- **Synchroniser régulièrement avec `main` :** exécuter `git switch main` puis `git pull` avant de créer une nouvelle branche et mettre à jour les branches de travail fréquemment afin de réduire les risques de conflits.
