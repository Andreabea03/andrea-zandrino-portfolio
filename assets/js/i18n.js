/* =========================================================
   Testi bilingui (IT / EN) e contenuti strutturati.
   Per modificare un testo: cerca la chiave qui sotto.
   ========================================================= */
window.I18N = {
  it: {
    skip: "Vai al contenuto",
    "nav.about": "Chi sono", "nav.journey": "Percorso", "nav.thesis": "Tesi",
    "nav.skills": "Competenze", "nav.projects": "Progetti", "nav.contact": "Contatti",

    "hero.typed": "andrea.describe()",
    "hero.lede": "Trasformo testi e dati disordinati in analisi chiare: dalla classificazione di keyword multilingue alla valutazione di documenti societari con gli LLM.",
    "hero.cta1": "Scopri la mia tesi magistrale", "hero.cta2": "Scarica il CV",
    "hero.note": "La tesi: misurare con NLP e LLM la qualità dei report aziendali di due diligence.",
    "hero.live": "k-means in tempo reale", "hero.iter": "iterazione", "hero.inertia": "inerzia",
    "hero.hint": "clicca sul grafico per rigenerare i dati",

    "stats.pdv": "Plans de Vigilance analizzati",
    "stats.ect": "trascrizioni di earnings call",
    "stats.firms": "aziende analizzate",
    "stats.dims": "dimensioni di qualità misurate",

    "about.title": "Chi sono",
    "about.p1": "Sono una <b>data scientist</b> con una formazione in economia e finanza. Mi sono laureata in <b>Data Science and Business Analytics</b> all'Università Bocconi, dopo la triennale in Economia e Finanza all'Università di Bologna e un semestre Erasmus alla Vrije Universiteit Amsterdam.",
    "about.p2": "Lavoro dove si incontrano dati, linguaggio e business: costruisco <b>pipeline Python</b> per pulire e classificare dati testuali, uso <b>NLP e LLM</b> per estrarre segnali dai documenti, e preparo <b>dashboard e report</b> che aiutano a prendere decisioni.",
    "about.p3": "Il mio lavoro unisce analisi statistica, machine learning e natural language processing, con applicazioni in market intelligence, analisi della disclosure aziendale e business analytics.",
    "about.now": "Ora", "about.remote": "Milano, da remoto",
    "about.nowText": "Analizzo i dati di ricerca online nel Food &amp; Beverage per mappare la domanda di prodotti, ingredienti e gusti sui mercati internazionali.",
    "about.langs": "Lingue · QCER",

    "journey.title": "Percorso",
    "journey.sub": "Formazione ed esperienze, disegnate come una serie temporale.",
    "journey.chart": "Formazione ed esperienze",
    "journey.edu": "Formazione", "journey.work": "Lavoro", "journey.present": "oggi",

    "thesis.kicker": "Tesi magistrale · Università Bocconi · 2026",
    "thesis.supervisor": "Relatore: Prof. Clément Mazet-Sonilhac",
    "thesis.abstract": "La legge francese sul <i>devoir de vigilance</i> (2017) obbliga le grandi imprese a pubblicare un <b>Plan de Vigilance</b>: come identificano e prevengono i rischi per diritti umani, salute e sicurezza e ambiente lungo tutta la catena del valore. Coprire i temi richiesti, però, dice poco sulla qualità delle informazioni pubblicate. La tesi costruisce un framework riproducibile che misura la qualità della disclosure su <b>sei dimensioni</b>, combinando NLP rule-based e un LLM con retrieval (RAG), e la confronta con ciò che emerge nelle earnings call.",
    "thesis.pdf": "Leggi la tesi (PDF)", "thesis.code": "Codice su GitHub ↗",

    "t1.title": "La pipeline",
    "t1.text": "Le misure osservabili direttamente nel testo sono calcolate con metodi rule-based e trasparenti. L'LLM interviene solo dove serve interpretare il contesto: capire se un «audit» è una procedura reale o una promessa generica.",
    "p.a.k": "Corpus", "p.a.t": "869 Plans de Vigilance", "p.a.d": "176 aziende · 2018–2025",
    "p.b.t": "PDF → testo", "p.b.d": "pulizia, normalizzazione, frasi e chunk",
    "p.c1.k": "NLP rule-based", "p.c1.d": "dizionari, TF-IDF, n-gram, leggibilità",
    "p.c2.d": "temperatura 0, output JSON, run ripetuti",
    "p.d.t": "6 punteggi per firm-year", "p.d.d": "+ evidenze testuali tracciabili",

    "t2.title": "Sei dimensioni di qualità",
    "t2.text": "Invece di un unico punteggio, la qualità è trattata come un costrutto multidimensionale. Ogni misura cattura un aspetto diverso del modo in cui un'azienda racconta la propria vigilanza.",
    "t2.note": "Barra = intervallo P25–P75 · linea = mediana · punto = media. Actionability e Hedging: n = 752 documenti con punteggi stabili su run ripetuti.",
    "m.better.up": "↑ meglio", "m.better.down": "↓ meglio",
    "m.mean": "media", "m.median": "mediana",
    "m.rule": "rule-based", "m.llm": "LLM + RAG",

    "t3.title": "La copertura legale è quasi satura",
    "t3.text": "La Completeness ha media <b>0,933</b> e mediana <b>1</b>: quasi tutti i piani coprono formalmente i cinque pilastri richiesti dalla legge. Ma rispettare la struttura non dice nulla su <i>come</i> i temi sono trattati: è nelle altre dimensioni che i documenti si separano.",
    "t3.chart": "Documenti in cui ciascun pilastro obbligatorio è rilevato (n = 869)",

    "t4.title": "Correlate, ma non ridondanti",
    "t4.text": "La relazione più forte è tra <b>Actionability e Hedging</b> (ρ = −0,63): più evidenza operativa, meno linguaggio cauto. Quasi tutte le altre coppie sono deboli, e la Completeness dice poco sulle altre misure. Nessuna dimensione può sostituire le altre.",
    "t4.chart": "Correlazioni di Spearman tra le sei misure",

    "t5.title": "Poco visibile agli investitori",
    "t5.text": "Su <b>2.177 trascrizioni</b> di earnings call (98 aziende), solo l'<b>1,7%</b> cita esplicitamente il dovere di vigilanza. I temi arrivano agli investitori soprattutto come rischio ESG generico, con un picco nel 2020. E la visibilità nelle call è solo debolmente legata alla qualità del piano (|ρ| ≤ 0,12).",
    "t5.chartA": "Trascrizioni con menzioni legate alla vigilanza",
    "t5.chartB": "Firm-year con almeno una menzione nelle call, per anno",
    "t5.noteB": "Quota sui documenti PdV dell'anno. 2025 escluso: solo 7 documenti.",
    "ect.all": "Tutte le trascrizioni", "ect.any": "Almeno una menzione",
    "ect.broad": "Rischio ESG ampio", "ect.strict": "Vigilanza esplicita",
    "ect.ofTotal": "del totale",

    "t6.title": "Il testo, evidenziato",
    "t6.text": "Passaggi reali dai Plans de Vigilance (Appendice C della tesi), annotati con le categorie che il modello cerca. Scegli una dimensione e confronta un esempio alto con uno basso.",
    "mark.hedge": "linguaggio cauto / condizionale", "mark.strong": "impegno vincolante",
    "mark.anchor": "ancora concreta", "mark.action": "azione operativa",
    "tab.hedging": "Hedging", "tab.specificity": "Specificity", "tab.actionability": "Actionability", "tab.mixed": "Profili misti",

    "t7.title": "Cosa emerge",
    "f1.t": "Conformità formale ≠ qualità",
    "f1.d": "I piani convergono sulla struttura richiesta dalla legge, ma restano molto diversi per concretezza, leggibilità, standardizzazione e forza degli impegni.",
    "f2.t": "Nessun miglioramento uniforme",
    "f2.d": "Completezza, specificità e chiarezza crescono nel tempo, ma negli anni più recenti cresce anche il linguaggio standardizzato e le misure semantiche restano stabili.",
    "f3.t": "Due canali diversi",
    "f3.d": "Le earnings call parlano di vigilanza raramente e in modo indiretto: i Plans de Vigilance contengono informazioni che, guardando solo la comunicazione agli investitori, andrebbero perse.",

    "skills.title": "Competenze",
    "skills.sub": "Passa il mouse (o tocca) una competenza per vedere dove l'ho messa in pratica.",
    "skills.soft": ["Gestione del tempo", "Problem solving", "Resistenza allo stress", "Flessibilità"],

    "projects.title": "Progetti",
    "projects.p1.t": "Qualità della due diligence nei Plans de Vigilance",
    "projects.p1.d": "Tesi magistrale: framework NLP + LLM/RAG per misurare la qualità della disclosure di sostenibilità di 176 aziende francesi su sei dimensioni, con il confronto con 2.177 earnings call.",
    "projects.case": "Caso di studio →", "projects.code": "Codice ↗",
    "projects.soonTag": "in lavorazione",
    "projects.soon.t": "Altri progetti in arrivo",
    "projects.soon.d": "Sto riorganizzando notebook, analisi e dashboard: presto li troverai qui.",

    "contact.title": "Parliamo di dati",
    "contact.sub": "Per collaborazioni, opportunità o anche solo per scambiare due idee su dati e NLP.",
    "contact.cvIt": "Curriculum in italiano ↓", "contact.cvEn": "Curriculum in inglese ↓",
    "ui.table": "Mostra tabella", "footer.city": "Milano",
    "cv": "assets/cv/CV_Zandrino_ITA.pdf"
  },

  en: {
    skip: "Skip to content",
    "nav.about": "About", "nav.journey": "Journey", "nav.thesis": "Thesis",
    "nav.skills": "Skills", "nav.projects": "Projects", "nav.contact": "Contact",

    "hero.typed": "andrea.describe()",
    "hero.lede": "I turn messy text and data into clear analysis: from classifying multilingual keywords to assessing corporate disclosures with LLMs.",
    "hero.cta1": "Explore my MSc thesis", "hero.cta2": "Download CV",
    "hero.note": "The thesis: measuring the quality of corporate due-diligence reports with NLP and LLMs.",
    "hero.live": "live k-means", "hero.iter": "iteration", "hero.inertia": "inertia",
    "hero.hint": "click the chart to reseed the data",

    "stats.pdv": "Plans de Vigilance analysed",
    "stats.ect": "earnings-call transcripts",
    "stats.firms": "companies covered",
    "stats.dims": "quality dimensions measured",

    "about.title": "About me",
    "about.p1": "I'm a <b>data scientist</b> with a background in economics and finance. I hold an MSc in <b>Data Science and Business Analytics</b> from Bocconi University, after a BSc in Economics and Finance at the University of Bologna and an Erasmus semester at Vrije Universiteit Amsterdam.",
    "about.p2": "I work where data, language and business meet: I build <b>Python pipelines</b> to clean and classify text data, use <b>NLP and LLMs</b> to extract signal from documents, and design <b>dashboards and reports</b> that support decisions.",
    "about.p3": "My work combines statistical analysis, machine learning and natural language processing, with applications in market intelligence, corporate disclosure analysis and business analytics.",
    "about.now": "Now", "about.remote": "Milan, remote",
    "about.nowText": "I analyse online search data in Food &amp; Beverage to map demand for products, ingredients and flavours across international markets.",
    "about.langs": "Languages · CEFR",

    "journey.title": "Journey",
    "journey.sub": "Education and experience, plotted as a time series.",
    "journey.chart": "Education and experience",
    "journey.edu": "Education", "journey.work": "Work", "journey.present": "today",

    "thesis.kicker": "MSc thesis · Bocconi University · 2026",
    "thesis.supervisor": "Supervisor: Prof. Clément Mazet-Sonilhac",
    "thesis.abstract": "The French <i>Duty of Vigilance</i> law (2017) requires large companies to publish a <b>Plan de Vigilance</b> describing how they identify and prevent risks to human rights, health and safety and the environment across their value chain. Covering the required topics, however, says little about the quality of the information disclosed. The thesis builds a reproducible framework that measures disclosure quality along <b>six dimensions</b>, combining rule-based NLP with a retrieval-augmented LLM (RAG), and compares it with what surfaces in earnings calls.",
    "thesis.pdf": "Read the thesis (PDF)", "thesis.code": "Code on GitHub ↗",

    "t1.title": "The pipeline",
    "t1.text": "Features that can be read directly from the text are computed with transparent rule-based methods. The LLM is used only where context matters: telling whether an “audit” is a real procedure or a generic promise.",
    "p.a.k": "Corpus", "p.a.t": "869 Plans de Vigilance", "p.a.d": "176 companies · 2018–2025",
    "p.b.t": "PDF → text", "p.b.d": "cleaning, normalisation, sentences & chunks",
    "p.c1.k": "Rule-based NLP", "p.c1.d": "dictionaries, TF-IDF, n-grams, readability",
    "p.c2.d": "temperature 0, JSON output, repeated runs",
    "p.d.t": "6 scores per firm-year", "p.d.d": "+ traceable textual evidence",

    "t2.title": "Six quality dimensions",
    "t2.text": "Rather than a single score, quality is treated as a multidimensional construct. Each measure captures a different aspect of how a company reports on its vigilance.",
    "t2.note": "Bar = P25–P75 range · line = median · dot = mean. Actionability and Hedging: n = 752 documents with stable scores across repeated runs.",
    "m.better.up": "↑ better", "m.better.down": "↓ better",
    "m.mean": "mean", "m.median": "median",
    "m.rule": "rule-based", "m.llm": "LLM + RAG",

    "t3.title": "Legal coverage is nearly saturated",
    "t3.text": "Completeness has a mean of <b>0.933</b> and a median of <b>1</b>: almost every plan formally covers the five pillars required by law. But following the structure says nothing about <i>how</i> topics are addressed: documents separate along the other dimensions.",
    "t3.chart": "Documents where each mandatory pillar is detected (n = 869)",

    "t4.title": "Related, but not redundant",
    "t4.text": "The strongest relationship is between <b>Actionability and Hedging</b> (ρ = −0.63): more operational evidence, less cautious language. Most other pairs are weak, and Completeness says little about the rest. No dimension can stand in for the others.",
    "t4.chart": "Spearman correlations across the six measures",

    "t5.title": "Barely visible to investors",
    "t5.text": "Across <b>2,177 earnings-call transcripts</b> (98 companies), only <b>1.7%</b> explicitly mention the duty of vigilance. The issues reach investors mostly as generic ESG risk, peaking in 2020. And call visibility is only weakly related to plan quality (|ρ| ≤ 0.12).",
    "t5.chartA": "Transcripts with vigilance-related mentions",
    "t5.chartB": "Firm-years with at least one mention in calls, by year",
    "t5.noteB": "Share of that year's PdV documents. 2025 excluded: only 7 documents.",
    "ect.all": "All transcripts", "ect.any": "Any retained mention",
    "ect.broad": "Broad ESG-risk", "ect.strict": "Explicit vigilance",
    "ect.ofTotal": "of total",

    "t6.title": "The text, highlighted",
    "t6.text": "Real passages from the Plans de Vigilance (thesis Appendix C), annotated with the categories the model looks for. Pick a dimension and compare a high example with a low one.",
    "mark.hedge": "cautious / conditional language", "mark.strong": "binding commitment",
    "mark.anchor": "concrete anchor", "mark.action": "operational action",
    "tab.hedging": "Hedging", "tab.specificity": "Specificity", "tab.actionability": "Actionability", "tab.mixed": "Mixed profiles",

    "t7.title": "Key findings",
    "f1.t": "Formal compliance ≠ quality",
    "f1.d": "Plans converge on the structure required by law, yet remain very different in concreteness, readability, standardisation and commitment strength.",
    "f2.t": "No uniform improvement",
    "f2.d": "Completeness, specificity and clarity rise over time, but in recent years standardised language rises too, while the semantic measures stay flat.",
    "f3.t": "Two different channels",
    "f3.d": "Earnings calls discuss vigilance rarely and indirectly: Plans de Vigilance hold information that would be missed by looking at investor communication alone.",

    "skills.title": "Skills",
    "skills.sub": "Hover (or tap) a skill to see where I've put it into practice.",
    "skills.soft": ["Time management", "Problem solving", "Stress resistance", "Flexibility"],

    "projects.title": "Projects",
    "projects.p1.t": "Due-diligence quality in Plans de Vigilance",
    "projects.p1.d": "MSc thesis: an NLP + LLM/RAG framework measuring the sustainability-disclosure quality of 176 French companies along six dimensions, compared against 2,177 earnings calls.",
    "projects.case": "Case study →", "projects.code": "Code ↗",
    "projects.soonTag": "in progress",
    "projects.soon.t": "More projects coming",
    "projects.soon.d": "I'm tidying up notebooks, analyses and dashboards: you'll find them here soon.",

    "contact.title": "Let's talk data",
    "contact.sub": "For collaborations, opportunities, or just to swap ideas about data and NLP.",
    "contact.cvIt": "CV in Italian ↓", "contact.cvEn": "CV in English ↓",
    "ui.table": "Show table", "footer.city": "Milan",
    "cv": "assets/cv/CV_Zandrino_ENG.pdf"
  }
};

/* ---------- Contenuti strutturati (bilingui) ---------- */
window.CONTENT = {
  cefr: [
    { lang: { it: "Italiano", en: "Italian" }, level: 7, label: { it: "madrelingua", en: "native" } },
    { lang: { it: "Inglese", en: "English" }, level: 6, label: { it: "C2", en: "C2" } },
    { lang: { it: "Francese", en: "French" }, level: 3, label: { it: "B1", en: "B1" } }
  ],

  // Gantt: date come "AAAA-MM"; end null = in corso
  timeline: [
    { type: "edu", name: { it: "Università di Bologna", en: "University of Bologna" }, place: { it: "Bologna", en: "Bologna" }, start: "2021-09", end: "2024-07", detail: { it: "Laurea triennale in Economia e Finanza (CLEF)", en: "BSc in Economics and Finance (CLEF)" } },
    { type: "edu", name: { it: "Vrije Universiteit (Erasmus)", en: "Vrije Universiteit (Erasmus)" }, place: { it: "Amsterdam", en: "Amsterdam" }, start: "2023-09", end: "2024-02", detail: { it: "Semestre di scambio, programma Erasmus", en: "Exchange semester, Erasmus Programme" } },
    { type: "edu", name: { it: "Università Bocconi", en: "Bocconi University" }, place: { it: "Milano", en: "Milan" }, start: "2024-09", end: "2026-10", detail: { it: "Laurea magistrale in Data Science and Business Analytics", en: "MSc in Data Science and Business Analytics" } },
    { type: "work", name: { it: "Azimut Marketplace", en: "Azimut Marketplace" }, place: { it: "Milano", en: "Milan" }, start: "2024-10", end: "2025-02", detail: { it: "Junior Digital Sales – Stage", en: "Junior Digital Sales Intern" } },
    { type: "work", name: { it: "Vinhood", en: "Vinhood" }, place: { it: "Milano", en: "Milan" }, start: "2025-09", end: "2026-03", detail: { it: "Data Analyst – Stage", en: "Data Analyst Intern" } },
    { type: "work", name: { it: "Marcana Srl", en: "Marcana Srl" }, place: { it: "Milano · da remoto", en: "Milan · remote" }, start: "2026-03", end: null, detail: { it: "Data Scientist & Data Analyst Junior", en: "Junior Data Scientist & Data Analyst" } }
  ],

  experience: [
    {
      role: { it: "Data Scientist & Data Analyst Junior", en: "Junior Data Scientist & Data Analyst" },
      org: "Marcana Srl", place: { it: "Milano · da remoto", en: "Milan · remote" },
      dates: { it: "Mar 2026 – oggi", en: "Mar 2026 – present" }, current: true,
      tags: ["Python", "NLP", "Market research", "Business intelligence", "Search data", "Taxonomies", "Reporting"],
      bullets: {
        it: ["Analisi dei dati di ricerca online nel Food &amp; Beverage: domanda per categorie, ingredienti, gusti e occasioni di consumo nei mercati internazionali.",
             "Pipeline <b>Python e NLP</b> per pulire, deduplicare e classificare keyword multilingue, mapparle su tassonomie di prodotto e aggregare i volumi.",
             "Report di <b>ricerca di mercato e business intelligence</b> su preferenze, trend e posizionamento competitivo per innovazione di prodotto ed espansione internazionale."],
        en: ["Analyse online search data in Food &amp; Beverage: demand for categories, ingredients, flavours and consumption occasions across international markets.",
             "Build <b>Python and NLP</b> workflows to clean, deduplicate and classify multilingual keywords, map them to product taxonomies and aggregate volumes.",
             "Prepare <b>market research and business intelligence</b> reports on preferences, trends and competitive positioning for product innovation and international expansion."]
      }
    },
    {
      role: { it: "Data Analyst – Stage", en: "Data Analyst Intern" },
      org: "Vinhood", place: { it: "Milano", en: "Milan" },
      dates: { it: "Set 2025 – Mar 2026", en: "Sep 2025 – Mar 2026" },
      tags: ["Power BI", "BERT", "LLM", "Semrush", "CRM"],
      bullets: {
        it: ["Dashboard di business intelligence in <b>Power BI</b> per le performance di marketing e lead.",
             "Modelli di <b>segmentazione dei lead basati su AI</b> e uso di <b>LLM e BERT</b> per classificare testi di clienti e marketing.",
             "Pipeline dati CRM, automazione dei flussi, analisi keyword con Semrush e quiz interattivi per il sito."],
        en: ["Business-intelligence dashboards in <b>Power BI</b> tracking marketing and lead performance.",
             "<b>AI-based lead segmentation</b> models and <b>LLMs and BERT</b> for classifying customer and marketing text.",
             "CRM data pipelines, workflow automation, Semrush keyword analysis and interactive quizzes for the website."]
      }
    },
    {
      role: { it: "Junior Digital Sales – Stage", en: "Junior Digital Sales Intern" },
      org: "Azimut Marketplace", place: { it: "Milano", en: "Milan" },
      dates: { it: "Ott 2024 – Feb 2025", en: "Oct 2024 – Feb 2025" },
      tags: ["Fintech", "KPI", "CRM"],
      bullets: {
        it: ["Contatto con potenziali clienti per prodotti fintech e nuove opportunità commerciali.",
             "Monitoraggio dei KPI di vendita e gestione delle richieste di assistenza.",
             "Analisi dei profili finanziari dei clienti per proporre i servizi più adatti."],
        en: ["Reached out to prospective clients for fintech products and new business opportunities.",
             "Monitored sales KPIs and handled customer-support requests.",
             "Analysed clients' financial profiles to recommend suitable services."]
      }
    }
  ],

  // Tesi, Tabella 3
  metrics: [
    { key: "Completeness", method: "rule", better: "up", min: 0, max: 1, p25: 1.000, med: 1.000, p75: 1.000, mean: 0.933, n: 869, dec: 3,
      desc: { it: "Copertura dei 5 pilastri obbligatori per legge.", en: "Coverage of the 5 legally mandated pillars." } },
    { key: "Specificity", method: "rule", better: "up", min: 0, max: 15, p25: 6.811, med: 8.217, p75: 10.027, mean: 8.789, n: 869, dec: 2,
      desc: { it: "Ancore concrete (numeri, date, entità, audit…) ogni 100 parole.", en: "Concrete anchors (numbers, dates, entities, audits…) per 100 words." } },
    { key: "Clarity", method: "rule", better: "up", min: 0, max: 100, p25: 36.673, med: 42.147, p75: 47.103, mean: 41.964, n: 869, dec: 1,
      desc: { it: "Leggibilità: LIX e indice Flesch–Kandel–Moles francese (0–100).", en: "Readability: LIX and French Flesch–Kandel–Moles index (0–100)." } },
    { key: "Cheap talk", method: "rule", better: "down", min: 0, max: 1, p25: 0.380, med: 0.418, p75: 0.449, mean: 0.409, n: 869, dec: 3,
      desc: { it: "Boilerplate: similarità TF-IDF tra aziende + ripetizioni interne.", en: "Boilerplate: cross-company TF-IDF similarity + internal repetition." } },
    { key: "Actionability", method: "llm", better: "up", min: 0, max: 1, p25: 0.682, med: 0.682, p75: 0.682, mean: 0.664, n: 752, dec: 3,
      desc: { it: "Evidenza di implementazione: audit, controlli, monitoraggio, follow-up.", en: "Evidence of implementation: audits, controls, monitoring, follow-up." } },
    { key: "Hedging", method: "llm", better: "down", min: 0, max: 1, p25: 0.321, med: 0.372, p75: 0.392, mean: 0.400, n: 752, dec: 3,
      desc: { it: "Impegni deboli o condizionali: «mira a», «ove possibile», «progressivamente».", en: "Weak or conditional commitments: “aims to”, “where possible”, “gradually”." } }
  ],

  // Tesi, Tabella 7
  pillars: [
    { name: { it: "Procedure di valutazione", en: "Assessment procedures" }, present: 835, absent: 34 },
    { name: { it: "Mappatura dei rischi", en: "Risk mapping" }, present: 829, absent: 40 },
    { name: { it: "Azioni di mitigazione", en: "Mitigation actions" }, present: 808, absent: 61 },
    { name: { it: "Monitoraggio", en: "Monitoring" }, present: 798, absent: 71 },
    { name: { it: "Meccanismo di allerta", en: "Whistleblowing" }, present: 786, absent: 83 }
  ],

  // Tesi, Tabella 9 (Spearman)
  corrLabels: ["Completeness", "Specificity", "Clarity", "Cheap talk", "Actionability", "Hedging"],
  corr: {
    "Completeness|Specificity": -0.083, "Completeness|Clarity": 0.029, "Completeness|Cheap talk": 0.275,
    "Completeness|Actionability": 0.269, "Completeness|Hedging": -0.101,
    "Specificity|Clarity": 0.342, "Specificity|Cheap talk": -0.064, "Specificity|Actionability": -0.059, "Specificity|Hedging": -0.180,
    "Clarity|Cheap talk": -0.026, "Clarity|Actionability": -0.101, "Clarity|Hedging": 0.065,
    "Cheap talk|Actionability": 0.226, "Cheap talk|Hedging": -0.123,
    "Actionability|Hedging": -0.627
  },

  // Tesi, Tabella 5
  ect: [
    { key: "ect.all", n: 2177, share: 100 },
    { key: "ect.any", n: 356, share: 16.4 },
    { key: "ect.broad", n: 325, share: 14.9 },
    { key: "ect.strict", n: 38, share: 1.7, focus: true }
  ],

  // Tesi, Tabella 10 (quota firm-year PdV con menzioni)
  ectYears: [
    { y: 2018, broad: 15.8, strict: 3.2 },
    { y: 2019, broad: 16.5, strict: 3.5 },
    { y: 2020, broad: 33.3, strict: 0.8 },
    { y: 2021, broad: 27.6, strict: 3.9 },
    { y: 2022, broad: 20.6, strict: 1.6 },
    { y: 2023, broad: 17.4, strict: 4.5 },
    { y: 2024, broad: 11.6, strict: 2.0 }
  ],

  /* Citazioni dall'Appendice C. Marcatori: [[h:...]] hedging, [[s:...]] impegno vincolante,
     [[a:...]] ancora concreta, [[o:...]] azione operativa */
  quotes: {
    hedging: [
      { level: "high", company: "Schenker France", year: 2024, score: "Hedging 0.612",
        text: "L’outil intègre, [[h:progressivement]], la nouvelle norme [[a:ISO 14083]].",
        note: { it: "«Progressivement» segnala un'implementazione graduale, non completa: indebolisce l'affermazione nonostante la misura sia concreta.",
                en: "“Progressivement” signals gradual, incomplete implementation, weakening the statement despite a concrete measure." } },
      { level: "low", company: "BNP Paribas", year: 2024, score: "Hedging 0.321",
        text: "La politique PIC définit les règles d’organisation et de conduite qui [[s:doivent être appliquées]] au sein du Groupe tout au long de la relation avec les clients de [[a:BNP Paribas]] et [[s:à tous les stades]] du cycle de vie des produits et services.",
        note: { it: "«Doivent être appliquées» stabilisce un obbligo diretto, non un'intenzione: un impegno forte.",
                en: "“Doivent être appliquées” sets a direct requirement rather than an intention: strong commitment language." } }
    ],
    specificity: [
      { level: "high", company: "Alstom", year: 2023, score: "Specificity 12.05",
        text: "[[a:81%]] des collaborateurs d’[[a:Alstom]] travaillent sur des [[a:sites]] ou des projets [[a:certifiés]], l’objectif pour [[a:2025]] étant d’avoir [[a:100%]] des collaborateurs Alstom sur des [[a:sites certifiés]].",
        note: { it: "Popolazione, copertura attuale, obiettivo quantificato e scadenza: tante ancore concrete in poche parole.",
                en: "Population, current coverage, a quantified target and a deadline: many concrete anchors in few words." } },
      { level: "low", company: "Bouygues", year: 2022, score: "Specificity 5.76",
        text: "Enfin, [[a:Bouygues Construction]] compte poursuivre les actions de sensibilisation et d’information des collaborateurs sur les sujets relatifs au plan de vigilance afin de prévenir la survenance de risques.",
        note: { it: "L'azione si capisce, ma mancano scala, tempi, frequenza e modalità: poche ancore.",
                en: "The action is identifiable, but scale, timing, frequency and implementation are missing: few anchors." } }
    ],
    actionability: [
      { level: "high", company: "Meubles IKEA France", year: 2020, score: "Actionability 0.682",
        text: "IKEA [[o:a mis en place une procédure objective et systématique]] applicable à [[a:l’ensemble des entités du groupe]], afin de [[o:vérifier la conformité des fournisseurs]] aux standards [[a:IWAY]] tout au long de la relation commerciale.",
        note: { it: "Una procedura già in atto, con ambito, scopo e momento di applicazione: evidenza diretta di come avviene il controllo dei fornitori.",
                en: "A procedure already in place, with scope, purpose and timing: direct evidence of how supplier monitoring works." } },
      { level: "low", company: "Alten", year: 2023, score: "Actionability 0.634",
        text: "Le Groupe a signé en [[a:2010]] le [[a:Pacte Mondial]], formalisant son engagement pour les Droits de l’Homme et l’environnement.",
        note: { it: "Un impegno formale, ma nessun dettaglio su implementazione, monitoraggio o follow-up.",
                en: "A formal commitment, but no detail on implementation, monitoring or follow-up." } }
    ],
    mixed: [
      { level: "mix", company: "Carrefour", year: 2022, score: "Actionability 0.682 · Hedging 0.612",
        text: "Le partage des retours d’expérience permet ainsi d’[[o:adapter au mieux les actions déployées]] et de compléter les solutions identifiées [[h:si nécessaire]].",
        note: { it: "Azioni già avviate e un processo per adattarle, ma «si nécessaire» rende condizionale il resto: evidenza operativa e cautela nella stessa frase.",
                en: "Actions already deployed and a process to adapt them, but “si nécessaire” makes the rest conditional: operational evidence and caution in one sentence." } },
      { level: "mix", company: "Stellantis Auto", year: 2023, score: "Specificity 10.14 · Clarity 30.4",
        text: "Pour [[s:exiger, surveiller et contrôler]] le respect total des droits humains tout au long du processus de la chaîne d’approvisionnement mondiale, les engagements et résultats de Stellantis sont : les cibles suivantes des scores moyens à atteindre par les [[a:fournisseurs de rang 1]], en matière de droits humains : en [[a:2025]] : progression de [[a:+2,5%]] par rapport au score au [[a:01/01/21]] ; en [[a:2030]] : hausse de [[a:+5%]] par rapport au score au [[a:01/01/21]] ; en [[a:2050]] : dans la catégorie des performances de haut niveau.",
        note: { it: "Date, obiettivi numerici e una categoria di fornitori ben definita, ma in una frase così densa da essere difficile da leggere: alta specificità, bassa chiarezza.",
                en: "Dates, numeric targets and a defined supplier tier, packed into a sentence so dense it is hard to read: high specificity, low clarity." } }
    ]
  },

  // Competenze → contesti in cui sono state usate
  contexts: [
    { id: "msc", name: { it: "MSc Bocconi & tesi", en: "Bocconi MSc & thesis" } },
    { id: "marcana", name: { it: "Marcana", en: "Marcana" } },
    { id: "vinhood", name: { it: "Vinhood", en: "Vinhood" } },
    { id: "azimut", name: { it: "Azimut Marketplace", en: "Azimut Marketplace" } }
  ],
  skills: [
    { name: { it: "Python", en: "Python" }, to: ["msc", "marcana", "vinhood"] },
    { name: { it: "R", en: "R" }, to: ["msc"] },
    { name: { it: "NLP · BERT · LLM · RAG", en: "NLP · BERT · LLM · RAG" }, to: ["msc", "vinhood", "marcana"] },
    { name: { it: "Machine learning", en: "Machine learning" }, to: ["msc", "vinhood"] },
    { name: { it: "Statistica e serie storiche", en: "Statistics & time series" }, to: ["msc"] },
    { name: { it: "Data viz e reporting", en: "Data viz & reporting" }, to: ["msc", "marcana", "vinhood"] },
    { name: { it: "Power BI", en: "Power BI" }, to: ["vinhood"] },
    { name: { it: "Dati di ricerca · SEO · Semrush", en: "Search data · SEO · Semrush" }, to: ["marcana", "vinhood"] },
    { name: { it: "CRM e KPI", en: "CRM & KPIs" }, to: ["vinhood", "azimut"] },
    { name: { it: "Frontend · WordPress", en: "Frontend · WordPress" }, to: ["vinhood"] },
    { name: { it: "LaTeX", en: "LaTeX" }, to: ["msc"] }
  ]
};
