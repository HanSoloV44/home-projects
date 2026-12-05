# Bücher – meine digitale Bibliothek

**Link:** https://hansolov44.github.io/home-projects/buecher/app/

## Was die App kann
- Bücher über Open Library suchen (Titel, Autor oder ISBN) und mit Cover hinzufügen; je 10 Treffer, „Weitere Treffer laden“, Treffer schließen
- Bücher von Hand eintragen, löschen; Warnung bei doppelten Büchern
- Backup exportieren/importieren
- (geplant) Status: Merkliste, lese ich gerade, gelesen
- (geplant) Sterne, Lesedatum, Schlagwörter, Notiz
- (geplant) Regal-Ansicht und Cover-Übersicht, Suche, Filter, Sortierung

## Stand
<!-- Wird am Ende jeder Sitzung aktualisiert -->
- Version: 0.2 (Schritt 2 von 7)
- Zuletzt bearbeitet: 2026-12-05
- Was fertig ist: Papier-Design Variante B (hell + dunkel), Suche über Open Library mit Cover, weitere Treffer laden, Treffer schließen, von Hand eintragen (aufklappbar), Liste mit Mini-Cover (ohne Cover: Buchrücken), Löschen, Doppelt-Warnung, Backup. Datenformat Version 1 mit allen Steckbrief-Feldern.

## Nächste Schritte
- [ ] Schritt 2 hochladen (Commit + Push) und auf dem iPhone testen (Suche, Cover, ISBN)
- [ ] Schritt 3: Status, Sterne, Lesedatum, Schlagwörter, Notiz, Bearbeiten
- [ ] Schritt 4: Cover-Übersicht

## Daten
- Speicherort: auf dem Gerät (localStorage), Namensbereich `buecher`
- Cover werden nur als Adresse gespeichert (Open Library), nicht als Bild. Offline erscheint statt Cover der Buchrücken.
- Backup: Knopf „Backup exportieren“ in der App

## Dateien
- `app/` – die Website (öffentlich)
- `plan/` – Steckbrief und Notizen (privat)
