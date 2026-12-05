# Bücher – meine digitale Bibliothek

**Link:** https://hansolov44.github.io/home-projects/buecher/app/

## Was die App kann
- Bücher über Open Library suchen (Titel, Autor oder ISBN); je 10 Treffer, „Weitere Treffer laden“, Treffer schließen
- „+“ oder „Von Hand eintragen“ öffnet das Bearbeiten-Fenster: Status (Merkliste / Lese ich / Gelesen), Sterne 0–5 oder ohne, Begonnen/Beendet, Schlagwörter, Notiz
- Tippen auf ein Buch: bearbeiten oder löschen; Warnung bei doppelten Büchern
- Backup exportieren/importieren
- (geplant) Cover-Übersicht, Regal-Ansicht, Suche/Filter/Sortierung in der Bibliothek

## Stand
<!-- Wird am Ende jeder Sitzung aktualisiert -->
- Version: 0.3 (Schritt 3 von 7)
- Zuletzt bearbeitet: 2026-12-05
- Was fertig ist: Schritte 0–3. Liste zeigt Mini-Cover, Sterne bzw. Status-Schild und Schlagwörter. Datenformat weiterhin Version 1 (keine Umwandlung nötig).

## Nächste Schritte
- [ ] Schritt 3 hochladen (Commit + Push) und auf dem iPhone testen
- [ ] Schritt 4: Cover-Übersicht (Kacheln, Notiz ausklappbar)
- [ ] Vor Schritt 5: 3 abwechslungsreichere Rückenpaletten zur Auswahl zeigen
- [ ] Schritt 5: Regal-Ansicht

## Daten
- Speicherort: auf dem Gerät (localStorage), Namensbereich `buecher`
- Cover werden nur als Adresse gespeichert (Open Library), nicht als Bild. Offline erscheint statt Cover der Buchrücken.
- Backup: Knopf „Backup exportieren“ in der App

## Dateien
- `app/` – die Website (öffentlich)
- `plan/` – Steckbrief und Notizen (privat)
