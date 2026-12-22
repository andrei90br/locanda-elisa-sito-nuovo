# Archivio del vecchio sito www.locandaelisa.it

Copia del sito **www.locandaelisa.it** (WordPress + Elementor + WPML, ospitato su SiteGround) così com'era il **22 dicembre 2026**, salvata per poterla consultare o riusare in futuro.

Questa cartella **non viene pubblicata** su garnidellalocanda.it: il build (`build.mjs`) copia solo `src/`, quindi qui niente finisce sul sito live né viene indicizzato.

## Cosa c'è

- `sito/` – la copia dei file, con la stessa struttura degli indirizzi del vecchio sito:
  - 23 pagine in HTML originale (come le invia il server), in `sito/<pagina>/index.html`:
    - italiano: home, appartamenti-e-camere, camere, appartamenti, il-bistrot, contatti, grazie, privacy-policy, cookie-policy
    - inglese (`sito/en/`): home, accomodations, bedrooms, apartments, the-bistrot, contacts, thank-you
    - tedesco (`sito/de/`): home, unterkunft-im-val-di-sole, zimmer-2 (camere), zimmer (appartamenti), das-bistrot, kontakte, danke
  - le sitemap XML/HTML del sito
  - `sito/wp-content/uploads/` – le immagini e i file caricati usati dalle pagine (220 immagini, tutte le misure trovate)
  - `sito/wp-content/` e `sito/wp-includes/` – CSS, JavaScript e font di tema e plugin
- `testi/` – il testo di ogni pagina in Markdown (un file per pagina e lingua), comodo da leggere o da copiare
- `log-download.txt` – elenco di cosa è stato scaricato; le righe di errore sono servizi esterni (Google Fonts, Google Maps, Analytics, Facebook) o indirizzi non validi, non pagine mancanti

## Note

- Gli HTML puntano ancora agli indirizzi di locandaelisa.it: aprendoli in locale si vedono i testi, ma lo stile e le immagini si caricano solo finché il vecchio sito è online. Le immagini comunque sono tutte qui in `sito/wp-content/uploads/`.
- Non c'è il database di WordPress né il pannello di amministrazione: per una copia completa ripristinabile serve un backup da SiteGround (Site Tools → Sicurezza → Backup), che può fare chi gestisce l'account (agenzia Andrea De Nardin).
- La copia è stata fatta dal browser, perché SiteGround blocca i download automatici con una verifica anti-bot.
