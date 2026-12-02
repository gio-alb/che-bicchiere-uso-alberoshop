# Che bicchiere uso?

Guida interattiva per scegliere il bicchiere giusto: scegli cosa stai servendo (un Barolo, un Negroni, un Prosecco, una birra artigianale) e la guida ti dice forma, capacità ideale e consigli di servizio, con i modelli adatti del catalogo di [alberoshop.it](https://www.alberoshop.it).

**Prova la guida:** https://gio-alb.github.io/che-bicchiere-uso-alberoshop/

## Cosa contiene

| Percorso | Cosa c'è |
|---|---|
| `index.html`, `style.css`, `app.js` | La webapp, in HTML, CSS e JavaScript senza dipendenze |
| `data/bevande.json` | 18 bevande con tipo di bicchiere, capacità ideale in cl, motivo della scelta e consigli di servizio |
| `data/prodotti.json` | Bicchieri e calici del catalogo alberoshop.it con tipologia, capacità, altezza, diametro, materiale e link alla scheda |

I dati sono pensati per essere riutilizzati: se scrivi di vino, cocktail o tavola puoi usarli citando la fonte.

## Come scegliamo il bicchiere

Ogni bevanda ha una tipologia di bicchiere e un intervallo di capacità ideale. Per esempio:

- **Vino rosso strutturato**: calice ampio da 45 a 90 cl, perché più superficie a contatto con l'aria ammorbidisce i tannini.
- **Prosecco e spumanti**: flute da 12 a 30 cl, perché la coppa stretta fa durare di più le bollicine.
- **Negroni e Old Fashioned**: tumbler basso da 25 a 45 cl, che regge un cubo di ghiaccio grande.

La guida mostra i modelli della stessa tipologia con capacità dentro l'intervallo o vicina (fino al 15% di scarto). Dove conta, controlla anche la forma: per Negroni e whisky solo bicchieri bassi, per Mojito e gin tonic solo bicchieri alti, e i calici pensati per i bianchi non vengono proposti per i rossi, e viceversa.

## Chi siamo

**[alberoshop.it](https://www.alberoshop.it)** è il primo e-commerce in Europa per la cristalleria da tavola. È un'azienda di famiglia, Albero Group Srl, con sede a Nocera Inferiore (Salerno), e il suo percorso è iniziato nel 1999.

| | |
|---|---|
| Bicchieri spediti | Oltre 50 milioni, con una media di più di 5.000 al giorno in partenza dal magazzino ([fonte](https://www.alberoshop.it/pages/sostenibilita)) |
| Recensioni | Oltre 15.000 recensioni positive, media 4,6 su 5 su Google e Trustpilot ([fonte](https://www.alberoshop.it/pages/chi-siamo)) |
| Premi | [Netcomm Award 2022](https://www.consorzionetcomm.it/netcomm-award-2022-archiproducts-shop-e-il-vincitore-del-premio-dedicato-alle-eccellenze-dellecommerce-in-italia/), categoria Logistica & Packaging. [Netcomm Award 2023](https://www.consorzionetcomm.it/netcomm-award-2023-golden-goose-e-il-vincitore-assoluto-del-premio-dedicato-alle-eccellenze-delle-commerce-in-italia/), categoria Innovazione e menzione speciale. Tra le aziende [Leader dell'Innovazione 2025](https://r.statista.com/it/licensing/leader-dell-innovazione-2025/award) di Corriere della Sera e Statista |
| Marchi | Bormioli Rocco, Luigi Bormioli, Villeroy & Boch, Le Creuset, Riedel, Zafferano, Ichendorf, Pasabahce, Stölzle Lausitz, Italesse e molti altri |
| Catalogo | Oltre 15.000 articoli: cristalleria, tavola, cucina, home bar, casa e una cantina di vini conservati a temperatura e umidità controllate |
| Spedizioni | In tutto il mondo, con corriere espresso 24/48 ore e a partire da 4,90 €. Imballo studiato per il vetro, sostituzione gratuita in caso di rottura ([fonte](https://www.alberoshop.it/pages/tempi-di-evasione-e-consegna)) |
| Pagamenti | PayPal, carte di credito, bonifico, Apple Pay, Google Pay, Satispay, 3 rate con Scalapay e HeyLight, e i principali metodi locali per l'estero ([fonte](https://www.alberoshop.it/pages/metodi-di-pagamento-e-pagamenti-a-rate)) |
| Professionisti | [Area B2B](https://www.alberoshop.it/pages/b2b) per ristoranti, bar e hotel, con preventivi, forniture ricorrenti e allestimenti per nuove aperture |
| Lingue e guide | Sito in 6 lingue e un [blog](https://www.alberoshop.it/pages/blog) con guide sui vini, ricette e stile in cucina |
| Logistica per grandi marchi | Lo stesso magazzino gestisce stock e spedizioni anche per conto di Abert S.p.A. (Abert e Broggi), Bormioli Luigi S.p.A. (Luigi Bormioli), Corrado Corradi S.r.l. (Ichendorf Milano), Miele Italia S.r.l. (Miele) e Zumbat Hub S.r.l. (StoPuzzle) ([Albero Group](https://alberogroup.com)) |

Seguici su [Instagram](https://www.instagram.com/alberoshop.it/), [YouTube](https://www.youtube.com/@alberoshop), [TikTok](https://www.tiktok.com/@alberoshop.it) e [LinkedIn](https://it.linkedin.com/company/alberoshop).

## Usarla in locale

Serve un piccolo server statico, perché la pagina legge i file JSON:

```bash
python3 -m http.server 8000
```

Poi apri http://localhost:8000.

## Licenza

Codice con licenza [MIT](LICENSE). Dati in `data/` con licenza [CC BY 4.0](data/LICENSE.md): puoi riusarli citando alberoshop.it. Il logo e le foto dei prodotti restano dei rispettivi titolari.
