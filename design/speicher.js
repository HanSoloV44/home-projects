/* =========================================================
   Home Projects – gemeinsamer Speicher für alle Apps
   Einbinden aus einer App:  <script src="../../design/speicher.js"></script>

   Warum es diese Datei gibt:
   - Alle Apps liegen unter hansolov44.github.io und teilen sich
     deshalb EINEN Browser-Speicher (localStorage). Jede App bekommt
     hier einen eigenen Namensbereich, damit sich nichts mischt.
   - Die Daten bekommen eine Versionsnummer. Ändert sich ihr Aufbau,
     kann die App alte Daten umwandeln, statt sie zu verlieren.
   - Backup exportieren/importieren als JSON-Datei.

   Beispiel:
     const speicher = erstelleSpeicher("buecher", 1);
     let buecher = speicher.laden([]);       // [] = Startwert, falls leer
     buecher.push({ titel: "Dune" });
     speicher.speichern(buecher);
   ========================================================= */

function erstelleSpeicher(appName, version = 1, umwandeln = null) {
  const schluessel = appName + ":daten";

  // Liest die gespeicherten Daten. Gibt "standard" zurück, wenn noch nichts da ist.
  // "umwandeln(daten, alteVersion)" wird aufgerufen, wenn die Daten älter sind.
  function laden(standard) {
    try {
      const roh = localStorage.getItem(schluessel);
      if (roh === null) return standard;
      const paket = JSON.parse(roh);
      let daten = paket.daten;
      if (paket.version < version && typeof umwandeln === "function") {
        daten = umwandeln(daten, paket.version);
        speichern(daten); // gleich im neuen Format sichern
      }
      return daten ?? standard;
    } catch (fehler) {
      console.error("[speicher] Laden fehlgeschlagen:", fehler);
      return standard;
    }
  }

  // Speichert die Daten zusammen mit Version und Zeitstempel.
  function speichern(daten) {
    try {
      const paket = { version, gespeichert: new Date().toISOString(), daten };
      localStorage.setItem(schluessel, JSON.stringify(paket));
      return true;
    } catch (fehler) {
      console.error("[speicher] Speichern fehlgeschlagen:", fehler);
      alert("Speichern hat nicht geklappt. Bitte ein Backup exportieren.");
      return false;
    }
  }

  // Erstellt eine Backup-Datei. Auf dem iPhone öffnet sich das Teilen-Menü
  // (z. B. „In Dateien sichern“). Sonst wird die Datei heruntergeladen.
  async function backupExportieren(daten) {
    const datum = new Date().toISOString().slice(0, 10);
    const inhalt = JSON.stringify(
      { app: appName, version, exportiert: new Date().toISOString(), daten },
      null, 2
    );
    const datei = new File([inhalt], `${appName}-backup-${datum}.json`, {
      type: "application/json",
    });

    if (navigator.canShare && navigator.canShare({ files: [datei] })) {
      try {
        await navigator.share({ files: [datei], title: `${appName} Backup` });
        return;
      } catch (fehler) {
        if (fehler.name === "AbortError") return; // Nutzer hat abgebrochen
      }
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(datei);
    link.download = datei.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }

  // Liest eine Backup-Datei ein und gibt die Daten zurück.
  // Prüft, ob das Backup wirklich zu dieser App gehört.
  async function backupImportieren(datei) {
    const text = await datei.text();
    const paket = JSON.parse(text);
    if (paket.app !== appName) {
      throw new Error(`Dieses Backup gehört zu „${paket.app}“, nicht zu „${appName}“.`);
    }
    let daten = paket.daten;
    if (paket.version < version && typeof umwandeln === "function") {
      daten = umwandeln(daten, paket.version);
    }
    return daten;
  }

  return { laden, speichern, backupExportieren, backupImportieren, version };
}
