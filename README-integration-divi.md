# Serge Finfe — Maquette de refonte (démo)

Refonte moderne, responsive et compatible WordPress/Divi du site `sergefinfe.be`.

## Structure
```
site-serge-finfe/
├── index.html                      # Accueil
├── presentation.html               # Présentation
├── chauffage.html                  # Chauffage
├── sanitaire-ventilation.html      # Sanitaire + Ventilation + Traitement des eaux (ancres #ventilation #eau)
├── energies-renouvelables.html     # Énergies vertes + Do-it yourself (ancre #diy)
├── contact.html                    # Contact + horaires + carte
└── assets/
    ├── css/style.css               # Design system (variables :root)
    └── js/main.js                  # header sticky, menu hamburger, reveal, formulaire démo
```

## Intégration Divi
- **Couleurs & typo** : tout est centralisé dans `:root` (`assets/css/style.css`). Reporter ces valeurs dans les *Paramètres globaux* Divi (bleu `#0e5a8a`, orange `#f08a1d`, vert `#2f9e6b`).
- **Header / footer** : identiques sur toutes les pages → à reconstruire une fois dans le **Theme Builder** (en-tête + pied de page globaux).
- **Sections** : chaque `<section>` est autonome → un module **Code** Divi par section, ou reconstruction native (lignes/colonnes).
- **Polices** : Poppins (titres) + Inter (texte), via Google Fonts.
- **Icônes** : Font Awesome 6 (CDN) — Divi a son propre set, à remapper si besoin.

## Contenu à valider / remplacer
- **Photos** : images d'illustration (Unsplash) → remplacer par de vraies photos de chantiers/magasin.
- **Chiffres** du bandeau (+25 ans, etc.) : à confirmer.
- **TVA / mentions légales** : à compléter (absentes du site d'origine).
- **Carte** : localisation OpenStreetMap indicative → ajuster l'adresse exacte.
- **Formulaire** : démo `onsubmit` → brancher sur le formulaire WordPress (ex. WPForms / Contact Form 7) + champ « code de sécurité » / captcha.
- **Lien externe** chauffage : `sergefinfe.sechauffermoinscher.be` (présent sur le site d'origine) à réintégrer si toujours actif.

## Coordonnées (reprises du site d'origine)
- Serge Finfe — Chaussée d'Arlon 180, 6840 Hamipré (Neufchâteau)
- Tél : 061 21 43 73 · Fax : 061 21 67 26
- Zone : Neufchâteau, Arlon, Habay, Bastogne, Libramont, Vaux-sur-Sûre
- Depuis 1999 · Agréé Qualiwall (solaire thermique)
