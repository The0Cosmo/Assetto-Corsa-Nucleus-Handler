# AssettoCorsa4P_USB_PACKAGE

Area dedicata al pacchetto USB di Assetto Corsa per Nucleus Co-op (fino a 4 giocatori).

> Stato: spazio di raccolta predisposto. Il pacchetto originale non è ancora stato caricato in questa cartella, quindi il codice non è stato ancora verificato da questa copia.

## Carica qui il pacchetto

1. Apri questa cartella su GitHub:
   `packages/AssettoCorsa4P_USB_PACKAGE/`
2. Premi **Add file → Upload files**.
3. Carica `AssettoCorsa4P_USB_PACKAGE.zip` oppure, preferibilmente, i file sorgente estratti.
4. Scrivi un messaggio di commit come `Add AssettoCorsa4P USB package for review` e premi **Commit changes**.

Cartella pronta per l'upload: [packages/AssettoCorsa4P_USB_PACKAGE](https://github.com/The0Cosmo/Assetto-Corsa-Nucleus-Handler/tree/main/packages/AssettoCorsa4P_USB_PACKAGE).

## Cosa controlleremo dopo l'upload

- Struttura dell'archivio esterno e del file `.nc`.
- `handler.js`: sintassi JavaScript ES5, valori predefiniti e opzioni mancanti.
- Comportamento di `Game.LauncherExe` e avvio di Content Manager.
- Registrazione e isolamento di tastiere, mouse, XInput e DirectInput.
- Script PowerShell per installare la copertina: percorsi, backup e gestione errori.
- Coerenza tra file sorgenti, copertina, README e pacchetto finale.

## Struttura attesa da verificare

Il pacchetto descritto finora contiene un archivio `.nc` che a sua volta è un archivio ZIP con handler, copertina, script PowerShell e README. La struttura effettiva verrà verificata sul file caricato: non si presume che i nomi o i percorsi interni siano corretti.

## Regole di sicurezza e test

- Non includere token, password, chiavi o dati personali.
- Non includere DLL Steam sostitutive, patch DRM o emulatori Steam.
- Non considerare il pacchetto funzionante solo perché l'archivio si apre o la sintassi è valida.
- Prima prova con un giocatore, poi due; passa a quattro solo dopo aver verificato avvio, server LAN e isolamento degli input.

## Rapporto di verifica

Dopo l'upload aggiungeremo qui:
- versione e hash del pacchetto analizzato;
- controlli statici e simulazioni eseguite;
- problemi trovati e correzioni;
- esiti dei test reali su Windows/Nucleus Co-op.

I test reali non saranno dichiarati superati finché non saranno eseguiti sul PC con Nucleus Co-op e Assetto Corsa.
