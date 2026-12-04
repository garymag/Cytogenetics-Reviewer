import { TopicLecture } from '../../types/quiz';

export const DNA_TECHNOLOGY_LECTURE: TopicLecture = {
  topicId: 'dna-technology',
  subtitle:
    'The 5-step investigative workflow, PCR thermocycling & 5 quality rules, agarose gel electrophoresis, DNA sequencing (`A·T·C·G`), restriction fragment analysis, targeted FISH, method selection, MedTech applications & quality stewardship.',
  sourceRefs: [
    'Advance Reading Material (Sec. VI, pp. 8–10; Sec. VIII & XI, pp. 12–13)',
    'DNA Technology & Gene Therapy Lecture (Slides 1–18, 36–39)',
    'Pyeritz, Korf & Grody (2019)'
  ],
  learningOutcomes: [
    'Distinguish `DNA technology` (investigative analytical workflows) from `recombinant DNA` (constructing hybrid genetic products).',
    'Walk through all 5 core analytical phases (`Isolate → Amplify → Separate → Identify → Analyze`) in clinical diagnostics.',
    'Explain `PCR` thermal cycles (`~95°C`, `~55°C`, `~72°C` with `Taq DNA polymerase`), exponential amplification math (`2^n`), 4 clinical uses, and all 5 PCR quality points.',
    'Interpret `gel electrophoresis` migration by phosphate negative charge, pore sieving (`smaller faster/farther`), DNA-binding stains, and size ladder calibration.',
    'Select among `PCR`, `gel electrophoresis`, `DNA sequencing`, `restriction fragment analysis`, and `FISH` based on target resolution and specimen limits.',
    'Apply the 6 Medical Technologist quality responsibilities across infectious disease, oncology, inherited genetics, forensics, and prenatal screening.'
  ],
  sections: [
    {
      id: 'dt-bridge-workflow',
      title: '1. Bridge from Recombinant DNA & The 5-Step DNA Technology Workflow',
      badge: 'Diagnostic Pipeline',
      paragraphs: [
        'Whereas **recombinant DNA (`rDNA`)** builds new genetic combinations (such as engineering `E. coli` to synthesize human `insulin`), **DNA technology** encompasses the investigative laboratory techniques used to examine, copy, separate, read, and interpret patient or pathogen nucleic acids.',
        'Across clinical molecular diagnostics, forensics, and research, nearly every assay builds upon five sequential investigative operations: `1. Isolate` clean DNA from blood, swab, or tissue → `2. Amplify` trace target copies → `3. Separate` fragments by size/charge → `4. Identify` sequence, size, or chromosomal location → `5. Analyze` clinically with controls and reference baselines.'
      ],
      rules: [
        {
          term: 'Step 1 — Isolate',
          detail:
            'Lyse cells/nuclei, denature proteins, and remove PCR inhibitors (`heme`, heparin, mucus) to recover intact, high-purity genomic or microbial DNA.'
        },
        {
          term: 'Step 2 — Amplify',
          detail:
            'Generate millions to billions of exact copies of a defined target locus (`PCR`) so trace amounts become detectable.'
        },
        {
          term: 'Step 3 — Separate',
          detail:
            'Resolve mixed DNA fragments by molecular length using an electric field inside a porous agarose or polyacrylamide matrix (`gel electrophoresis`).'
        },
        {
          term: 'Step 4 — Identify',
          detail:
            'Determine exact nucleotide identity (`A, T, C, G` via sequencing), expected band length (`ladder comparison` / `RFLP`), or fluorescent locus signal (`FISH`).'
        },
        {
          term: 'Step 5 — Analyze & Correlate',
          detail:
            'Validate internal, positive, and negative controls before interpreting results against patient phenotype, family pedigree, and test coverage limits.'
        }
      ]
    },
    {
      id: 'dt-pcr-principles',
      title: '2. Polymerase Chain Reaction (PCR): Cycling, Doubling & 5 Quality Rules',
      badge: 'Core Amplification',
      paragraphs: [
        '`PCR` acts as a targeted "molecular photocopier" that amplifies a tiny specific segment of DNA inside a thermal cycler without cloning in bacteria. Each reaction combines template DNA, forward & reverse oligonucleotide `primers`, free `dNTPs` (`dATP, dGTP, dCTP, dTTP`), buffer with `Mg2+`, and heat-stable `Taq DNA polymerase` (from `Thermus aquaticus`).',
        'Every `3-step` thermal cycle theoretically doubles the target copy number (`1 → 2 → 4 → 8 → 2^n`). Clinically, `PCR` powers rapid **infectious disease detection**, **targeted genetic mutation screening**, **forensic identity testing**, and **biomedical research**—provided strict laboratory quality controls prevent false positives from amplicon carryover.'
      ],
      rules: [
        {
          term: 'Cycle Step 1 — Denaturation (~95°C)',
          detail:
            'High heat breaks hydrogen bonds between complementary bases, melting double-stranded DNA (`dsDNA`) into single-stranded (`ssDNA`) templates while `Taq` survives unharmed.'
        },
        {
          term: 'Cycle Step 2 — Annealing (~55°C, primer-dependent)',
          detail:
            'Cooling lets short forward and reverse `primers` hybridize specifically to flanking sequences on opposite `ssDNA` templates, creating `3′-OH` priming sites.'
        },
        {
          term: 'Cycle Step 3 — Extension (~72°C)',
          detail:
            'At optimal temperature, `Taq DNA polymerase` adds `dNTPs` `5′ → 3′` from both primers, synthesizing new complementary strands across the target span.'
        },
        {
          term: 'Five Mandatory PCR Quality Points (Slide 10)',
          detail:
            '(1) **Contamination prevention** via dedicated pre-PCR/post-PCR rooms & filtered tips; (2) **Positive, negative (no-template), and internal extraction controls** on every run; (3) **Validated primer specificity** matching the target without off-target dimers; (4) **Adequate specimen integrity & collection**; (5) **Checking for PCR inhibitors** causing false-negative dropout.'
        }
      ],
      examples: [
        {
          id: 'dt-pcr-math-trace',
          title: 'PCR Thermal Cycling & Exponential Doubling Walkthrough',
          languageLabel: 'PCR Calculation',
          caption:
            'Tracking fragment copy multiplication across 3, 10, and 30 cycles (~95°C → ~55°C → ~72°C).',
          code: `Cycle 0 (Initial Target dsDNA):          1 copy
Cycle 1 (~95°C → ~55°C → ~72°C):       2 copies
Cycle 2:                               4 copies
Cycle 3:                               8 copies
...
Cycle n (ideal amplification):         2^n copies
After 30 cycles (n = 30):              2^30 = 1,073,741,824 (~1.07 billion copies)`,
          output: `• Copy Growth: 1 → 2 → 4 → 8 → ... → >1 billion copies from 1 starting molecule in ~1–2 hours.
• Diagnostic Safeguard: Even 1 aerosolized amplicon droplet contaminating a master mix produces ~1 billion false-positive copies by cycle 30—explaining why unidirectional workflow & negative template controls are mandatory!`,
          annotations: [
            '`Denaturation (~95°C)` melts DNA duplexes without denaturing thermostable `Taq` polymerase.',
            '`Annealing (~55°C)` governs target specificity: too cool causes non-specific primer binding; too hot prevents primer hybridization.',
            'Exact discrete target-length amplicons begin accumulating exponentially from Cycle 3 onward.'
          ]
        }
      ]
    },
    {
      id: 'dt-gel-sequencing-rflp-fish',
      title: '3. Gel Electrophoresis, DNA Sequencing, Restriction Analysis & FISH',
      badge: 'Resolution & Detection',
      paragraphs: [
        'Once DNA fragments are generated by `PCR` or `restriction digestion`, **gel electrophoresis** separates them by size. Because DNA’s sugar-phosphate backbone carries a uniform negative charge at neutral/alkaline buffer pH, fragments migrate away from the negative black cathode toward the positive red `anode`. Smaller fragments slip easily through gel matrix pores and travel farther in a given time than bulky larger fragments.',
        'Bands become visible under UV/blue light when stained with `DNA-binding fluorescent stains` and are calibrated against a known `DNA size standard (molecular weight ladder)` and positive/negative controls run on the exact same gel.'
      ],
      rules: [
        {
          term: 'DNA Sequencing (A · T · C · G Base Readout)',
          detail:
            'Reads exact base order to detect (1) single-nucleotide variants, (2) small indels, (3) splice-site disruptions, and (4) sequence verification. Clinical roles: confirm suspected monogenic disease, characterize specific mutations, run family/carrier testing, and genotype pathogen drug-resistance mutations. Diagnostic accuracy always depends on **which gene regions were covered, assay design/depth, specimen quality, and clinical variant interpretation**.'
        },
        {
          term: 'Restriction Fragment Analysis (4-Step Pipeline)',
          detail:
            '(1) Isolate target/PCR DNA → (2) Digest with a sequence-specific `restriction enzyme` → (3) Separate fragments by `gel electrophoresis` → (4) Compare resulting band count and lengths against reference patterns and controls (classic principle behind mutation detection when a variant creates or abolishes a cut site).'
        },
        {
          term: 'FISH (Fluorescence In Situ Hybridization)',
          detail:
            'Uses fluorescently labeled DNA probes hybridized to patient chromosomes/nuclei to detect (1) submicroscopic `deletions`, (2) `gene amplification`, (3) specific `translocations` (`BCR-ABL`), and (4) `numerical chromosome abnormalities`. Interpreted by **signal count, chromosome location, and split/fusion pattern**; limited to targeted probe regions only.'
        }
      ],
      examples: [
        {
          id: 'dt-gel-lane-trace',
          title: 'Gel Electrophoresis & Restriction Pattern Reading',
          languageLabel: 'Gel Simulation',
          caption:
            'Comparing ladder, undigested vs. mutation-specific restriction fragment bands, and controls.',
          code: `Wells [Cathode (-)]     Ladder   Ctrl(+)  Ctrl(-)  Patient_A  Patient_B
                        ──────   ───────  ───────  ─────────  ─────────
  Slow / Large (1000bp)  ───                                    ───
  Mid          ( 600bp)  ───      ───                 ───
  Fast / Small ( 400bp)  ───      ───                 ───
                         ───               [Blank]
Toward Anode (+)  ↓`,
          output: `• Ctrl(-): Blank lane confirms zero reagent/amplicon DNA contamination.
• Ctrl(+): Expected digested doublet (600 bp + 400 bp) validates restriction enzyme activity & PCR yield.
• Patient_A (600 bp + 400 bp): Restriction site intact (matches cut control).
• Patient_B (1000 bp single band): Variant abolished internal cut site -> uncleaved full-length fragment migrates slowest near top.`,
          annotations: [
            'DNA migrates from negative cathode (`-`) wells at the top toward the positive anode (`+`) at the bottom.',
            'Smaller fragments (`400 bp`) migrate faster and farther than larger uncut `1000 bp` fragments.',
            'Never report a patient lane without first confirming `Ctrl(-)` is blank and `Ctrl(+)` matches expected ladder bands.'
          ]
        }
      ],
      tables: [
        {
          id: 'dt-method-selection-table',
          title: 'Choosing the Appropriate DNA Method (Lecture Slide 16)',
          headers: ['DNA Method', 'Primary Clinical / Analytic Question Answered', 'Key Strength / Watchpoint'],
          rows: [
            [
              'PCR',
              '"Is this specific known target DNA sequence present, and can we amplify it rapidly?"',
              'Ultra-sensitive amplification (`~95/55/72°C`); requires strict contamination & inhibitor controls'
            ],
            [
              'Gel Electrophoresis',
              '"What sizes (`bp`) are the amplified or digested DNA fragments, and how pure/intact are they?"',
              'Visual size separation via phosphate negative charge + `DNA size ladder` calibration; cannot resolve 1-bp substitutions alone without enzymatic/primer design'
            ],
            [
              'DNA Sequencing',
              '"What is the exact nucleotide-by-nucleotide (`A,T,C,G`) sequence across these targeted exons/genes?"',
              'Detects exact point mutations, small indels, splice defects; depends on regions covered, design, specimen quality, & variant curation'
            ],
            [
              'Restriction Fragment Analysis',
              '"Does a specific sequence recognition motif exist, or has a variant altered fragment cut sizes?"',
              'Simple enzymatic fingerprint (`isolate → digest → gel → compare`); only interrogates specific enzyme recognition sites'
            ],
            [
              'FISH',
              '"Are specific chromosomal regions deleted, amplified, translocated, or gained/lost numerically?"',
              'Works in interphase & metaphase nuclei via signal count/location/pattern; limited strictly to targeted probe loci'
            ],
            [
              'Karyotyping / CMA (Cytogenetic Context)',
              '"Are there whole-chromosome aneuploidies / balanced translocations (`Karyotype`) or genome-wide submicroscopic CNVs (`CMA`)?"',
              'Complements targeted molecular tests when broad structural or copy-number survey is needed'
            ]
          ]
        }
      ],
      callouts: [
        {
          id: 'dt-trap-gel-charge',
          kind: 'trap',
          title: 'Exam Trap: Gel Migration Direction & Largest Fragments',
          body: 'Because the DNA phosphate backbone is negatively charged, DNA ALWAYS runs from negative (`cathode`) to positive (`anode`), and the **smallest** fragments travel **farthest** down the gel—NOT the heaviest fragments!'
        }
      ]
    },
    {
      id: 'dt-medtech-roles',
      title: '4. Medical Technology Applications & Six Professional Quality Responsibilities',
      badge: 'MedTech Practice',
      paragraphs: [
        'DNA technologies sit at the center of modern clinical laboratory diagnostics. Across hospital molecular pathology, blood banking, oncology, and public health microbiology, Medical Technologists safeguard analytical validity before physicians act on irreversible clinical decisions.',
        'Technical mastery goes far beyond pipetting reactions: pre-analytical specimen handling, unidirectional contamination barriers, control tracking, and clinical correlation protect patients from devastating false-positive diagnoses or missed false-negative treatment opportunities.'
      ],
      tables: [
        {
          id: 'dt-medtech-apps-table',
          title: 'Applications of DNA Technology in Medical Technology (Advance Reading & Slide 17)',
          headers: ['Clinical Field', 'Representative DNA Technology & Diagnostic Purpose'],
          rows: [
            [
              'Infectious Disease Diagnostics',
              '`PCR`/`RT-PCR` and sequencing to rapidly detect viral, bacterial (`TB`), fungal, and antimicrobial-resistance determinants'
            ],
            [
              'Inherited Genetic Disorders',
              '`PCR`, `DNA sequencing`, `RFLP`, `CMA`, and `Karyotyping` to diagnose `sickle cell`, `beta-thalassemia`, `CFTR`, carrier status, and newborn screen confirmations'
            ],
            [
              'Oncology & Hematology',
              '`FISH` (`BCR-ABL`, `HER2` amplification), translocation/deletion panels, and tumor gene sequencing for targeted precision therapy & MRD tracking'
            ],
            [
              'Prenatal & Reproductive Medicine',
              'Targeted aneuploidy/microdeletion testing (`FISH`, `CMA`, `NIPT`/`cfDNA` sequencing, `karyotyping`) and parental balanced carrier detection'
            ],
            [
              'HLA Typing / Transfusion & Transplant',
              'Sequence-based `HLA` compatibility genotyping and molecular red-cell antigen profiling for safer transfusions & solid-organ/marrow transplants'
            ],
            [
              'Forensics & Pharmacogenomics',
              'Short tandem repeat (`STR`) DNA fingerprinting (`PCR` + capillary electrophoresis) and drug-metabolism genotyping (`CYP` variants)'
            ]
          ]
        }
      ],
      rules: [
        {
          term: 'MedTech Responsibility 1 — Pre-Analytical Specimen Integrity',
          detail:
            'Verify labeling, appropriate anticoagulant (`EDTA`, not heparin for most PCR assays), cold-chain transport, and extraction quality.'
        },
        {
          term: 'MedTech Responsibility 2 — Contamination Prevention',
          detail:
            'Enforce physical pre-PCR/post-PCR workspace separation, aerosol-barrier tips, UV/bleach decontamination, and unidirectional sample flow.'
        },
        {
          term: 'MedTech Responsibility 3 — Control Validation',
          detail:
            'Run and evaluate positive, negative/no-template, and internal amplification/extraction controls before releasing any run.'
        },
        {
          term: 'MedTech Responsibility 4 — Instrument Calibration & Reagent QC',
          detail:
            'Verify thermal cycler block temperatures, pipette calibration, new primer/enzyme lot qualification, and ladder resolution.'
        },
        {
          term: 'MedTech Responsibility 5 — Accurate Documentation & Result Reporting',
          detail:
            'Check electropherograms, melt curves, CT values, and sequencing coverage depth before technical sign-off.'
        },
        {
          term: 'MedTech Responsibility 6 — Clinical Correlation & Escalation',
          detail:
            'Flag discordant molecular vs. hematologic/clinical findings (such as `CBC` vs. `HBB` genotype or `FISH` signal ambiguity) for pathologist/geneticist review.'
        }
      ],
      callouts: [
        {
          id: 'dt-rule-qc-release',
          kind: 'rule',
          title: 'Key Rule of Thumb: Controls Must Pass Before Any Patient Result Releases',
          body: 'An amplification band or sequence call means nothing if the `negative (no-template) control` shows signal (contamination) or the `internal/positive control` drops out (inhibition). Validating controls first protects patients against both false positives and false negatives.'
        }
      ]
    }
  ]
};
