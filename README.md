# integraimmobilier.ca

Site statique (HTML/CSS/JS) d'Aziz Maghrab, courtier immobilier résidentiel, RE/MAX Vision, Gatineau.

## Pages
- `index.html` : accueil FR (services, à propos, Gatineau vs Ottawa, évaluation, contact)
- `proprietes.html` : propriétés à vendre (lit `assets/listings.json` + lien vers RE/MAX)
- `confidentialite.html` : politique Loi 25
- `en/` : version anglaise

## À compléter
1. **Formulaires** : remplacer `VOTRE_ID` (5 endroits) par l'identifiant Formspree.
2. **Photo** : ajouter `assets/aziz.jpg` et décommenter la balise dans `index.html`.
3. **Propriétés** : ajouter les inscriptions dans `assets/listings.json` :
   `{"ville":"Gatineau","adresse":"...","prix":"449 900 $","type":"Maison","type_en":"House","chambres":3,"sdb":2,"photo":"https://...","lien":"https://..."}`

## Domaines
- Principal : `integraimmobilier.ca` (fichier `CNAME`, GitHub Pages)
- `integraimmobilier.com` : redirection 301 vers le .ca chez le registraire
