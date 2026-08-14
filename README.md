# vision.lab

vision.lab is an independent educational project for training and testing a simple image classifier in the browser, locally.

It is inspired by tools such as Google Teachable Machine, but the mechanism is different: MobileNetV2 extracts features, and new images are classified with weighted k-nearest neighbors (KNN) against the examples you stored.

vision.lab is an independent educational project. It is not affiliated with, endorsed by, or sponsored by Google.

## What it does

- processes camera frames and uploads locally in the browser
- turns images into embeddings with MobileNetV2
- stores embeddings, labels and small thumbnails locally
- predicts classes with weighted KNN
- supports import, export, a demo set, presenter mode, and a local QR code for sharing settings

## Running it

vision.lab is a static web app. Open it through:

- a local web server, for example `python3 -m http.server`
- static hosting such as GitHub Pages, Netlify, or a school server

Then open `index.html` via that server.

Camera access usually needs HTTPS or `localhost`.

## External dependencies

These files are fetched when the page loads:

| Dependency                       | Version               | Licence                         |
| -------------------------------- | --------------------- | ------------------------------- |
| TensorFlow.js                    | 4.17.0                | Apache 2.0                      |
| TensorFlow.js Models / MobileNet | 2.1.1                 | Apache 2.0                      |
| qrcode                           | 1.5.4                 | bundled (`vendor/qrcode.min.js`) |
| MobileNetV2 model files          | via the MobileNet library | Apache 2.0                  |

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for details.

## Storage and deletion

Training data is stored locally in `localStorage`, including:

- embeddings
- labels
- small JPEG thumbnails
- model metadata

Users can delete this data with **Vernietig alles** in the privacy window, or by clearing the browser storage.

## Privacy

See [PRIVACY.md](PRIVACY.md) for a short privacy statement.

In short:

- image processing and classification run locally in the browser
- vision.lab does not upload camera frames or training examples to its own server
- libraries and model files are loaded from the internet
- the QR code is generated locally

## License

Code is MIT-licensed. Teaching materials — scenarios, exercises and the
level 1–3 explanations — are CC BY-SA 4.0. See [LICENSE](LICENSE) and
[LICENSE-CONTENT.md](LICENSE-CONTENT.md).

## Use of images

Users must check that they have the rights and consent they need for any images or camera footage they upload, record, or use in a workshop.

Vibe coded, deliberately and with a lot of arguing. The design decisions are mine, most of the typing wasn't.
