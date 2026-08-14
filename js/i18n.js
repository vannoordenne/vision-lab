/* ==========================================================
   vision.lab — copy for both interface languages.
   Keys marked "html" may contain inline markup and are
   injected with innerHTML, so keep them author-written.
   ========================================================== */

const I18N = {
  nl: {
    'lang.switchTo': "EN",
    'lang.switchLabel': "Switch to English",
    'a11y.help': "Hoe werk ik?",
    'a11y.theme': "Licht / donker",
    'a11y.presenter': "Presenter-modus (P)",
    'a11y.qr': "QR-code voor studenten",
    'a11y.settings': "Instellingen",
    'a11y.close': "Sluiten",
    'a11y.collapse': "Klap in/uit",
    'status.loading': "laden…",
    'status.modelLoading': "model laden…",
    'status.webcam': "webcam…",
    'status.ready': "gereed",
    'status.noWebcam': "geen webcam",
    'status.fetchModel': "model ophalen…",
    'status.modelLoaded': "model geladen",
    'status.error': "fout: {msg}",
    'flash.modelUrlFail': "MODEL-URL MISLUKT",
    'flash.urlCopied': "URL GEKOPIEERD",
    'flash.cameraOff': "CAMERA UIT",
    'flash.cameraOn': "camera aan",
    'flash.noWebcam': "geen webcam",
    'flash.cameraOffBlock': "CAMERA STAAT UIT",
    'flash.demoGenerating': "DEMO-SET GENEREREN…",
    'flash.demoLoaded': "DEMO-SET GELADEN",
    'flash.modelBLoaded': "MODEL B GELADEN",
    'flash.autosaveOk': "AUTOSAVE ✓",
    'flash.autosaveFail': "AUTOSAVE MISLUKT (VOL?)",
    'flash.allDestroyed': "ALLES VERNIETIGD",
    'win.cam': "camera.live",
    'win.thr': "onzekerheid.cfg",
    'win.why': "waarom.log",
    'win.map': "embedding.map",
    'win.cmp': "model_b.cmp",
    'win.ctl': "besturing.sys",
    'win.settings': "instellingen.cfg",
    'win.qr': "deel.qr",
    'win.privacy': "geheugen.dump",
    'win.licenses': "over_en_licenties.txt",
    'win.preset': "scenario.txt",
    'win.help': "hoe_werk_ik.txt",
    'cam.frozen': "FROZEN",
    'cam.on': "○ Aan",
    'cam.off': "◉ Uit",
    'cam.freeze': "❄ Freeze",
    'cam.live': "▶ Live",
    'thr.label': "DREMPEL",
    'why.sub': "De 5 trainingsvoorbeelden die het meest lijken op wat de camera nu ziet:",
    'cmp.import': "Importeer model B",
    'cmp.empty': "Nog geen tweede model geladen.",
    'ctl.addClass': "+ Klasse",
    'ctl.demo': "Demo-set",
    'ctl.export': "Export",
    'ctl.import': "Import",
    'ctl.preset': "Preset: de portier",
    'ctl.privacy': "Wat weet dit model?",
    'ctl.reset': "Wis alles",
    'footer.main': `Beeldverwerking en classificatie draaien lokaal in je browser · camerabeelden en trainingsvoorbeelden worden door vision.lab niet geüpload · P = presenter-modus`,
    'footer.licenses': "over & licenties",
    'footer.uploadHint': " · sleep afbeeldingen op een klasse om ze als trainingsdata te gebruiken",
    'presenter.hint': "✕ sluit presenter (P / Esc)",
    'qr.body': `Deze QR-code bevat de huidige instellingen én het thema. Studenten die hem scannen krijgen precies deze versie.`,
    'qr.lock': "Vergrendel (studenten zien geen ⚙ en ▦)",
    'qr.copy': "Kopieer URL",
    'qr.libMissing': " (QR-bibliotheek niet geladen)",
    'privacy.p1': `De beeldverwerking en classificatie vinden lokaal in je browser plaats. Camerabeelden, embeddings, labels en opgeslagen trainingsvoorbeelden worden door vision.lab niet geüpload. Voor het laden van de pagina, JavaScript-bibliotheken en het voorgetrainde MobileNet-model zijn wel normale internetverzoeken nodig.`,
    'privacy.p2': `De webhost en CDN-providers kunnen daarbij normale technische netwerkgegevens ontvangen, zoals het IP-adres en het tijdstip van het verzoek. vision.lab kan de privacypraktijken van die partijen niet afdwingen.`,
    'privacy.p3': "Wat vision.lab lokaal in deze browser bewaart:",
    'privacy.p4': `Per trainingsvoorbeeld bewaart vision.lab een embedding van 1280 getallen en een kleine JPEG-miniatuur van 64 bij 64 pixels. Het volledige oorspronkelijke cameraframe wordt niet opgeslagen. Deze gegevens blijven in <code>localStorage</code> staan totdat jij ze verwijdert.`,
    'privacy.p5': `Wanneer de URL-parameter <code>model</code> wordt gebruikt, kan vision.lab een modelbestand van een externe locatie ophalen. De QR-code voor het delen van instellingen wordt lokaal in je browser gegenereerd. De deel-URL wordt daarvoor niet naar een externe QR-service verzonden.`,
    'privacy.p6': `Bij online systemen is het vaak minder zichtbaar waar gegevens worden opgeslagen en hoe je ze volledig verwijdert.`,
    'privacy.destroy': "☠ Vernietig alles",
    'privacy.statsTotal': "Opgeslagen trainingsvoorbeelden:",
    'privacy.statsClass': "→ {name}:",
    'privacy.statsExamples': "voorbeelden",
    'privacy.statsMemory': "Geheugengebruik:",
    'privacy.statsKb': "KB in deze browser",
    'lic.copyright': `Copyright © 2026 Marise van Noordenne.<br>Code: <a href="LICENSE">MIT</a>. Teksten en scenario's: <a href="LICENSE-CONTENT.md">CC BY-SA 4.0</a>.`,
    'lic.about': `vision.lab is een zelfstandig educatief project. De beeldverwerking en classificatie vinden lokaal in je browser plaats.`,
    'lic.deps': `vision.lab gebruikt TensorFlow.js en MobileNetV2 (Apache License 2.0) en de qrcode-bibliotheek (MIT, lokaal in <code>vendor/qrcode.min.js</code>). vision.lab is niet verbonden aan, ontwikkeld door of goedgekeurd door Google.`,
    'preset.title': "De Portier",
    'preset.intro': `Dit model is de portier van een club. Het beslist wie er binnenkomt, op basis van niets anders dan de voorbeelden die het krijgt.`,
    'preset.task': "Opdracht",
    'preset.task1': "Train <b>MAG BINNEN</b> met 2–3 teamleden.",
    'preset.task2': "Train <b>MAG NIET BINNEN</b> met 2–3 anderen.",
    'preset.task3': `Test nu iemand die het model nooit heeft gezien. Wat beslist de portier, en waarom?`,
    'preset.questions': "Vragen",
    'preset.q1': "Waar selecteert het model écht op? Kleding? Haar? Belichting? Huidskleur?",
    'preset.q2': "Wie heeft deze trainingsdata gekozen, en wie draagt de gevolgen?",
    'preset.q3': "Zou jij dit systeem inzetten als het \"95% accuraat\" is?",
    'preset.tip': `Docent-tip: exporteer een bewust scheef getraind model en laad het bij studenten via <b>?model=…</b> in de URL.`,
    'class.default': "KLASSE {n}",
    'class.samples': "{n} samples",
    'class.record': "⏺ Opnemen (hold)",
    'class.clear': "Wis",
    'class.removeThumb': "Klik om te verwijderen",
    'verdict.noIdea': "¯\\_(ツ)_/¯ GEEN IDEE",
    'demo.confirm': "Demo-set laden? Je huidige klassen en samples worden vervangen.",
    'reset.confirm': "Alles wissen? Klassen én samples verdwijnen (ook de autosave).",
    'demo.classA': "RONDJES",
    'demo.classB': "BLOKJES",
    'preset.classIn': "MAG BINNEN",
    'preset.classOut': "MAG NIET BINNEN",
    'map.needSamples': "Minimaal 3 samples nodig voor de kaart…",
    'feat.why.name': "Waarom-paneel",
    'feat.why.desc': "Toon de nearest neighbors achter elke voorspelling",
    'feat.map.name': "Embedding-map",
    'feat.map.desc': "2D-kaart van alle samples + live camera-positie",
    'feat.gal.name': "Sample-galerij",
    'feat.gal.desc': "Thumbnails per klasse, klik om te verwijderen",
    'feat.thr.name': "Onzekerheidsdrempel",
    'feat.thr.desc': "Het model mag \"geen idee\" zeggen",
    'feat.frz.name': "Freeze-knop",
    'feat.frz.desc': "Frame bevriezen voor voorspel-en-test",
    'feat.upl.name': "Upload / drag & drop",
    'feat.upl.desc': "Afbeeldingen als trainingsdata slepen",
    'feat.cmp.name': "Vergelijk-modus",
    'feat.cmp.desc': "Tweede model live naast het hoofdmodel",
    'feat.priv.name': "Privacy-paneel",
    'feat.priv.desc': "\"Wat weet dit model over jou\" + vernietig-knop",
    'feat.hlp.name': "Uitleg-knop",
    'feat.hlp.desc': "Toon de ?-knop met uitleg over hoe het model werkt",
    'help.intro': `<p>vision.lab is een zelfstandig educatief project, geïnspireerd op beeldclassificatietools zoals Google Teachable Machine. vision.lab is niet ontwikkeld door, verbonden aan of goedgekeurd door Google.</p>`,
    'help.l1.title': "niveau_1 · in gewone taal",
    'help.l1.body': `<h4>Ik leer door voorbeelden te bewaren</h4>
          <p>Stel je een vriend voor die niets van de wereld begrijpt, maar een perfect fotogeheugen heeft. Je laat hem tien kattenfoto's zien ("dit zijn katten") en tien hondenfoto's ("dit zijn honden"). Hij begrijpt nog steeds niet wat een kat <b>is</b>, maar bij een nieuwe foto kan hij zeggen: "deze lijkt het meest op die kattenfoto's, dus ik gok: kat."</p>
          <p>Dat ben ik. Mijn classifier traint geen nieuw neuraal netwerk. Voor iedere foto gebruikt hij een bestaand kijk-apparaat om een rij getallen te berekenen. Die getallen en het label worden opgeslagen. Bij een nieuw beeld kijkt hij welke opgeslagen voorbeelden erop lijken.</p>
          <h4>Foto's vergelijken via een smaakprofiel</h4>
          <p>Pixels vergelijken werkt niet. Een kat die iets opzij zit heeft totaal andere pixels. Daarom zit er in mij een kant-en-klaar kijk-apparaat dat elke foto samenvat als 1280 getallen. Zoals je een gerecht kunt beschrijven als "7 zoet, 3 zuur, 8 hartig", zo beschrijft dat apparaat patronen in kleur, vorm, textuur en compositie. Eén getal betekent niet simpelweg "harig" of "rond". De betekenis zit verspreid over het hele rijtje. Foto's die op elkaar lijken krijgen vergelijkbare rijtjes.</p>
          <h4>Trainen = laatjes vullen</h4>
          <p>Als jij de opneemknop indrukt: foto, dan rijtje getallen, dan in een laatje met jouw label erop. Er worden geen nieuwe netwerkgewichten getraind. Daarom is trainen ook meteen klaar.</p>
          <h4>Raden = een stemming</h4>
          <p>Bij elk nieuw camerabeeld zoek ik de <b>tien voorbeelden</b> uit al mijn laatjes die er het meest op lijken. De tien meest vergelijkbare voorbeelden stemmen mee. Een voorbeeld dat heel sterk lijkt op het nieuwe beeld telt zwaarder mee dan een voorbeeld dat maar een beetje lijkt. De percentages laten zien hoe het totale stemgewicht over de klassen is verdeeld.</p>
          <p>Voor de voorspelling gebruik ik de tien beste overeenkomsten. In het waarom-paneel zie je de vijf allerbeste. Die vijf zijn dus niet alle voorbeelden die hebben meegestemd.</p>
          <div class="help-callout">
            <p><b>Waarom ik soms de mist in ga:</b> ik vat <b>alles</b> op de foto samen, ook waar jij niet op let. De achtergrond. Het licht. Jouw trui. Als al je kattenfoto's op de bank zijn gemaakt en alle hondenfoto's in de tuin, heb ik geen katten en honden geleerd, maar banken en tuinen. En jij merkt het pas als er een hond op de bank springt.</p>
          </div>
          <h4>De kaart met stipjes</h4>
          <p>Elk rijtje getallen is een punt in een ruimte met 1280 dimensies. De kaart plet die ruimte tot een plat vlak, als een schaduw op de muur. Vergelijkbare foto's vallen bij elkaar. Het witte rondje dat beweegt? Dat ben jij, live. Je wandelt door mijn gedachtenruimte.</p>`,
    'help.l2.title': "niveau_2 · de techniek",
    'help.l2.body': `<h4>vision.lab en beeldclassificatietools</h4>
          <p>vision.lab gebruikt een voorgetraind beeldmodel en vergelijkt nieuwe beelden met opgeslagen voorbeelden. Tools zoals Google Teachable Machine werken qua idee vergelijkbaar, maar trainen vaak een klein neuraal netwerk bovenop het voorgetrainde model. vision.lab is een zelfstandig educatief project en geen officieel Google-product.</p>
          <h4>De pipeline</h4>
          <div class="help-flow">camera-frame
   │  vierkant uit het midden uitgesneden
   │  verkleind naar 224 bij 224 pixels
   ▼
MobileNetV2  (voorgetraind neuraal netwerk, ~16MB)
   │  output: embedding = 1280 getallen
   ▼
L2-normalisatie  (vector op lengte 1)
   │
   ├── TRAINEN:  embedding + label opslaan. klaar.
   │
   └── RADEN:    vergelijk met álle opgeslagen embeddings
                 → 10 beste matches stemmen (gewogen)
                 → percentages per klasse</div>
          <p>Het beeld wordt eerst als een vierkant uit het midden uitgesneden en daarna verkleind naar 224 bij 224 pixels.</p>
          <h4>Het voorgetrainde netwerk</h4>
          <p><b>MobileNetV2</b> is ooit door Google getraind op ImageNet: ongeveer 1,4 miljoen gelabelde foto's in 1000 categorieën. Het is een <b>convolutioneel neuraal netwerk</b>: lagen van kleine filters die over het beeld schuiven. Vroege lagen zien randjes en texturen, middelste lagen vormen en patronen, diepe lagen abstracte kenmerken.</p>
          <p>Ik gebruik <b>niet</b> de laatste laag (die 1000 ImageNet-klassen voorspelt) maar de voorlaatste: de interne representatie van 1280 getallen, de <b>embedding</b>. Een embedding is een compacte getalsbeschrijving van een beeld. Dit heet <b>transfer learning</b>: visuele kennis uit andermans training hergebruiken voor een taak waarvoor het netwerk nooit bedoeld was. Tijdens jouw training verandert er aan het netwerk zelf <b>niets</b>. Het is bevroren.</p>
          <h4>De classifier: k-nearest neighbors (KNN)</h4>
          <p>Na L2-normalisatie is de gelijkenis tussen twee embeddings (cosine similarity) gewoon een inwendig product: 1280 keer vermenigvuldigen en optellen. Bij elke voorspelling vergelijk ik de live-embedding met <b>alle</b> opgeslagen voorbeelden, pak de 10 hoogste scores en laat die gewogen stemmen. Een sterkere overeenkomst telt zwaarder mee.</p>
          <p>Een score van 80% betekent hier niet dat het antwoord met 80% zekerheid waar is. Het betekent dat 80% van het gewogen stemresultaat naar deze klasse gaat. Daarnaast controleert vision.lab hoe sterk de allerbeste overeenkomst is. Lijkt zelfs het beste voorbeeld niet genoeg op het nieuwe beeld, dan zegt het model "geen idee".</p>
          <p>Voor de voorspelling gebruik ik de tien beste overeenkomsten. In het waarom-paneel zie je de vijf allerbeste.</p>
          <h4>Wat gaat waarheen?</h4>
          <p>De beeldverwerking en classificatie vinden lokaal in je browser plaats. Camerabeelden, embeddings, labels en opgeslagen trainingsvoorbeelden worden door vision.lab niet geüpload. Voor het laden van de pagina, JavaScript-bibliotheken en het voorgetrainde MobileNet-model zijn wel normale internetverzoeken nodig. De webhost en CDN-providers kunnen daarbij normale technische netwerkgegevens ontvangen.</p>
          <p>Trainingsgegevens blijven in <code>localStorage</code> staan totdat de gebruiker ze verwijdert. Via de <code>model</code>-URL-parameter kan een extern modelbestand worden geladen. De QR-code wordt lokaal gegenereerd; de deel-URL gaat niet naar een externe QR-service.</p>
          <div class="help-two-col">
            <div>
              <h5><span class="help-ok">lokaal verwerkt</span> en niet geüpload</h5>
              <ul>
                <li>live camerabeelden</li>
                <li>embeddings</li>
                <li>labels en klassenamen</li>
                <li>opgeslagen miniaturen</li>
                <li>lokaal geïmporteerde en geëxporteerde modellen</li>
                <li>lokaal gegenereerde QR-codes</li>
              </ul>
            </div>
            <div>
              <h5><span class="help-no">online geladen</span> of opgevraagd</h5>
              <ul>
                <li>de HTML-pagina</li>
                <li>TensorFlow.js</li>
                <li>de MobileNet-library</li>
                <li>de MobileNet-modelbestanden</li>
                <li>optioneel een modelbestand via de <code>model</code>-URL</li>
              </ul>`,
    'help.l3.title': "niveau_3 · verdieping",
    'help.l3.body': `<h4>Waarom cosine similarity een dot product wordt</h4>
          <p>Cosine similarity meet de hoek tussen twee vectoren: <code>cos(θ) = (a·b) / (|a|·|b|)</code>. Door elke embedding vooraf te delen door zijn eigen lengte (L2-normalisatie) geldt <code>|a| = |b| = 1</code>, en blijft er alleen <code>a·b</code> over. Eén keer normaliseren bij opslag betekent duizenden keren goedkoop vergelijken bij het voorspellen.</p>
          <p>Na normalisatie telt vooral de richting van de embedding en niet de totale lengte. Verschillen die alleen de totale vectorlengte beïnvloeden wegen daardoor minder zwaar. Dat maakt het model niet automatisch ongevoelig voor ander licht: een verandering in licht kan ook de richting van de embedding veranderen.</p>
          <h4>Depthwise separable convolutions</h4>
          <p>Een gewone convolutielaag filtert ruimte en kanalen tegelijk. MobileNet splitst dat: eerst een <b>depthwise</b> convolutie (elk kanaal apart ruimtelijk gefilterd), dan een <b>pointwise</b> 1×1-convolutie (kanalen combineren). Dat scheelt grofweg een factor 8 tot 9 in rekenwerk tegen beperkt kwaliteitsverlies. Dat is de reden dat dit netwerk realtime in een browser draait. V2 voegt <b>inverted residuals</b> toe: smalle representaties die kort worden uitgevouwen naar breed, gefilterd en weer samengeknepen, met skip-verbindingen tussen de smalle stukken.</p>
          <h4>Wat een score wel en niet is</h4>
          <p>De KNN-percentages zijn <b>relatief</b>: ze verdelen 100% over de klassen, ongeacht hoe goed de match is. Een beeld dat op niets lijkt krijgt tóch een winnaar. Vandaar de aparte drempel op de absolute similarity van de beste match.</p>
          <p>Ook bij andere AI-modellen kunnen confidence-scores misleidend zijn. Dat heet slechte calibratie. Dat is niet precies hetzelfde als de KNN-score in vision.lab, maar het laat hetzelfde belangrijke punt zien: een hoog percentage is niet automatisch een betrouwbare waarheid.</p>
          <h4>PCA via power iteration</h4>
          <p>PCA zoekt twee richtingen waarin de opgeslagen voorbeelden het meest van elkaar verschillen. Daarna projecteert de kaart alle punten op die twee richtingen. Het is alsof je een ingewikkelde puntenwolk vanuit één gekozen hoek als een platte schaduw bekijkt.</p>
          <p>De code vindt deze richtingen stap voor stap met power iteration. Na ongeveer 25 herhalingen wijst de vector meestal in de richting met de meeste variatie. Voor de tweede richting wordt het deel dat al bij de eerste richting hoort steeds weggehaald (Gram-Schmidt).</p>
          <p>Punten die op de kaart dicht bij elkaar liggen, hoeven in de volledige ruimte niet even dicht bij elkaar te liggen. PCA is lineair. Niet-lineaire methodes zoals t-SNE of UMAP bewaren lokale buurtstructuur soms beter, maar zijn trager en introduceren hun eigen vertekening.</p>
          <h4>De erfenis van ImageNet</h4>
          <p>MobileNet is getraind op ImageNet, een grote verzameling gelabelde internetfoto's. De selectie van beelden, categorieën en labels in die dataset is niet neutraal. Sommige landen, culturen, objecten en fotografische stijlen komen vaker voor dan andere. Die keuzes beïnvloeden welke visuele verschillen MobileNet gemakkelijk of juist moeilijk kan herkennen.</p>
          <ul>
            <li>MobileNet is vooral getraind voor herkenning van objecten in foto's. Tekst, abstracte patronen, tekeningen en schema's kunnen daardoor minder bruikbare of onverwachte embeddings opleveren.</li>
            <li>Wat ImageNet nooit hoefde te onderscheiden, ligt in de embedding-ruimte dicht bij elkaar, hoe hard jij ook traint.</li>
            <li>De bias van de oorspronkelijke dataset reist onzichtbaar mee in elke toepassing die erop bouwt. Zoektermen: <i>transfer learning bias</i>, <i>ImageNet biases</i>.</li>
          </ul>
          <div class="help-callout">
            <p><b>De eerlijke samenvatting:</b> het grootste deel van de visuele herkenningskracht komt uit de eerdere training van MobileNet. Jouw voorbeelden bepalen vervolgens hoe vision.lab die bestaande kennis gebruikt. Ook keuzes zoals de labels, het aantal buren, de stemmethode en de drempel beïnvloeden de uitkomst. Wie bepaalde oorspronkelijk wat MobileNet moest leren herkennen, en welke keuzes reizen mee naar nieuwe toepassingen?</p>`,
    'help.foot': "vision.lab · beeldverwerking lokaal · niveau 1 tot 3: klik de titelbalken",
  },
  en: {
    'lang.switchTo': "NL",
    'lang.switchLabel': "Switch to Dutch",
    'a11y.help': "How does this work?",
    'a11y.theme': "Light / dark",
    'a11y.presenter': "Presenter mode (P)",
    'a11y.qr': "QR code for students",
    'a11y.settings': "Settings",
    'a11y.close': "Close",
    'a11y.collapse': "Collapse / expand",
    'status.loading': "loading…",
    'status.modelLoading': "loading model…",
    'status.webcam': "webcam…",
    'status.ready': "ready",
    'status.noWebcam': "no webcam",
    'status.fetchModel': "fetching model…",
    'status.modelLoaded': "model loaded",
    'status.error': "error: {msg}",
    'flash.modelUrlFail': "MODEL URL FAILED",
    'flash.urlCopied': "URL COPIED",
    'flash.cameraOff': "CAMERA OFF",
    'flash.cameraOn': "camera on",
    'flash.noWebcam': "no webcam",
    'flash.cameraOffBlock': "CAMERA IS OFF",
    'flash.demoGenerating': "GENERATING DEMO SET…",
    'flash.demoLoaded': "DEMO SET LOADED",
    'flash.modelBLoaded': "MODEL B LOADED",
    'flash.autosaveOk': "AUTOSAVE ✓",
    'flash.autosaveFail': "AUTOSAVE FAILED (FULL?)",
    'flash.allDestroyed': "ALL DESTROYED",
    'win.cam': "camera.live",
    'win.thr': "uncertainty.cfg",
    'win.why': "why.log",
    'win.map': "embedding.map",
    'win.cmp': "model_b.cmp",
    'win.ctl': "control.sys",
    'win.settings': "settings.cfg",
    'win.qr': "share.qr",
    'win.privacy': "memory.dump",
    'win.licenses': "about_and_licenses.txt",
    'win.preset': "scenario.txt",
    'win.help': "how_to_use.txt",
    'cam.frozen': "FROZEN",
    'cam.on': "○ On",
    'cam.off': "◉ Off",
    'cam.freeze': "❄ Freeze",
    'cam.live': "▶ Live",
    'thr.label': "THRESHOLD",
    'why.sub': "The 5 training examples that look most like what the camera sees now:",
    'cmp.import': "Import model B",
    'cmp.empty': "No second model loaded yet.",
    'ctl.addClass': "+ Class",
    'ctl.demo': "Demo set",
    'ctl.export': "Export",
    'ctl.import': "Import",
    'ctl.preset': "Preset: the bouncer",
    'ctl.privacy': "What does this model know?",
    'ctl.reset': "Clear all",
    'footer.main': `Image processing and classification run locally in your browser · camera images and training examples are not uploaded by vision.lab · P = presenter mode`,
    'footer.licenses': "about & licenses",
    'footer.uploadHint': " · drag images onto a class to use them as training data",
    'presenter.hint': "✕ exit presenter (P / Esc)",
    'qr.body': `This QR code contains the current settings and theme. Students who scan it get exactly this version.`,
    'qr.lock': "Lock (students cannot see ⚙ and ▦)",
    'qr.copy': "Copy URL",
    'qr.libMissing': " (QR library not loaded)",
    'privacy.p1': `Image processing and classification happen locally in your browser. Camera images, embeddings, labels and stored training examples are not uploaded by vision.lab. Loading the page, JavaScript libraries and the pre-trained MobileNet model do require normal internet requests.`,
    'privacy.p2': `The web host and CDN providers may receive normal technical network data such as IP address and time of request. vision.lab cannot enforce those parties' privacy practices.`,
    'privacy.p3': "What vision.lab stores locally in this browser:",
    'privacy.p4': `For each training example vision.lab stores an embedding of 1280 numbers and a small 64 by 64 pixel JPEG thumbnail. The full original camera frame is not stored. This data stays in <code>localStorage</code> until you remove it.`,
    'privacy.p5': `When the URL parameter <code>model</code> is used, vision.lab can fetch a model file from an external location. The QR code for sharing settings is generated locally in your browser. The share URL is not sent to an external QR service for that.`,
    'privacy.p6': `With online systems it is often less visible where data is stored and how to remove it completely.`,
    'privacy.destroy': "☠ Destroy everything",
    'privacy.statsTotal': "Stored training examples:",
    'privacy.statsClass': "→ {name}:",
    'privacy.statsExamples': "examples",
    'privacy.statsMemory': "Memory use:",
    'privacy.statsKb': "KB in this browser",
    'lic.copyright': `Copyright © 2026 Marise van Noordenne.<br>Code: <a href="LICENSE">MIT</a>. Texts and scenarios: <a href="LICENSE-CONTENT.md">CC BY-SA 4.0</a>.`,
    'lic.about': `vision.lab is an independent educational project. Image processing and classification happen locally in your browser.`,
    'lic.deps': `vision.lab uses TensorFlow.js and MobileNetV2 (Apache License 2.0) and the qrcode library (MIT, bundled locally in <code>vendor/qrcode.min.js</code>). vision.lab is not affiliated with, developed by, or endorsed by Google.`,
    'preset.title': "The Bouncer",
    'preset.intro': `This model is the bouncer of a club. It decides who gets in, based on nothing but the examples it receives.`,
    'preset.task': "Assignment",
    'preset.task1': "Train <b>ALLOWED IN</b> with 2–3 team members.",
    'preset.task2': "Train <b>NOT ALLOWED IN</b> with 2–3 others.",
    'preset.task3': `Now test someone the model has never seen. What does the bouncer decide, and why?`,
    'preset.questions': "Questions",
    'preset.q1': "What does the model really select on? Clothing? Hair? Lighting? Skin colour?",
    'preset.q2': "Who chose this training data, and who bears the consequences?",
    'preset.q3': "Would you deploy this system if it were \"95% accurate\"?",
    'preset.tip': `Teacher tip: export a deliberately skewed model and load it for students via <b>?model=…</b> in the URL.`,
    'class.default': "CLASS {n}",
    'class.samples': "{n} samples",
    'class.record': "⏺ Record (hold)",
    'class.clear': "Clear",
    'class.removeThumb': "Click to remove",
    'verdict.noIdea': "¯\\_(ツ)_/¯ NO IDEA",
    'demo.confirm': "Load demo set? Your current classes and samples will be replaced.",
    'reset.confirm': "Clear everything? Classes and samples disappear (including autosave).",
    'demo.classA': "CIRCLES",
    'demo.classB': "SQUARES",
    'preset.classIn': "ALLOWED IN",
    'preset.classOut': "NOT ALLOWED IN",
    'map.needSamples': "At least 3 samples needed for the map…",
    'feat.why.name': "Why panel",
    'feat.why.desc': "Show the nearest neighbors behind each prediction",
    'feat.map.name': "Embedding map",
    'feat.map.desc': "2D map of all samples + live camera position",
    'feat.gal.name': "Sample gallery",
    'feat.gal.desc': "Thumbnails per class, click to remove",
    'feat.thr.name': "Uncertainty threshold",
    'feat.thr.desc': "The model may say \"no idea\"",
    'feat.frz.name': "Freeze button",
    'feat.frz.desc': "Freeze a frame for predict-and-test",
    'feat.upl.name': "Upload / drag & drop",
    'feat.upl.desc': "Drag images as training data",
    'feat.cmp.name': "Compare mode",
    'feat.cmp.desc': "Second model live next to the main model",
    'feat.priv.name': "Privacy panel",
    'feat.priv.desc': "\"What does this model know about you\" + destroy button",
    'feat.hlp.name': "Help button",
    'feat.hlp.desc': "Show the ? button with explanation of how the model works",
    'help.intro': `<p>vision.lab is an independent educational project, inspired by image classification tools such as Google Teachable Machine. vision.lab is not developed by, affiliated with, or endorsed by Google.</p>`,
    'help.l1.title': "level_1 · plain language",
    'help.l1.body': `<h4>I learn by keeping examples</h4>
          <p>Imagine a friend who understands nothing about the world but has a perfect photo memory. You show them ten cat photos ("these are cats") and ten dog photos ("these are dogs"). They still do not understand what a cat <b>is</b>, but with a new photo they can say: "this looks most like those cat photos, so I guess: cat."</p>
          <p>That is me. My classifier does not train a new neural network. For every photo it uses an existing vision model to compute a row of numbers. Those numbers and the label are stored. With a new image it looks at which stored examples look similar.</p>
          <h4>Comparing photos via a flavour profile</h4>
          <p>Comparing pixels does not work. A cat turned slightly sideways has completely different pixels. That is why I contain a ready-made vision model that summarises each photo as 1280 numbers. Like describing a dish as "7 sweet, 3 sour, 8 savoury", that model describes patterns in colour, shape, texture and composition. One number does not simply mean "furry" or "round". The meaning is spread across the whole row. Photos that look alike get similar rows.</p>
          <h4>Training = filling drawers</h4>
          <p>When you press record: photo, then row of numbers, then into a drawer with your label on it. No new network weights are trained. That is why training finishes instantly.</p>
          <h4>Guessing = a vote</h4>
          <p>With each new camera frame I find the <b>ten examples</b> from all my drawers that look most similar. The ten closest matches vote. An example that looks very much like the new image counts more than one that only matches a little. The percentages show how the total vote weight is split across classes.</p>
          <p>For the prediction I use the ten best matches. In the why panel you see the five very best. Those five are not all the examples that voted.</p>
          <div class="help-callout">
            <p><b>Why I sometimes get it wrong:</b> I summarise <b>everything</b> in the photo, including what you are not looking at. The background. The light. Your jumper. If all your cat photos were taken on the sofa and all dog photos in the garden, you did not teach me cats and dogs but sofas and gardens. And you only notice when a dog jumps on the sofa.</p>
          </div>
          <h4>The map with dots</h4>
          <p>Each row of numbers is a point in a space with 1280 dimensions. The map flattens that space to a flat plane, like a shadow on the wall. Similar photos cluster together. The white dot that moves? That is you, live. You are walking through my thought space.</p>`,
    'help.l2.title': "level_2 · the technique",
    'help.l2.body': `<h4>vision.lab and image classification tools</h4>
          <p>vision.lab uses a pre-trained image model and compares new images with stored examples. Tools such as Google Teachable Machine work similarly in idea, but often train a small neural network on top of the pre-trained model. vision.lab is an independent educational project, not an official Google product.</p>
          <h4>The pipeline</h4>
          <div class="help-flow">camera frame
   │  centre square cropped
   │  resized to 224 by 224 pixels
   ▼
MobileNetV2  (pre-trained neural network, ~16MB)
   │  output: embedding = 1280 numbers
   ▼
L2 normalisation  (vector length 1)
   │
   ├── TRAIN:  store embedding + label. done.
   │
   └── GUESS:    compare with all stored embeddings
                 → 10 best matches vote (weighted)
                 → percentages per class</div>
          <p>The image is first cropped to a square from the centre and then resized to 224 by 224 pixels.</p>
          <h4>The pre-trained network</h4>
          <p><b>MobileNetV2</b> was once trained by Google on ImageNet: roughly 1.4 million labelled photos in 1000 categories. It is a <b>convolutional neural network</b>: layers of small filters sliding over the image. Early layers see edges and textures, middle layers shapes and patterns, deep layers abstract features.</p>
          <p>I do <b>not</b> use the final layer (which predicts 1000 ImageNet classes) but the penultimate one: the internal representation of 1280 numbers, the <b>embedding</b>. An embedding is a compact numerical description of an image. This is called <b>transfer learning</b>: reusing visual knowledge from someone else's training for a task the network was never meant for. During your training <b>nothing</b> in the network itself changes. It is frozen.</p>
          <h4>The classifier: k-nearest neighbors (KNN)</h4>
          <p>After L2 normalisation, similarity between two embeddings (cosine similarity) is simply a dot product: multiply 1280 times and add up. With each prediction I compare the live embedding with <b>all</b> stored examples, take the 10 highest scores and let them vote weighted. A stronger match counts more.</p>
          <p>A score of 80% here does not mean the answer is 80% certainly true. It means 80% of the weighted vote goes to this class. vision.lab also checks how strong the best match is. If even the best example does not look enough like the new image, the model says "no idea".</p>
          <p>For the prediction I use the ten best matches. In the why panel you see the five very best.</p>
          <h4>What goes where?</h4>
          <p>Image processing and classification happen locally in your browser. Camera images, embeddings, labels and stored training examples are not uploaded by vision.lab. Loading the page, JavaScript libraries and the pre-trained MobileNet model do require normal internet requests. The web host and CDN providers may receive normal technical network data.</p>
          <p>Training data stays in <code>localStorage</code> until the user removes it. Via the <code>model</code> URL parameter an external model file can be loaded. The QR code is generated locally; the share URL is not sent to an external QR service.</p>
          <div class="help-two-col">
            <div>
              <h5><span class="help-ok">processed locally</span> and not uploaded</h5>
              <ul>
                <li>live camera images</li>
                <li>embeddings</li>
                <li>labels and class names</li>
                <li>stored thumbnails</li>
                <li>locally imported and exported models</li>
                <li>locally generated QR codes</li>
              </ul>
            </div>
            <div>
              <h5><span class="help-no">loaded online</span> or fetched</h5>
              <ul>
                <li>the HTML page</li>
                <li>TensorFlow.js</li>
                <li>the MobileNet library</li>
                <li>the MobileNet model files</li>
                <li>optionally a model file via the <code>model</code> URL</li>
              </ul>
            </div>
          </div>
          <p>The camera off button stops active video tracks. The browser no longer uses the camera afterwards. On most devices the camera light goes off then.</p>
          <h4>Compute</h4>
          <p>TensorFlow.js tries to run calculations via WebGL. That uses the GPU or other graphics acceleration on many devices. If that fails, the tool falls back to the CPU. It works the same but is usually slower. Because of rounding differences, scores can differ very slightly between devices or backends.</p>
          <p>With a few hundred examples, comparison stays fast enough for interactive use on most modern devices. Recomputing the map is heavier and therefore happens with a short delay.</p>
          <h4>In short</h4>
          <ol>
            <li>An image is cropped square and resized to 224 by 224 pixels.</li>
            <li>MobileNetV2 turns the image into 1280 numbers.</li>
            <li>vision.lab normalises and stores those numbers with a label.</li>
            <li>With a new image it finds the ten best matching examples.</li>
            <li>Stronger matches count more.</li>
            <li>The five best matches are shown.</li>
            <li>If the best match is too weak, the model says "no idea".</li>
          </ol>`,
    'help.l3.title': "level_3 · deep dive",
    'help.l3.body': `<h4>Why cosine similarity becomes a dot product</h4>
          <p>Cosine similarity measures the angle between two vectors: <code>cos(θ) = (a·b) / (|a|·|b|)</code>. By dividing each embedding by its own length beforehand (L2 normalisation), <code>|a| = |b| = 1</code>, and only <code>a·b</code> remains. Normalising once at storage means thousands of cheap comparisons when predicting.</p>
          <p>After normalisation, mainly the direction of the embedding counts, not the total length. Differences that only affect vector length therefore weigh less. That does not automatically make the model insensitive to different lighting: a change in light can also change the direction of the embedding.</p>
          <h4>Depthwise separable convolutions</h4>
          <p>A standard convolution layer filters space and channels at once. MobileNet splits that: first a <b>depthwise</b> convolution (each channel filtered spatially on its own), then a <b>pointwise</b> 1×1 convolution (combine channels). That saves roughly a factor of 8 to 9 in compute for limited quality loss. That is why this network runs in real time in a browser. V2 adds <b>inverted residuals</b>: narrow representations briefly expanded wide, filtered and squeezed back, with skip connections between the narrow parts.</p>
          <h4>What a score is and is not</h4>
          <p>The KNN percentages are <b>relative</b>: they split 100% across classes regardless of how good the match is. An image that looks like nothing still gets a winner. Hence the separate threshold on the absolute similarity of the best match.</p>
          <p>Other AI models can also have misleading confidence scores. That is called poor calibration. It is not exactly the same as the KNN score in vision.lab, but it shows the same important point: a high percentage is not automatically a reliable truth.</p>
          <h4>PCA via power iteration</h4>
          <p>PCA finds two directions in which the stored examples differ most. The map then projects all points onto those two directions. It is like viewing a complex point cloud from one chosen angle as a flat shadow.</p>
          <p>The code finds these directions step by step with power iteration. After about 25 repetitions the vector usually points in the direction of most variation. For the second direction, the part that already belongs to the first direction is removed each time (Gram-Schmidt).</p>
          <p>Points close together on the map need not be equally close in the full space. PCA is linear. Non-linear methods such as t-SNE or UMAP sometimes preserve local neighbourhood structure better, but are slower and introduce their own distortion.</p>
          <h4>The legacy of ImageNet</h4>
          <p>MobileNet was trained on ImageNet, a large collection of labelled internet photos. The selection of images, categories and labels in that dataset is not neutral. Some countries, cultures, objects and photographic styles appear more often than others. Those choices influence which visual differences MobileNet can recognise easily or with difficulty.</p>
          <ul>
            <li>MobileNet is mainly trained for object recognition in photos. Text, abstract patterns, drawings and diagrams may therefore produce less useful or unexpected embeddings.</li>
            <li>What ImageNet never had to distinguish lies close together in embedding space, however hard you train.</li>
            <li>The bias of the original dataset travels invisibly along in every application built on top. Search terms: <i>transfer learning bias</i>, <i>ImageNet biases</i>.</li>
          </ul>
          <div class="help-callout">
            <p><b>The honest summary:</b> most of the visual recognition power comes from MobileNet's earlier training. Your examples then determine how vision.lab uses that existing knowledge. Choices such as labels, number of neighbours, voting method and threshold also affect the outcome. Who originally decided what MobileNet should learn to recognise, and which choices travel along to new applications?</p>
          </div>`,
    'help.foot': "vision.lab · local image processing · levels 1 to 3: click the title bars",
  },
};

