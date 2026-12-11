# Λογοτόπια – ιστοσελίδα

Στατικό site (σκέτα HTML, CSS και λίγη JavaScript) για το κέντρο λόγου και ανάπτυξης Λογοτόπια στην Ερέτρια.
Δεν χρειάζεται build ούτε βάση δεδομένων.

> **Δοκιμαστική έκδοση.** Τα ονόματα, το τηλέφωνο, η διεύθυνση και το email είναι τυχαία.
> Όλες οι σελίδες έχουν `noindex`, ώστε η Google να μην τις εμφανίζει πριν μπουν τα σωστά στοιχεία.

## Τι περιέχει

| Αρχείο | Τι είναι |
|---|---|
| `index.html` | Αρχική σελίδα (υπηρεσίες, πώς δουλεύουμε, ομάδα, επικοινωνία με φόρμα) |
| `logotherapeia.html` | Σελίδα λογοθεραπείας |
| `ergotherapeia.html` | Σελίδα εργοθεραπείας |
| `psychologiki-ypostirixi.html` | Σελίδα ψυχολογικής υποστήριξης |
| `syxnes-erotiseis.html` | Συχνές ερωτήσεις |
| `eyxaristoume.html` | Σελίδα «Ευχαριστούμε» μετά την αποστολή της φόρμας |
| `404.html` | Σελίδα για λάθος διεύθυνση |
| `css/style.css` | Όλο το στυλ (χρώματα στην αρχή του αρχείου) |
| `js/main.js` | Το μενού για κινητά |
| `img/` | Εικόνες (εδώ μπαίνουν οι φωτογραφίες) |
| `robots.txt`, `sitemap.xml` | Για τις μηχανές αναζήτησης |
| `netlify.toml` | Ρυθμίσεις για το Netlify |

## Δοκιμή στον υπολογιστή

Άνοιξε το `index.html` με διπλό κλικ. Ή, για να δουλεύουν τα πάντα όπως στον server:

```bash
cd logotopia-site
python3 -m http.server 8000
# και μετά άνοιξε http://localhost:8000
```

## 1. Ανέβασμα στο GitHub

Φτιάξε ένα νέο repository στο github.com (π.χ. `logotopia`). Μπορεί να είναι και private.
Μετά, μέσα στον φάκελο:

```bash
git init
git add .
git commit -m "Πρώτη έκδοση του site"
git branch -M main
git remote add origin https://github.com/ΤΟ-ΟΝΟΜΑ-ΣΟΥ/logotopia.git
git push -u origin main
```

Αν έχεις το GitHub CLI, όλα τα παραπάνω γίνονται με μία εντολή:

```bash
gh repo create logotopia --private --source=. --push
```

## 2. Σύνδεση με το Netlify (αυτόματο ανέβασμα σε κάθε push)

1. Κάνε δωρεάν λογαριασμό στο netlify.com (π.χ. με το GitHub σου).
2. **Add new project → Import an existing project → GitHub** και διάλεξε το repository.
3. Άφησε το **Build command** κενό. Το **Publish directory** το διαβάζει από το `netlify.toml`.
4. **Deploy**. Σε λίγα δευτερόλεπτα το site είναι online σε μια διεύθυνση `κάτι.netlify.app`.
5. **Project configuration → Change project name** → `logotopia` (αν είναι ελεύθερο), ώστε η διεύθυνση να γίνει `logotopia.netlify.app`.

Από εκεί και πέρα:

- Κάθε `git push` στο `main` ενημερώνει αυτόματα το site.
- Αν δουλέψεις σε άλλο branch και ανοίξεις Pull Request, το Netlify φτιάχνει ένα **Deploy Preview** με δικό του σύνδεσμο.
  Έτσι η υπεύθυνη βλέπει μια αλλαγή πριν μπει στο κανονικό site.

### Η φόρμα επικοινωνίας

Η φόρμα στην αρχική είναι έτοιμη για το Netlify Forms.

1. Στο Netlify: **Forms → Enable form detection** και μετά κάνε ένα νέο deploy (ή ένα push).
2. **Forms → Form notifications → Email notification** για να έρχονται τα μηνύματα στο email του κέντρου.

Τα μηνύματα φαίνονται και στο dashboard του Netlify, στην ενότητα Forms.

## Εναλλακτικά: GitHub Pages

Αν δεν θέλεις Netlify: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
Το site θα ανεβαίνει σε κάθε push στη διεύθυνση `ΤΟ-ΟΝΟΜΑ-ΣΟΥ.github.io/logotopia`.
Δύο περιορισμοί:

- Στο δωρεάν πλάνο του GitHub, το Pages δουλεύει μόνο για public repositories.
- Η φόρμα **δεν** στέλνει μηνύματα εκεί (θέλει εξωτερική υπηρεσία φορμών).

## Φωτογραφίες

Βάλε τις φωτογραφίες στον φάκελο `img/` (καλύτερα `.jpg` ή `.webp`, κάτω από 300 KB η καθεμία).
Στα σημεία που λένε «Φωτογραφία…» υπάρχει σχόλιο στο HTML με τον κώδικα που μπαίνει στη θέση τους. Για παράδειγμα:

```html
<img class="hero__photo photo" src="img/xoros.jpg" alt="Ο χώρος της Λογοτόπιας">
```

Γράφε πάντα περιγραφή στο `alt`: τη διαβάζουν οι αναγνώστες οθόνης και η Google.

## Πριν βγει «στον αέρα» με τα πραγματικά στοιχεία

- [ ] Τηλέφωνα, email, διεύθυνση και ωράριο σε **όλες** τις σελίδες. Ψάξε στα αρχεία για `22290 12345`, `690 000 0000`, `info@logotopia-eretria.gr` και `Αρχαίου Θεάτρου`.
- [ ] Ονόματα και ειδικότητες της ομάδας στο `index.html`.
- [ ] Η απάντηση για τον ΕΟΠΥΥ στο `syxnes-erotiseis.html` (είναι κίτρινη).
- [ ] Να διαβάσουν οι θεραπευτές όλα τα κείμενα, ειδικά όσα αφορούν ηλικίες, διάρκεια συνεδρίας και απόρρητο.
- [ ] Φωτογραφίες και χάρτης. Για τον χάρτη: Χάρτες Google → Κοινοποίηση → Ενσωμάτωση χάρτη, και βάλε το `<iframe>` στη θέση του «Χάρτης».
- [ ] Τα στοιχεία μέσα στο `<script type="application/ld+json">` του `index.html` (τα διαβάζει η Google).
- [ ] Αν αλλάξεις κάποια απάντηση στις συχνές ερωτήσεις, άλλαξέ τη και στο `<script type="application/ld+json">` στην αρχή του ίδιου αρχείου.
- [ ] Σβήσε τη γραμμή `<meta name="robots" content="noindex, nofollow">` από τις 5 κύριες σελίδες. Στο `eyxaristoume.html` και στο `404.html` μένει.
- [ ] Βάλε το κανονικό domain στα `robots.txt` και `sitemap.xml`.
- [ ] Σελίδα «Πολιτική απορρήτου» (GDPR), αφού η φόρμα μαζεύει στοιχεία γονέων και παιδιών, και σύνδεσμος προς αυτήν δίπλα στο checkbox της φόρμας.
- [ ] Προαιρετικά: οι γραμματοσειρές να φορτώνουν από το ίδιο το site αντί από τη Google (πιο φιλικό για το GDPR).

## Δικό σας domain (π.χ. logotopia.gr)

Στο Netlify: **Domain management → Add a domain** → `logotopia.gr`.
Το Netlify θα σου δείξει ποιες εγγραφές DNS να βάλεις στον registrar (π.χ. Papaki).
Άλλαξε μόνο αυτές. Μην πειράξεις τις εγγραφές MX, ώστε το email του κέντρου να συνεχίσει να δουλεύει.
Το HTTPS ενεργοποιείται αυτόματα.
