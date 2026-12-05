# Bücher – meine digitale Bibliothek

**Link:** https://hansolov44.github.io/home-projects/buecher/app/

## Was die App kann
- Bücher von Hand eintragen und löschen, Backup
- (geplant) Bücher per Titel/ISBN suchen und mit Cover eintragen
- (geplant) Status: Merkliste, lese ich gerade, gelesen
- (geplant) Sterne, Lesedatum, Schlagwörter, Notiz
- (geplant) Regal-Ansicht und Cover-Übersicht, Suche, Filter, Sortierung

## Stand
<!-- Wird am Ende jeder Sitzung aktualisiert -->
- Version: 0.1 (Schritt 1 von 7)
- Zuletzt bearbeitet: 2026-12-05
- Was fertig ist: Papier-Design Variante B (hell + dunkel, `app/style.css`), Buch von Hand anlegen (Titel, Autor), Liste alphabetisch, Löschen, Speichern, Backup exportieren/importieren. Datenformat enthält schon alle Felder aus dem Steckbrief (Version 1).

## Nächste Schritte
- [ ] Schritt 1 hochladen (Commit + Push) und auf dem iPhone testen, zum Homescreen hinzufügen
- [ ] Schritt 2: Buchsuche über Google Books (Titel/ISBN) mit automatischem Cover
- [ ] Schritt 3: Status, Sterne, Lesedatum, Schlagwörter, Notiz, Bearbeiten

## Daten
- Speicherort: auf dem Gerät (localStorage), Namensbereich `buecher`
- Cover werden nur als Adresse gespeichert, nicht als Bild
- Backup: Knopf „Backup exportieren“ in der App

## Dateien
- `app/` – die Website (öffentlich)
- `plan/` – Steckbrief und Notizen (privat)
