# Suivi HAD : consignes pour les modifications

Appli d'une seule page (`index.html`, sans étape de construction), utilisée par une infirmière libérale sur son Mac dans Google Chrome, et servie par GitHub Pages depuis `main`. Répondre en français, simplement.

- **Dépôt public** : jamais de nom de patient, numéro, relevé, sauvegarde ni donnée personnelle, même dans un message de commit ou un test.
- **À chaque mise à jour** : changer la date et la phrase de `const VERSION` dans `index.html`, et mettre exactement la même date dans `version.json`. C'est ce qui déclenche la mise à jour sur le Mac.
- **Données existantes** : elles sont dans `localStorage` (`suivi-had-v1`) et dans le dossier choisi (`suivi-had.json`, `jour-JJ.json`). Garder les clés et les identifiants, ou convertir l'ancien format ; ne jamais les effacer.
- **Tarifs** : `A` = actes NGAP, `DRAC` = grille de la HAD de la Dracénie (tous les actes à taux plein, quantités, ni MCI ni MAU). Un nouveau tarif passe par `propositions.json` (alerte à valider dans l'appli), jamais directement.
- **Sécurité** : garder la Content-Security-Policy (aucun autre site joignable) et échapper toute valeur affichée avec `esc()`.
- Tester dans Chrome avant d'envoyer sur `main` : saisie d'un passage, plan de soins, relevé, sauvegarde et restauration.
