# vision.lab

vision.lab is een zelfstandig educatief project voor het lokaal trainen en testen van een eenvoudige beeldclassifier in de browser.

De tool is geïnspireerd op beeldclassificatietools zoals Google Teachable Machine, maar werkt technisch anders: vision.lab gebruikt MobileNetV2 als voorgetrainde feature extractor en classificeert nieuwe beelden met gewogen k-nearest neighbors (KNN) op basis van opgeslagen voorbeelden.

vision.lab is an independent educational project. It is not affiliated with, endorsed by, or sponsored by Google.

## Wat doet vision.lab?

- verwerkt camerabeelden en uploads lokaal in de browser;
- zet beelden om in embeddings met MobileNetV2;
- slaat embeddings, labels en kleine miniaturen lokaal op;
- voorspelt klassen met gewogen KNN;
- ondersteunt import, export, demo-set, presenter-modus en een lokale QR-code voor het delen van instellingen.

## Starten

vision.lab is een statische webapp. Je kunt het project openen via:

- een lokale webserver, bijvoorbeeld `python3 -m http.server 8000`;
- statische hosting zoals GitHub Pages, Netlify of een schoolwebserver.

Open daarna `index.html` via die server.

Voor cameratoegang is meestal HTTPS of `localhost` nodig.

## Externe dependencies

Bij het laden van de pagina worden onder meer deze bestanden opgehaald:


| Dependency                       | Versie                | Licentie                        |
| -------------------------------- | --------------------- | ------------------------------- |
| TensorFlow.js                    | 4.17.0                | Apache 2.0                      |
| TensorFlow.js Models / MobileNet | 2.1.1                 | Apache 2.0                      |
| qrcode                           | 1.5.4                 | lokaal (`vendor/qrcode.min.js`) |
| MobileNetV2-modelbestanden       | via MobileNet-library | Apache 2.0                      |


Zie `THIRD_PARTY_NOTICES.md` voor meer details.

## Opslag en verwijderen

Trainingsgegevens worden lokaal opgeslagen in `localStorage`, waaronder:

- embeddings;
- labels;
- kleine JPEG-miniaturen;
- modelmetadata.

Gebruikers kunnen deze gegevens verwijderen via **Vernietig alles** in het privacyvenster of door de browseropslag te wissen.

## Privacy

Zie `PRIVACY.md` voor een korte privacyverklaring.

Kort samengevat:

- beeldverwerking en classificatie draaien lokaal in de browser;
- vision.lab uploadt geen camerabeelden of trainingsvoorbeelden naar een eigen server;
- bibliotheken en modelbestanden worden wel via internet geladen;
- de QR-code wordt lokaal gegenereerd.

## Licentie

De code valt onder MIT. Het lesmateriaal — scenario's, opdrachten en de
uitleg op niveau 1–3 — onder CC BY-SA 4.0. Zie [LICENSE](LICENSE) en
[LICENSE-CONTENT.md](LICENSE-CONTENT.md).

## Gebruik van afbeeldingen

Gebruikers moeten zelf controleren of zij voldoende rechten en toestemming hebben op afbeeldingen en camerabeelden die zij uploaden, opnemen of in workshops gebruiken.

