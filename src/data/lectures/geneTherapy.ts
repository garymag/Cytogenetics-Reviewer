import { TopicLecture } from '../../types/quiz';

export const GENE_THERAPY_LECTURE: TopicLecture = {
  topicId: 'gene-therapy',
  subtitle:
    'Therapeutic strategies (`addition`, `CRISPR editing`, `silencing`), viral vs. non-viral vectors, somatic vs. germline ethics, 5 clinical diseases, Spider-Goat biofactories (`Moore 2022`) & all 4 bioethics cases, pediatric integration, Slide 36 checks & 18-term master glossary.',
  sourceRefs: [
    'Advance Reading Material (Sec. VII–XII, pp. 10–13)',
    'DNA Technology & Gene Therapy Lecture (Slides 19–39)',
    'Pyeritz, Korf & Grody (2019); Moore (2022)'
  ],
  learningOutcomes: [
    'Trace the full clinical bridge: `Diagnosis → Molecular Mechanism → Strategy Selection → Vector Delivery → Longitudinal Monitoring` (recognizing that having a genetic variant does not automatically mean therapy eligibility).',
    'Match `gene addition`, `gene editing` (`CRISPR-Cas`), and `gene silencing` to loss-of-function vs. toxic gain-of-function disorders.',
    'Compare viral vectors (`AAV`, `lentiviral`, `adenoviral`) and non-viral delivery (`lipid nanoparticles / LNPs`, chemical/polymer carriers, `electroporation`) across durability, payload, and safety.',
    'Contrast `somatic` vs. `germline` gene therapy across heritability, reversibility, regulatory status, and ethical safeguards.',
    'Explain all 5 steps and safety/welfare/justice discussions of the `Moore (2022)` transgenic spider-goat milk biofactory case, plus the Slide 35 Pediatric Case and 18-term Master Glossary.'
  ],
  sections: [
    {
      id: 'gt-strategies-pathway',
      title: '1. From Genetic Diagnosis to Therapy: Three Core Strategies & 5-Step Pathway',
      badge: 'Therapeutic Architecture',
      paragraphs: [
        'Molecular diagnostics does not end at naming a variant—understanding **how** a mutation breaks transcription, translation, or protein structure dictates **how** to intervene clinically. Gene therapy introduces, modifies, edits, or regulates genetic material inside a patient’s cells to treat or prevent disease.',
        'Critically, **the three gene therapy strategies are NOT interchangeable**. Adding an extra healthy copy treats a recessive deficiency (`loss-of-function`), whereas stopping a toxic dominant protein (`HTT` or mutant dominant allele) requires silencing or repairing the harmful allele directly.'
      ],
      rules: [
        {
          term: 'Strategy 1 — Gene Addition (Replacement)',
          detail:
            'Delivers a functional working copy of a missing or broken gene into target cells (best suited for recessive loss-of-function diseases such as `SMA`, `hemophilia`, or inherited retinal dystrophy).'
        },
        {
          term: 'Strategy 2 — Gene Editing (CRISPR-Cas Systems)',
          detail:
            'Uses programmable nucleases (`Cas9` + guide RNA) or base/prime editors to directly cut, correct, disrupt, or reactivate genomic DNA sequences (such as reactivating fetal hemoglobin `BCL11A` enhancer in `sickle cell disease` & `beta-thalassemia`).'
        },
        {
          term: 'Strategy 3 — Gene Silencing (Knockdown)',
          detail:
            'Degrades or blocks translation of toxic mutant `mRNA` (`siRNA`, `shRNA`, or `antisense oligonucleotides / ASOs`) without erasing nuclear DNA—ideal for toxic gain-of-function variants.'
        },
        {
          term: 'Five-Step Clinical Gene Therapy Pathway',
          detail:
            '(1) **Identify causal gene & mechanism**; (2) **Select & design therapeutic construct** (`addition`, `editing`, or `silencing`); (3) **Package into viral or non-viral delivery system**; (4) **Administer to target cells (`in vivo` systemic/local vs. `ex vivo` harvested stem cells reinfused after modification)**; (5) **Monitor efficacy, durability, immune reactivity, & long-term safety**.'
        },
        {
          term: 'Slide 26 Clinical Rule: Variant ≠ Automatic Eligibility',
          detail:
            'Molecular triage follows 3 rules: `1. Identify confirmed pathogenic variant → 2. Select matched eligible therapy → 3. Monitor biological response & safety`. Having a variant alone does NOT automatically qualify a patient if preexisting vector-neutralizing antibodies, irreversible organ damage, age window, or contraindicated comorbidities exist.'
        }
      ]
    },
    {
      id: 'gt-delivery-somatic-germline',
      title: '2. Viral vs. Non-Viral Delivery Systems & Somatic vs. Germline Ethics',
      badge: 'Vectors & Regulation',
      paragraphs: [
        'Naked nucleic acids are rapidly degraded by serum nucleases and repelled by negatively charged cell membranes, so efficient **delivery vectors** are essential. **Viral vectors** harness evolved viral entry machinery (stripped of replication genes to stay safe), whereas **non-viral carriers** reduce immunogenicity and allow repeat dosing.',
        'At the bioethical and regulatory level, modern clinical approvals strictly distinguish **somatic gene therapy** (modifying non-reproductive body tissues of one consenting patient) from **germline gene therapy** (modifying sperm, eggs, or early embryos whose alterations pass permanently to all future descendants).'
      ],
      tables: [
        {
          id: 'gt-delivery-vectors-table',
          title: 'Viral vs. Non-Viral Gene Delivery Systems (Lecture Slide 22–23)',
          headers: ['Delivery Platform', 'Category', 'Key Biological Properties & Trade-Offs'],
          rows: [
            [
              'AAV (Adeno-Associated Virus)',
              'Viral Vector',
              'Predominantly non-integrating (`episomal`), infects dividing & non-dividing cells (retina, liver, motor neurons in `SMA`), low pathogenicity; **limits:** small DNA cargo (`~4.7 kb`) & preexisting neutralizing antibodies'
            ],
            [
              'Lentiviral Vector (Modified Retrovirus)',
              'Viral Vector',
              'Integrates stably into host genome in both dividing & non-dividing cells—gold standard for **`ex vivo` hematopoietic stem cell (HSC)** durability (`beta-thalassemia`, CAR-T); **risk:** monitor for insertional mutagenesis'
            ],
            [
              'Adenoviral Vector',
              'Viral Vector',
              'Carries large DNA payloads transiently without chromosomal integration; triggers stronger **innate & adaptive immune inflammation**, suited more to vaccines/oncolytic applications'
            ],
            [
              'Lipid Nanoparticles (LNPs)',
              'Non-Viral Carrier',
              'Biodegradable lipid spheres encapsulating `mRNA`/`siRNA`/`CRISPR RNP`; non-integrating, scalable, **re-dosable**, strong liver tropism; lower long-term persistence without repeated dosing'
            ],
            [
              'Polymer / Chemical Carriers',
              'Non-Viral Carrier',
              'Cationic polymers/dendrimers complexing negatively charged nucleic acids for cellular uptake; customizable surface ligands with lower packaging constraints'
            ],
            [
              'Electroporation',
              'Physical (`Ex Vivo`)',
              'Brief calibrated electrical pulses open transient membrane pores to introduce `CRISPR-Cas9` ribonucleoproteins (`RNPs`) directly into harvested patient cells (`ex vivo`) without viral genes'
            ]
          ]
        },
        {
          id: 'gt-somatic-germline-table',
          title: 'Somatic vs. Germline Gene Therapy Comparison (Advance Reading & Slide 24)',
          headers: ['Feature', 'Somatic Gene Therapy', 'Germline Gene Therapy'],
          rows: [
            [
              'Target Cells',
              'Non-reproductive somatic tissues (blood stem cells, liver, muscle, retina, motor neurons)',
              'Gametes (sperm, egg), zygotes, or early embryos'
            ],
            [
              'Heritability',
              'Confined strictly to the treated patient; **NOT inherited** by children',
              '**Heritable**—permanent genetic change transmitted across all future generations'
            ],
            [
              'Ethical & Consent Scope',
              'Individual informed consent, clinical risk/benefit review, standard gene-therapy oversight',
              'Unborn generations cannot consent; profound concerns over unintended off-target effects, eugenics/enhancement, and irreversible gene-pool alteration'
            ],
            [
              'Current Clinical / Legal Status',
              '**Permitted & clinically active** (FDA/EMA-approved therapies for `SMA`, `retinal dystrophy`, `hemophilia`, `sickle cell`, `beta-thalassemia`)',
              '**Prohibited / strict international moratorium** for clinical reproductive use'
            ]
          ]
        }
      ],
      callouts: [
        {
          id: 'gt-trap-somatic',
          kind: 'trap',
          title: 'Exam Trap: Approved Therapies & Vector Integration',
          body: 'All currently approved human gene therapies are **somatic**, never germline! Also distinguish `AAV` (mostly episomal, small `~4.7 kb` limit) from `Lentivirus` (integrates stably for dividing blood stem cell lineages `ex vivo`).'
        }
      ]
    },
    {
      id: 'gt-diseases-pros-cons',
      title: '3. Approved Clinical Targets, Advantages, Challenges & Pediatric Case Study',
      badge: 'Clinical Evidence',
      paragraphs: [
        'Somatic gene therapy has transitioned from experimental trials into transformative therapies across five major hereditary disorders: **`Spinal Muscular Atrophy (SMA)`** (`SMN1` replacement via `AAV9`), **inherited retinal disorders** (`RPE65` subretinal `AAV`), **`Hemophilia` A/B** (`F8`/`F9` liver-directed `AAV`), **`Sickle Cell Disease`** (`ex vivo` `CRISPR` fetal hemoglobin reactivation or lentiviral `HBB` addition), and **`Beta-Thalassemia`** (restoring beta/gamma-globin balance to reduce transfusion burden).',
        'Yet even breakthrough therapies balance clear **advantages** against serious translational **challenges**:'
      ],
      rules: [
        {
          term: 'Four Core Advantages',
          detail:
            '(1) Targets the root genetic cause rather than merely masking downstream symptoms; (2) potential for durable, long-term or one-time clinical benefit; (3) restores missing cellular function or halts toxic protein accumulation; (4) opens treatment paths for severe single-gene diseases lacking conventional drugs.'
        },
        {
          term: 'Five Major Translational Challenges',
          detail:
            '(1) **Vector immune reactions** (neutralizing antibodies, inflammatory toxicity); (2) **Targeted tissue delivery & durability limits** across dividing cells; (3) **Off-target DNA cuts or insertional mutagenesis** risk; (4) **High manufacturing complexity & extraordinary therapy cost** raising equity barriers; (5) **Long-term regulatory & post-treatment safety surveillance** requirements.'
        }
      ],
      examples: [
        {
          id: 'gt-pediatric-case',
          title: 'Slide 35 Integrated Pediatric Case & 5-Step Clinical Chain',
          languageLabel: 'Case Walkthrough',
          caption:
            'Linking molecular diagnosis through pediatric gene therapy eligibility, vector choice, and lifelong monitoring.',
          code: `Integration Chain:
  1. Clinical Presentation & Family History
  2. DNA Technology Confirmation (PCR / Sequencing / Microarray / Karyotype)
  3. Mechanistic Diagnosis (Loss-of-function vs. toxic gain-of-function / splice defect)
  4. Therapy Selection & Vector Delivery (Somatic addition vs. editing vs. silencing)
  5. Longitudinal Efficacy, Immune & Safety Monitoring

Pediatric Case Prompt: Child diagnosed early with progressive motor-neuron weakness (SMA) or severe hemoglobinopathy.
• Why must molecular diagnosis precede vector dosing?
• Why does carrying the disease variant not guarantee immediate dosing?`,
          output: `• Molecular confirmation pinpoints exact causal gene/exon loss (e.g., SMN1 biallelic deletion or HBB variant), proving mechanism matches addition/editing rather than an unrelated neuromuscular phenocopy.
• Pre-dosing evaluation checks anti-AAV neutralizing antibody titers, baseline organ function (liver/cardiac/marrow reserve), irreversible disease stage, and long-term monitoring readiness—early intervention maximizes surviving motor neurons or stem cells before irreversible injury.`,
          annotations: [
            'Always trace the full 5-link clinical chain: you cannot choose a vector or strategy before confirming exact causal mutation mechanism via `DNA technology`.',
            'Monitoring after somatic therapy tracks both sustained therapeutic expression (`potency`/biomarkers) and late safety events (transaminitis, thrombotic microangiopathy, or clonal expansion).'
          ]
        }
      ]
    },
    {
      id: 'gt-spider-goat-bioethics',
      title: '4. Recombinant Biofactories & Bioethics: The Spider-Goat Case (Moore, 2022)',
      badge: 'Moore (2022) Bioethics',
      paragraphs: [
        'Beyond human clinical vectors, transgenic animal biofactories demonstrate how recombinant DNA connects across biology, materials engineering, and ethics. In the benchmark `Moore (2022)` reading highlighted in Lecture Slides 28–33, scientists engineered transgenic goats carrying a spider dragline silk gene under **mammary-gland–specific regulatory DNA**.',
        'Because mammary promoters turn transcription on exclusively inside milk-secreting epithelial cells during lactation, the goats live normally and **do NOT spin spider webs**—instead, soluble spider silk proteins are secreted gently into goat milk for downstream recovery, purification, and spinning into ultra-strong, flexible, lightweight biomaterials (`medical sutures, engineered ligaments, lightweight protective fibers`).'
      ],
      rules: [
        {
          term: 'Five Transgenic Spider-Goat Engineering Steps',
          detail:
            '(1) Identify the spider silk protein gene; (2) link it to mammary-gland regulatory (`promoter`) DNA; (3) introduce the construct into a developing goat embryo/zygote; (4) lactating mammary cells transcribe/translate silk proteins into milk (no web-spinning); (5) collect milk, recover & purify silk protein for fiber spinning.'
        },
        {
          term: 'Four Mandatory Biosafety & Scientific Assessments',
          detail:
            '(1) **Genetic stability** of the inserted construct across cell divisions/generations; (2) **Animal health & normal reproductive physiology**; (3) **Unintended phenotypic or ecological/environmental effects**; (4) **Ongoing longitudinal veterinary & laboratory follow-up**.'
        },
        {
          term: 'Discussion Q1 — Fair Benefit Sharing (Societal Justice)',
          detail:
            'Ask **who benefits** (biotech companies, patients receiving advanced sutures/implants, or farmers) versus who bears costs/risks; require transparent **fair benefit-sharing** rather than concentrating rewards solely among patent holders.'
        },
        {
          term: 'Discussion Q2 — Long-Term Biological Safety Monitoring',
          detail:
            'Verify construct stability over time, track goat health/reproduction across lifespans, screen for unintended metabolic stress or environmental persistence, and mandate continuous post-approval follow-up.'
        },
        {
          term: 'Discussion Q3 — Animal Welfare ("Animals Are Living Beings")',
          detail:
            'Modified goats are sentient living beings, not inanimate factory machines: enforce high-standard housing, nutrition, specialized veterinary care, humane handling, pain/stress minimization, independent IACUC/ethics oversight, and strict physical containment preventing escape or wild interbreeding.'
        },
        {
          term: 'Discussion Q4 — Human Gene Therapy Justice, Consent & Privacy',
          detail:
            'Address extraordinary pricing & equitable access so life-saving `gene therapies` do not serve only wealthy patients; guarantee rigorous **informed consent** (including unknown long-term risks) and strict protection of **genetic privacy** against insurance/employment discrimination.'
        }
      ],
      examples: [
        {
          id: 'gt-oral-and-slide36-checks',
          title: 'Lecture Oral Checks & Slide 36 Quick Knowledge Check (8 Q&As)',
          languageLabel: 'Exam Drill',
          caption:
            'Complete verbatim synthesis of the Oral Check questions and Slide 36 8-question Knowledge Check.',
          code: `Oral Check (3 Questions):
O1. Do spider-gene goats spin webs? Why or why not?
O2. Why fuse the silk gene to mammary regulatory DNA instead of a constitutive promoter?
O3. Name two welfare duties owed to transgenic biofactory animals.

Slide 36 Quick Knowledge Check (8 Questions):
K1. Sequence the 5 core DNA technology steps.
K2. What does PCR ~95°C / ~55°C / ~72°C accomplish?
K3. Toward which electrode does DNA migrate in gel electrophoresis, and why?
K4. What is the key limit of FISH?
K5. Match gene addition vs. CRISPR editing vs. gene silencing to mechanism.
K6. Contrast AAV vs. Lentivirus vs. Lipid Nanoparticles (LNPs).
K7. Why is germline gene therapy under clinical moratorium while somatic therapy is approved?
K8. Name the 3 steps connecting molecular diagnostics to gene therapy eligibility (Slide 26).`,
          output: `Oral Answers:
• O1: No—silk proteins are secreted only into milk during lactation, never spun from spinnerets.
• O2: Tissue-specific mammary promoter restricts transcription strictly to milk glands, protecting the goat's other organs and simplifying harvest.
• O3: Proper housing/nutrition/vet care, humane stress minimization, ethics oversight, & escape prevention.

Slide 36 Answers:
• K1: Isolate → Amplify → Separate → Identify → Analyze.
• K2: ~95°C Denaturation (melt dsDNA) → ~55°C Annealing (primers bind) → ~72°C Extension (Taq DNA pol builds 5′→3′).
• K3: Toward positive anode (+); negative phosphate backbone; smaller fragments move fastest/farthest.
• K4: Only detects specific locus targeted by the fluorescent probe ("you only find what you look for").
• K5: Addition = replace missing recessive function; Editing = directly cut/correct DNA; Silencing = knock down toxic mutant mRNA.
• K6: AAV = mainly episomal (~4.7 kb limit); Lentivirus = integrates stably (ex vivo HSCs); LNPs = non-viral, non-integrating, re-dosable.
• K7: Somatic treats one consenting patient non-heritably; germline permanently alters descendants without consent + safety/ethical risks.
• K8: 1. Identify confirmed genetic variant → 2. Select matched eligible therapy → 3. Monitor clinical response & safety.`,
          annotations: [
            'Note how Slide 36 ties Modules 1–6 together: PCR/Gel/FISH find the variant (`K1–K4`), mechanism selects `addition`/`editing`/`silencing` (`K5–K6`), and bioethics sets somatic boundaries (`K7–K8`).'
          ]
        }
      ],
      callouts: [
        {
          id: 'gt-rule-spider-goat',
          kind: 'rule',
          title: 'Key Rule of Thumb: Promoters Control Where Transgenes Express',
          body: 'In both `spider-goat` biofactories and `gene therapy` vectors, choosing the **promoter/regulatory DNA** determines **which tissue** turns the gene on (`mammary gland` in lactation, `liver` for `F8`/`F9`, or `motor neurons` in `SMA`), preventing harmful off-tissue expression.'
        }
      ]
    },
    {
      id: 'gt-glossary-references',
      title: '5. Master 18-Term Glossary & Core Textbook References (Advance Reading Sec. IX & XII)',
      badge: 'Comprehensive Reference',
      paragraphs: [
        'For rapid final exam verification—especially short-answer **Identification** and **True/False** items—every core term from the 18-item Master Glossary (Advance Reading Sec. IX) and authoritative course references are compiled below.'
      ],
      tables: [
        {
          id: 'gt-18-term-glossary-table',
          title: 'Complete 18-Term Cytogenetics Master Glossary (Advance Reading Sec. IX)',
          headers: ['# & Term', 'Exam-Ready Definition'],
          rows: [
            ['1. Genome', 'The complete set of genetic material (DNA) present in an organism or cell'],
            ['2. Gene', 'A specific segment of DNA encoding instructions for a functional RNA or polypeptide product'],
            ['3. Mutation', 'A permanent change in DNA nucleotide sequence or chromosomal structure'],
            ['4. Codon', 'A three-nucleotide sequence in `mRNA` (`5′→3′`) specifying one amino acid or translation stop'],
            ['5. Anticodon', 'A complementary three-nucleotide triplet on `tRNA` (`3′→5′`) that pairs with an `mRNA codon`'],
            ['6. Amino acid', 'Monomeric organic building block joined by peptide bonds to form polypeptides/proteins'],
            ['7. Polypeptide', 'Linear chain of amino acids linked sequentially by peptide bonds on a ribosome'],
            ['8. Ribosome', '`rRNA`-protein complex (`A/P/E` sites) that decodes `mRNA` and catalyzes peptide bonds during translation'],
            ['9. RNA polymerase', 'Enzyme synthesizing `5′→3′` RNA complementary to a `3′→5′` DNA template strand'],
            ['10. Restriction enzyme', 'Bacterial endonuclease cutting DNA at specific palindromic recognition motifs (`sticky` or `blunt` ends)'],
            ['11. DNA ligase', 'Enzyme sealing `3′-OH` and `5′-PO4` sugar-phosphate nicks with covalent `phosphodiester bonds`'],
            ['12. Plasmid', 'Small circular extrachromosomal bacterial DNA molecule (`ori`, marker, insertion site) used as a cloning vector'],
            ['13. Vector', 'Any DNA carrier vehicle (`plasmid`, phage, `AAV`, `lentivirus`) transferring foreign DNA into a host cell'],
            ['14. Recombinant DNA', 'Artificial hybrid DNA molecule created by joining DNA sequences from different biological sources'],
            ['15. PCR', '`Polymerase Chain Reaction` — cyclic thermal amplification (`~95°C/55°C/72°C`) producing billions of target DNA copies'],
            ['16. DNA sequencing', 'Determining exact nucleotide order (`A, T, C, G`) along a DNA fragment or gene'],
            ['17. Karyotype', 'Ordered visual display of an individual’s stained metaphase chromosomes arranged by size, banding, and centromere'],
            ['18. Gene therapy', 'Introducing, editing, or silencing genetic material inside patient cells to treat or prevent disease']
          ]
        }
      ],
      rules: [
        {
          term: 'Reference 1 — Pyeritz, Korf & Grody (2019)',
          detail:
            'Emery and Rimoin’s Principles and Practice of Medical Genetics and Genomics (7th ed., Academic Press) — foundation for Mendelian, chromosomal, cytogenetic testing, recombinant DNA, and clinical gene therapy principles.'
        },
        {
          term: 'Reference 2 — Moore (2022)',
          detail:
            'Spider-goat transgenic silk biofactory and biotechnology ethics case study examining tissue-specific mammary promoters, biosafety testing, animal welfare, and equitable benefit sharing.'
        },
        {
          term: 'Reference 3 — Alberts et al. & Lodish et al.',
          detail:
            'Molecular Biology of the Cell (Alberts) and Molecular Cell Biology (Lodish) — core molecular mechanisms of eukaryotic RNA polymerase II transcription, pre-mRNA splicing, wobble decoding, and ribosomal translation.'
        }
      ]
    }
  ]
};
