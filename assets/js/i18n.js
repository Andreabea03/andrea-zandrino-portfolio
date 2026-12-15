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
    "hero.lede": "Trasformo testi e dati disordinati in analisi chiare: dalle keyword in più lingue ai documenti aziendali letti con gli LLM.",
    "hero.cta1": "Scopri la mia tesi magistrale", "hero.cta2": "Scarica il CV",
    "hero.note": "Nella tesi ho usato NLP e LLM per valutare la qualità dei report di due diligence delle aziende.",
    "hero.live": "k-means in tempo reale", "hero.iter": "iterazione", "hero.inertia": "inerzia",
    "hero.hint": "clicca sul grafico per generare nuovi dati",

    "stats.pdv": "Plans de Vigilance analizzati",
    "stats.ect": "trascrizioni di earnings call",
    "stats.firms": "aziende analizzate",
    "stats.dims": "dimensioni della qualità misurate",

    "about.title": "Chi sono",
    "about.p1": "Sono una <b>data scientist</b> con una formazione in economia e finanza. Mi sono laureata in <b>Data Science and Business Analytics</b> all'Università Bocconi, dopo la triennale in Economia e Finanza all'Università di Bologna e un semestre Erasmus alla Vrije Universiteit Amsterdam.",
    "about.p2": "Mi muovo tra dati, linguaggio e business: sviluppo <b>pipeline Python</b> per pulire e classificare testi, uso <b>NLP e LLM</b> per ricavare informazioni dai documenti e realizzo <b>dashboard e report</b> a supporto delle decisioni.",
    "about.p3": "Nel mio lavoro unisco analisi statistica, machine learning e natural language processing, e li applico alla market intelligence, all'analisi dell'informativa aziendale e alla business analytics.",
    "about.now": "Ora", "about.remote": "Milano, da remoto",
    "about.nowText": "Analizzo le ricerche online nel settore Food &amp; Beverage per capire quali prodotti, ingredienti e gusti sono più richiesti sui mercati internazionali.",
    "about.langs": "Lingue · QCER",

    "journey.title": "Percorso",
    "journey.sub": "Studi e lavoro su un'unica linea del tempo.",
    "journey.chart": "Formazione ed esperienze",
    "journey.edu": "Formazione", "journey.work": "Lavoro", "journey.present": "oggi",

    "thesis.kicker": "Tesi magistrale · Università Bocconi · 2026",
    "thesis.supervisor": "Relatore: Prof. Clément Mazet-Sonilhac",
    "thesis.abstract": "In Francia la legge sul <i>devoir de vigilance</i> (2017) obbliga le grandi imprese a pubblicare un <b>Plan de Vigilance</b>, il documento in cui spiegano come individuano e prevengono i rischi per i diritti umani, la salute, la sicurezza e l'ambiente lungo tutta la catena del valore. Trattare i temi previsti dalla legge, però, non basta a garantire informazioni di qualità. La tesi propone un metodo riproducibile per valutare i piani su <b>sei dimensioni</b>, combinando NLP rule-based e un LLM con retrieval (RAG), e confronta i risultati con quello che le aziende raccontano agli investitori nelle earnings call.",
    "thesis.pdf": "Leggi la tesi (PDF)", "thesis.code": "Codice su GitHub ↗",

    "t1.title": "La pipeline",
    "t1.text": "Quello che si può misurare direttamente sul testo è calcolato con regole trasparenti. L'LLM entra in gioco solo quando conta il contesto, per esempio per capire se un «audit» è una procedura davvero in atto o una promessa generica.",
    "p.a.k": "Corpus", "p.a.t": "869 Plans de Vigilance", "p.a.d": "176 aziende · 2018–2025",
    "p.b.t": "PDF → testo", "p.b.d": "pulizia, normalizzazione, divisione in frasi e chunk",
    "p.c1.k": "NLP rule-based", "p.c1.d": "dizionari, TF-IDF, n-gram, leggibilità",
    "p.c2.d": "temperatura 0, output in JSON, esecuzioni ripetute",
    "p.d.t": "6 punteggi per azienda e anno", "p.d.d": "+ i passaggi di testo a supporto",

    "t2.title": "Le sei dimensioni della qualità",
    "t2.text": "La qualità di un piano non si può riassumere in un solo numero. Ogni misura guarda un aspetto diverso del modo in cui l'azienda descrive le proprie attività di vigilanza.",
    "t2.note": "Barra = intervallo P25–P75 · linea = mediana · punto = media. Per Actionability e Hedging: n = 752, i documenti con punteggi stabili tra un'esecuzione e l'altra.",
    "m.better.up": "↑ meglio", "m.better.down": "↓ meglio",
    "m.mean": "media", "m.median": "mediana",
    "m.rule": "rule-based", "m.llm": "LLM + RAG",

    "t3.title": "Quasi tutti seguono lo schema di legge",
    "t3.text": "La Completeness ha una media di <b>0,933</b> e una mediana di <b>1</b>: sulla carta, quasi tutti i piani trattano i cinque pilastri previsti dalla legge. Seguire lo schema, però, non dice nulla su <i>come</i> i temi vengono affrontati: le differenze tra un documento e l'altro emergono nelle altre dimensioni.",
    "t3.chart": "Documenti in cui è presente ciascun pilastro obbligatorio (n = 869)",

    "t4.title": "Legate tra loro, ma non intercambiabili",
    "t4.text": "Il legame più forte è quello tra <b>Actionability e Hedging</b> (ρ = −0,63): più un piano descrive azioni concrete, meno usa un linguaggio cauto. Quasi tutte le altre correlazioni sono deboli e la Completeness, da sola, dice poco sul resto. Nessuna misura, quindi, può sostituire le altre.",
    "t4.chart": "Correlazioni di Spearman tra le sei misure",

    "t5.title": "Agli investitori arriva poco",
    "t5.text": "Su <b>2.177 trascrizioni</b> di earnings call (98 aziende), solo l'<b>1,7%</b> parla esplicitamente di dovere di vigilanza. Di solito questi temi compaiono come generici rischi ESG, con un picco nel 2020. E quanto se ne parla nelle call ha poco a che vedere con la qualità del piano (|ρ| ≤ 0,12).",
    "t5.chartA": "Trascrizioni che citano temi legati alla vigilanza",
    "t5.chartB": "Aziende con almeno una menzione nelle call, per anno",
    "t5.noteB": "In percentuale sui piani di quell'anno. Il 2025 è escluso: ci sono solo 7 documenti.",
    "ect.all": "Tutte le trascrizioni", "ect.any": "Almeno una menzione",
    "ect.broad": "Rischi ESG generici", "ect.strict": "Vigilanza esplicita",
    "ect.ofTotal": "del totale",

    "t6.title": "Dentro i testi",
    "t6.text": "Passaggi originali dei Plans de Vigilance (Appendice C della tesi), evidenziati in base agli elementi cercati nell'analisi. Scegli una dimensione e confronta un punteggio alto con uno basso.",
    "mark.hedge": "linguaggio cauto o condizionale", "mark.strong": "impegno vincolante",
    "mark.anchor": "riferimento concreto", "mark.action": "azione operativa",
    "tab.hedging": "Hedging", "tab.specificity": "Specificity", "tab.actionability": "Actionability", "tab.mixed": "Profili misti",

    "t7.title": "I risultati principali",
    "f1.t": "Rispettare lo schema non basta",
    "f1.d": "I piani seguono quasi tutti la struttura richiesta dalla legge, ma restano molto diversi per concretezza, leggibilità, uso di formule standard e forza degli impegni.",
    "f2.t": "Si migliora, ma non su tutto",
    "f2.d": "Con il tempo i piani diventano più completi, specifici e leggibili. Negli ultimi anni, però, aumentano anche le formule standard, mentre Actionability e Hedging restano stabili.",
    "f3.t": "Piani e call non dicono le stesse cose",
    "f3.d": "Nelle earnings call di vigilanza si parla poco e in modo indiretto. Chi guarda solo la comunicazione agli investitori si perde una parte delle informazioni contenute nei Plans de Vigilance.",

    "skills.title": "Competenze",
    "skills.sub": "Passa il mouse su una competenza (o toccala) per vedere dove l'ho usata.",
    "skills.soft": ["Gestione del tempo", "Problem solving", "Gestione dello stress", "Flessibilità"],

    "projects.title": "Progetti",
    "projects.p1.t": "La qualità della due diligence nei Plans de Vigilance",
    "projects.p1.d": "Tesi magistrale: un metodo basato su NLP e LLM/RAG per valutare su sei dimensioni l'informativa di sostenibilità di 176 aziende francesi, messa a confronto con 2.177 earnings call.",
    "projects.case": "Caso di studio →", "projects.code": "Codice ↗",
    "projects.soonTag": "in lavorazione",
    "projects.soon.t": "Altri progetti in arrivo",
    "projects.soon.d": "Sto sistemando notebook, analisi e dashboard: li troverai qui a breve.",

    "contact.title": "Parliamo di dati",
    "contact.sub": "Per collaborazioni, opportunità o anche solo per fare due chiacchiere su dati e NLP.",
    "contact.cvIt": "CV in italiano ↓", "contact.cvEn": "CV in inglese ↓",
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
        it: ["Analisi delle ricerche online nel Food &amp; Beverage per mappare la domanda di categorie, ingredienti, gusti e occasioni di consumo nei mercati internazionali.",
             "Pipeline <b>Python e NLP</b> per pulire, deduplicare e classificare keyword multilingue, associarle a tassonomie di prodotto e aggregare i volumi di ricerca.",
             "Report di <b>ricerca di mercato e business intelligence</b> su preferenze dei consumatori, trend e posizionamento competitivo, a supporto dell'innovazione di prodotto e dell'espansione internazionale."],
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
        it: ["Dashboard di business intelligence in <b>Power BI</b> per monitorare le performance di marketing e dei lead.",
             "Modelli di <b>segmentazione dei lead basati sull'AI</b> e classificazione di testi di clienti e marketing con <b>LLM e BERT</b>.",
             "Gestione dei dati CRM, automazione dei flussi di lavoro, analisi delle keyword con Semrush e quiz interattivi per il sito."],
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
        it: ["Contatto con potenziali clienti per proporre prodotti fintech e individuare nuove opportunità commerciali.",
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
      desc: { it: "Presenza dei 5 pilastri previsti dalla legge.", en: "Coverage of the 5 legally mandated pillars." } },
    { key: "Specificity", method: "rule", better: "up", min: 0, max: 15, p25: 6.811, med: 8.217, p75: 10.027, mean: 8.789, n: 869, dec: 2,
      desc: { it: "Riferimenti concreti (numeri, date, nomi, audit…) ogni 100 parole.", en: "Concrete anchors (numbers, dates, entities, audits…) per 100 words." } },
    { key: "Clarity", method: "rule", better: "up", min: 0, max: 100, p25: 36.673, med: 42.147, p75: 47.103, mean: 41.964, n: 869, dec: 1,
      desc: { it: "Leggibilità del testo: indici LIX e Flesch–Kandel–Moles per il francese (0–100).", en: "Readability: LIX and French Flesch–Kandel–Moles index (0–100)." } },
    { key: "Cheap talk", method: "rule", better: "down", min: 0, max: 1, p25: 0.380, med: 0.418, p75: 0.449, mean: 0.409, n: 869, dec: 3,
      desc: { it: "Formule standard: somiglianza con i testi di altre aziende (TF-IDF) e ripetizioni interne.", en: "Boilerplate: cross-company TF-IDF similarity + internal repetition." } },
    { key: "Actionability", method: "llm", better: "up", min: 0, max: 1, p25: 0.682, med: 0.682, p75: 0.682, mean: 0.664, n: 752, dec: 3,
      desc: { it: "Segnali di attuazione concreta: audit, controlli, monitoraggio, follow-up.", en: "Evidence of implementation: audits, controls, monitoring, follow-up." } },
    { key: "Hedging", method: "llm", better: "down", min: 0, max: 1, p25: 0.321, med: 0.372, p75: 0.392, mean: 0.400, n: 752, dec: 3,
      desc: { it: "Impegni deboli o condizionati: «mira a», «ove possibile», «progressivamente».", en: "Weak or conditional commitments: “aims to”, “where possible”, “gradually”." } }
  ],

  // Tesi, Tabella 7
  pillars: [
    { name: { it: "Procedure di valutazione", en: "Assessment procedures" }, present: 835, absent: 34 },
    { name: { it: "Mappatura dei rischi", en: "Risk mapping" }, present: 829, absent: 40 },
    { name: { it: "Azioni di mitigazione", en: "Mitigation actions" }, present: 808, absent: 61 },
    { name: { it: "Monitoraggio", en: "Monitoring" }, present: 798, absent: 71 },
    { name: { it: "Canale di segnalazione", en: "Whistleblowing" }, present: 786, absent: 83 }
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
        note: { it: "«Progressivement» fa capire che l'adozione è graduale e non ancora completa: la misura è concreta, ma l'impegno ne esce indebolito.",
                en: "“Progressivement” signals gradual, incomplete implementation, weakening the statement despite a concrete measure." } },
      { level: "low", company: "BNP Paribas", year: 2024, score: "Hedging 0.321",
        text: "La politique PIC définit les règles d’organisation et de conduite qui [[s:doivent être appliquées]] au sein du Groupe tout au long de la relation avec les clients de [[a:BNP Paribas]] et [[s:à tous les stades]] du cycle de vie des produits et services.",
        note: { it: "«Doivent être appliquées» esprime un obbligo, non un'intenzione: è un impegno forte.",
                en: "“Doivent être appliquées” sets a direct requirement rather than an intention: strong commitment language." } }
    ],
    specificity: [
      { level: "high", company: "Alstom", year: 2023, score: "Specificity 12.05",
        text: "[[a:81%]] des collaborateurs d’[[a:Alstom]] travaillent sur des [[a:sites]] ou des projets [[a:certifiés]], l’objectif pour [[a:2025]] étant d’avoir [[a:100%]] des collaborateurs Alstom sur des [[a:sites certifiés]].",
        note: { it: "Chi è coinvolto, a che punto è l'azienda, qual è l'obiettivo ed entro quando: tanti riferimenti concreti in poche parole.",
                en: "Population, current coverage, a quantified target and a deadline: many concrete anchors in few words." } },
      { level: "low", company: "Bouygues", year: 2022, score: "Specificity 5.76",
        text: "Enfin, [[a:Bouygues Construction]] compte poursuivre les actions de sensibilisation et d’information des collaborateurs sur les sujets relatifs au plan de vigilance afin de prévenir la survenance de risques.",
        note: { it: "Si capisce cosa vuole fare l'azienda, ma non su quale scala, quando, con che frequenza e in che modo: i riferimenti concreti sono pochi.",
                en: "The action is identifiable, but scale, timing, frequency and implementation are missing: few anchors." } }
    ],
    actionability: [
      { level: "high", company: "Meubles IKEA France", year: 2020, score: "Actionability 0.682",
        text: "IKEA [[o:a mis en place une procédure objective et systématique]] applicable à [[a:l’ensemble des entités du groupe]], afin de [[o:vérifier la conformité des fournisseurs]] aux standards [[a:IWAY]] tout au long de la relation commerciale.",
        note: { it: "La procedura è già attiva e il testo spiega a chi si applica, a cosa serve e in quale fase: si capisce come vengono controllati i fornitori.",
                en: "A procedure already in place, with scope, purpose and timing: direct evidence of how supplier monitoring works." } },
      { level: "low", company: "Alten", year: 2023, score: "Actionability 0.634",
        text: "Le Groupe a signé en [[a:2010]] le [[a:Pacte Mondial]], formalisant son engagement pour les Droits de l’Homme et l’environnement.",
        note: { it: "L'impegno è formale, ma il testo non spiega come venga messo in pratica, monitorato o portato avanti.",
                en: "A formal commitment, but no detail on implementation, monitoring or follow-up." } }
    ],
    mixed: [
      { level: "mix", company: "Carrefour", year: 2022, score: "Actionability 0.682 · Hedging 0.612",
        text: "Le partage des retours d’expérience permet ainsi d’[[o:adapter au mieux les actions déployées]] et de compléter les solutions identifiées [[h:si nécessaire]].",
        note: { it: "Le azioni sono già in corso e c'è un processo per adattarle, ma quel «si nécessaire» lascia il resto in sospeso: concretezza e cautela nella stessa frase.",
                en: "Actions already deployed and a process to adapt them, but “si nécessaire” makes the rest conditional: operational evidence and caution in one sentence." } },
      { level: "mix", company: "Stellantis Auto", year: 2023, score: "Specificity 10.14 · Clarity 30.4",
        text: "Pour [[s:exiger, surveiller et contrôler]] le respect total des droits humains tout au long du processus de la chaîne d’approvisionnement mondiale, les engagements et résultats de Stellantis sont : les cibles suivantes des scores moyens à atteindre par les [[a:fournisseurs de rang 1]], en matière de droits humains : en [[a:2025]] : progression de [[a:+2,5%]] par rapport au score au [[a:01/01/21]] ; en [[a:2030]] : hausse de [[a:+5%]] par rapport au score au [[a:01/01/21]] ; en [[a:2050]] : dans la catégorie des performances de haut niveau.",
        note: { it: "Ci sono date, obiettivi numerici e una categoria precisa di fornitori, ma tutto in un'unica frase, così densa da risultare difficile da leggere: specificità alta, chiarezza bassa.",
                en: "Dates, numeric targets and a defined supplier tier, packed into a sentence so dense it is hard to read: high specificity, low clarity." } }
    ]
  },

  // Competenze → contesti in cui sono state usate
  contexts: [
    { id: "msc", name: { it: "Magistrale Bocconi e tesi", en: "Bocconi MSc & thesis" } },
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
    { name: { it: "Ricerche online · SEO · Semrush", en: "Search data · SEO · Semrush" }, to: ["marcana", "vinhood"] },
    { name: { it: "CRM e KPI", en: "CRM & KPIs" }, to: ["vinhood", "azimut"] },
    { name: { it: "Frontend · WordPress", en: "Frontend · WordPress" }, to: ["vinhood"] },
    { name: { it: "LaTeX", en: "LaTeX" }, to: ["msc"] }
  ]
};
