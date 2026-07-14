# Privacyverklaring voor vision.lab

Deze tekst beschrijft, voor zover uit de code van vision.lab blijkt, hoe de tool met gegevens omgaat. De uiteindelijke webhost kan aanvullende gegevens verwerken die vision.lab zelf niet kan afdwingen.

## Wat vision.lab lokaal doet

- Camerabeelden worden lokaal in de browser verwerkt.
- Live camerabeelden worden niet door vision.lab naar een applicatieserver gestuurd.
- De classificatie vindt lokaal plaats met TensorFlow.js en opgeslagen trainingsvoorbeelden.

## Wat vision.lab lokaal opslaat

Per trainingsvoorbeeld bewaart vision.lab:

- een embedding van 1280 getallen;
- een label;
- een kleine JPEG-miniatuur van 64 bij 64 pixels;
- metadata zoals sample-ID en herkomst.

Het volledige oorspronkelijke cameraframe wordt niet opgeslagen.

Deze gegevens worden opgeslagen in `localStorage` in de browser van de gebruiker. Ze blijven daar staan totdat de gebruiker ze verwijdert, bijvoorbeeld met de knop **Vernietig alles** in het privacyvenster of door de browsergegevens te wissen.

## Wat vision.lab niet doet

Voor zover uit de aangeleverde code blijkt, bevat vision.lab geen analytics, advertenties of tracking.

vision.lab uploadt geen camerabeelden, embeddings, labels of opgeslagen miniaturen naar een eigen server.

## Externe verbindingen

Om vision.lab te gebruiken zijn normale internetverzoeken nodig voor:

- de HTML-pagina;
- JavaScript-bibliotheken (TensorFlow.js, MobileNet);
- het voorgetrainde MobileNet-modelbestand.

De QR-codebibliotheek (`vendor/qrcode.min.js`) wordt lokaal meegeleverd en hoeft niet apart van een CDN te worden geladen.

De webhost en CDN-providers kunnen daarbij normale technische netwerkgegevens ontvangen, zoals IP-adres, tijdstip van het verzoek en gevraagde bestandsnamen.

## Model-URL

Wanneer de URL-parameter `model` wordt gebruikt, kan vision.lab een JSON-modelbestand van een externe locatie ophalen. Welke gegevens daarbij worden verwerkt, hangt af van die externe locatie en de gekozen webhost.

## QR-code

De QR-code voor het delen van instellingen wordt lokaal in de browser gegenereerd met de qrcode-bibliotheek. De deel-URL wordt niet naar een externe QR-service verzonden.

## Verantwoordelijkheid van de gebruiker

Gebruikers moeten zelf controleren of zij voldoende rechten en toestemming hebben voor afbeeldingen en camerabeelden die zij uploaden of opnemen.

Docenten en organisatoren moeten zelf de privacyvoorwaarden van hun gekozen webhost controleren.
