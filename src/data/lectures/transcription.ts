import { TopicLecture } from '../../types/quiz';

export const TRANSCRIPTION_LECTURE: TopicLecture = {
  topicId: 'transcription',
  subtitle:
    'The Central Dogma, RNA synthesis directionality, promoter recognition, transcription bubble mechanics, eukaryotic pre-mRNA processing, prokaryotic vs. eukaryotic contrasts, splice-site pathology, and RNA-based diagnostics.',
  sourceRefs: [
    'Advance Reading Material (Sec. I–II, pp. 1–3; Sec. VIII & XI, pp. 12–13)',
    'Transcription & Translation Lecture (Slides 1–15, 27–36)',
    'Pyeritz, Korf & Grody (2019); Alberts et al.; Lodish et al.'
  ],
  learningOutcomes: [
    'Explain how the Central Dogma connects DNA storage, transcription into RNA, and translation into functional polypeptides, including the reverse-transcription exception.',
    'Differentiate the DNA template (antisense) strand from the coding (sense) strand and explain why RNA uses Uracil (U) rather than Thymine (T).',
    'Trace Initiation, Elongation, and Termination of transcription in 5′→3′ RNA synthesis polarity using ATP, GTP, CTP, and UTP substrates.',
    'Compare prokaryotic and eukaryotic transcription compartments, polymerase diversity, and timing relative to translation.',
    'Describe all three eukaryotic pre-mRNA modifications (5′ m7G cap, 3′ poly-A tail, and spliceosome-mediated intron splicing) and how splice variants cause beta-thalassemia.',
    'Predict transcript sequence, start/stop signals, and diagnostic assay principles (`RT-PCR`, `qPCR`, `RNA-seq`) from a given DNA template.'
  ],
  sections: [
    {
      id: 'tx-central-dogma',
      title: '1. The Central Dogma & Why Transcription Exists',
      badge: 'Core Foundation',
      paragraphs: [
        'DNA is the permanent store of hereditary information inside the eukaryotic nucleus, whereas most cellular work—catalysis, transport, structure, signaling, and gene regulation—is carried out by proteins built in the cytoplasm. Because chromosomes remain safely inside the nucleus where they are protected from cytoplasmic wear and enzymatic damage, the cell first copies specific genes into mobile RNA messengers.',
        'The Central Dogma of molecular biology summarizes this flow of genetic information: `DNA → Transcription → RNA → Translation → Protein`. While the primary directional flow runs from DNA to RNA to protein, the dogma is not strictly one-way in every biological context (for example, reverse transcription copies RNA back into DNA in retroviruses and laboratory `cDNA` workflows).'
      ],
      rules: [
        {
          term: 'Transcription (DNA → RNA)',
          detail:
            'Synthesizes a single-stranded complementary RNA copy from a specific segment of DNA using `RNA polymerase` without altering the original DNA archive.'
        },
        {
          term: 'Translation (RNA → Protein)',
          detail:
            'Decodes mature `mRNA` nucleotide triplets (`codons`) on ribosomes to assemble amino acids into a folded polypeptide.'
        },
        {
          term: 'Five Core Protein Roles',
          detail:
            'Translated proteins perform structural support (`collagen`, hair keratin), enzymatic catalysis (breaking down metabolic substrates), molecular transport, cellular signaling, and regulatory hormone signaling.'
        },
        {
          term: 'Selective Gene Expression',
          detail:
            'Every nucleated somatic cell carries the same genome, yet tissues differ because each cell selectively transcribes only the subset of genes required for its function and developmental state.'
        }
      ],
      callouts: [
        {
          id: 'tx-rule-nucleus',
          kind: 'rule',
          title: 'Key Rule of Thumb: Working Copy Principle',
          body: 'Think of `DNA` as the master reference blueprint kept inside the nucleus vault, and `mRNA` as a disposable working photocopy sent out to cytoplasmic ribosome workbenches. Making many `mRNA` copies lets a single gene amplify protein output quickly without risking mutations to the master chromosome.'
        }
      ]
    },
    {
      id: 'tx-gene-strands',
      title: '2. Gene Architecture, Strands & Nucleotide Chemistry',
      badge: 'Foundational Rules',
      paragraphs: [
        'A gene is a discrete functional unit of DNA sequence that encodes an RNA product (either protein-coding `mRNA` or non-coding functional RNA such as `rRNA` and `tRNA`). Within double-stranded DNA (`dsDNA`), the two strands run antiparallel (`3′→5′` opposed to `5′→3′`) and pair via complementary bases (`A–T` and `C–G`).',
        'During transcription of a specific gene, only one of the two DNA strands serves as the active template. The initial eukaryotic transcript produced before processing is called `pre-mRNA` (`precursor mRNA`).'
      ],
      rules: [
        {
          term: 'Template (Antisense) Strand',
          detail:
            'Read directly by `RNA polymerase` in the `3′ → 5′` direction via complementary base pairing (`A→U`, `T→A`, `C→G`, `G→C`).'
        },
        {
          term: 'Coding (Sense / Non-Template) Strand',
          detail:
            'Runs `5′ → 3′` and shares the exact same nucleotide sequence as the newly synthesized `mRNA`, except that DNA contains Thymine (`T`) wherever `mRNA` contains Uracil (`U`).'
        },
        {
          term: 'NTP Substrates & Energetics',
          detail:
            'Transcription uses ribonucleoside triphosphates (`ATP`, `GTP`, `CTP`, `UTP`) as both building blocks and energy sources. Cleaving two high-energy phosphates (releasing pyrophosphate) powers phosphodiester bond formation at the growing `3′-OH` end.'
        },
        {
          term: 'Important Term — Gene vs. Genome',
          detail:
            'The `genome` is the complete set of genetic material in an organism, whereas a `gene` is an individual segment of DNA that provides instructions for synthesizing a functional RNA or protein molecule.'
        }
      ],
      tables: [
        {
          id: 'tx-terms-table',
          title: 'Essential Transcription Vocabulary (Advance Reading & Lecture)',
          headers: ['Term', 'Molecular Definition & Role'],
          rows: [
            [
              'mRNA (Messenger RNA)',
              'Single-stranded RNA transcript carrying protein-coding instructions from nuclear DNA to cytoplasmic ribosomes.'
            ],
            [
              'RNA Polymerase',
              'Enzyme complex that unwinds the promoter, reads the `3′→5′` DNA template strand, and catalyzes `5′→3′` phosphodiester bonds between ribonucleotides.'
            ],
            [
              'Promoter',
              'Specific cis-acting DNA sequence upstream of a gene where transcription factors and `RNA polymerase` bind to initiate transcription and set strand/direction.'
            ],
            [
              'Exon',
              'Segment of a gene or `pre-mRNA` retained in mature `mRNA` after splicing; includes coding regions as well as `5′-UTR` and `3′-UTR` sequences.'
            ],
            [
              'Intron',
              'Non-coding intervening sequence transcribed into `pre-mRNA` and removed by the spliceosome before nuclear export and translation.'
            ],
            [
              'Splicing',
              'Post-transcriptional processing step that excises `introns` and joins `exons` into a continuous mature `mRNA` transcript.'
            ]
          ]
        }
      ]
    },
    {
      id: 'tx-three-stages',
      title: '3. The Three Stages of Transcription',
      badge: 'Mechanism Step-by-Step',
      paragraphs: [
        'Transcription proceeds through three tightly regulated phases: Initiation, Elongation, and Termination. Across every organism, nucleic acid polymerization strictly adds incoming nucleotides onto the free `3′` hydroxyl group, meaning the RNA transcript always grows `5′ → 3′`.',
        'In eukaryotes, general transcription factors assemble on core promoter elements to position `RNA polymerase II`, while distant `enhancers` and `silencers` can modulate transcription rate over thousands of base pairs through DNA looping.'
      ],
      rules: [
        {
          term: 'Stage 1 — Initiation & Transcription Bubble',
          detail:
            'Transcription factors recognize the `promoter` region and recruit `RNA polymerase`, locally separating the two DNA strands into a `transcription bubble` (~12–15 bp open) to expose the template strand. Once the enzyme escapes the promoter (`promoter clearance`), elongation begins.'
        },
        {
          term: 'Stage 2 — Elongation (3′→5′ Read / 5′→3′ Synthesis)',
          detail:
            '`RNA polymerase` advances along the DNA template strand in the `3′ → 5′` direction, unwinding downstream DNA ahead and allowing rewinding behind the bubble. It pairs `A→U`, `T→A`, `C→G`, and `G→C`, extending the nascent RNA chain strictly at its `3′` end.'
        },
        {
          term: 'Stage 3 — Termination',
          detail:
            'Upon reaching termination signals, transcription stops and the RNA transcript is released. For eukaryotic `RNA polymerase II`, cleavage downstream of the `AAUAAA` polyadenylation signal triggers polymerase release and termination; different RNA polymerases use distinct termination mechanisms.'
        },
        {
          term: 'Distant Enhancers & Silencers',
          detail:
            'Regulatory DNA sequences located upstream, downstream, or within introns can either activate (`enhancers`) or repress (`silencers`) promoter activity via activator/repressor proteins and three-dimensional DNA looping.'
        }
      ],
      callouts: [
        {
          id: 'tx-trap-polarity',
          kind: 'trap',
          title: 'Exam Trap: Template Read vs. RNA Growth Polarity',
          body: 'Do not confuse the direction `RNA polymerase` reads DNA with the direction RNA grows. The polymerase moves along the DNA template strand `3′ → 5′`, so the antiparallel RNA copy is synthesized `5′ → 3′`. Also remember DNA `A` pairs with RNA `U` (never `T`)!'
        }
      ]
    },
    {
      id: 'tx-guided-practice',
      title: '4. Guided Transcription Walkthrough (Slide 15 Trace)',
      badge: 'Worked Example',
      paragraphs: [
        'To predict the exact `mRNA` sequence produced from a DNA template strand, align the antiparallel polarity first (`3′ DNA` faces `5′ mRNA`), substitute complementary ribonucleotides (`A→U`, `T→A`, `C→G`, `G→C`), and group nucleotides into consecutive `5′→3′` triplets.',
        'Notice that the start codon `AUG` and the stop codon `UGA` emerge directly from the template `3′-TAC` and `ACT-5′` triplets.'
      ],
      examples: [
        {
          id: 'tx-slide15-trace',
          title: 'Guided Practice 1: DNA Template to mRNA & Reading Frame',
          languageLabel: 'Molecular Trace',
          caption:
            'Verbatim walkthrough from Transcription & Translation Lecture (Slide 15) showing template base-pairing and start/stop recognition.',
          code: `DNA Template (Antisense):  3′ — T A C   G G A   C T T   A C T — 5′
Complement Base Rules:          ↓ ↓ ↓   ↓ ↓ ↓   ↓ ↓ ↓   ↓ ↓ ↓
mRNA Transcript (Sense):   5′ — A U G   C C U   G A A   U G A — 3′`,
          output: `5′-AUG CCU GAA UGA-3′
• Start Codon: AUG (signals translation initiation AND codes for Methionine)
• Codon 2: CCU (Proline)
• Codon 3: GAA (Glutamic acid)
• Stop Codon: UGA (signals termination; no standard amino acid inserted)
• Expected Codon Sequence: AUG – CCU – GAA – UGA`,
          annotations: [
            'Line 1 sets the DNA template strand orientation from `3′` on the left to `5′` on the right so `RNA polymerase` reads left-to-right (`3′ → 5′`).',
            'Line 2 applies strict Watson–Crick RNA pairing (`T→A`, `A→U`, `C→G`, `G→C`)—critical check: DNA `A` in `TAC` pairs with `U`, producing `AUG`, not `ATG`.',
            'Line 3 records the antiparallel `mRNA` growing `5′ → 3′`: triplet 1 is `AUG` (start + Met), triplet 2 is `CCU`, triplet 3 is `GAA`, and triplet 4 is `UGA` (stop codon terminating translation).'
          ]
        }
      ]
    },
    {
      id: 'tx-pre-mrna-processing',
      title: '5. Eukaryotic mRNA Structure & Post-Transcriptional Processing',
      badge: 'Eukaryotic Regulation',
      paragraphs: [
        'In eukaryotes, primary `pre-mRNA` transcripts undergo three co-transcriptional and post-transcriptional modifications inside the nucleus before crossing the nuclear pore complex to reach cytoplasmic ribosomes. Each mature `mRNA` carries a defined anatomy: `5′ Cap (m7G) — 5′-UTR — AUG (Start) — Coding Region — Stop (UAA/UAG/UGA) — 3′-UTR — AAUAAA — (A)50–100`.',
        'Note that `5′-UTR` and `3′-UTR` (untranslated regions) are genuine exonic sequences retained in the mature `mRNA`—they control translation efficiency, localization, and transcript stability even though they do not encode amino acids.'
      ],
      rules: [
        {
          term: '1. 5′ Capping (7-Methylguanosine / m7G)',
          detail:
            'Added early during transcription to the `5′` end of `pre-mRNA`. Three functions: (1) protects against `5′→3′` exonuclease degradation, (2) facilitates nuclear export, and (3) recruits translation initiation complexes so ribosomes locate the start codon.'
        },
        {
          term: '2. 3′ Cleavage & Poly-A Tail Addition',
          detail:
            'Cleavage downstream of the `AAUAAA` polyadenylation signal allows `poly-A polymerase` to add ~50–100+ adenine nucleotides (`(A)n`). Four functions: (1) protects against `3′→5′` degradation, (2) aids nuclear export, (3) regulates mRNA lifespan in cytoplasm, and (4) enhances translation efficiency by looping with the `5′` cap.'
        },
        {
          term: '3. Spliceosome-Mediated Splicing',
          detail:
            'The `spliceosome` (composed of `snRNAs` + proteins) recognizes conserved splice-site boundaries to remove `introns` and join `exons`. `Alternative splicing` lets a single gene produce distinct protein isoforms across tissues.'
        },
        {
          term: 'Quality Control & Retention',
          detail:
            'Incompletely spliced or damaged transcripts are flagged by nuclear quality control, retained inside the nucleus, and degraded rather than exported to cytoplasmic ribosomes.'
        }
      ],
      tables: [
        {
          id: 'tx-prok-vs-euk',
          title: 'Prokaryotic vs. Eukaryotic Transcription Comparison',
          headers: ['Feature', 'Prokaryotes (Bacteria)', 'Eukaryotes'],
          rows: [
            [
              'Cellular Location',
              'Cytoplasm (no nuclear envelope)',
              'Nucleus (separated from cytoplasmic ribosomes)'
            ],
            [
              'Coupling with Translation',
              'Coupled — ribosomes attach to `mRNA` and begin translating while transcription is still underway',
              'Spatially & temporally separated — `pre-mRNA` must be fully processed and exported before translation begins'
            ],
            [
              'RNA Polymerase Count',
              'One multi-subunit `RNA polymerase` synthesizes `mRNA`, `rRNA`, and `tRNA`',
              'Multiple specialized nuclear polymerases (`Pol I` rRNA, `Pol II` mRNA, `Pol III` tRNA/small RNAs)'
            ],
            [
              'Transcript Processing',
              'Minimal/no `5′` cap, `poly-A` tail, or spliceosomal intron removal on typical bacterial mRNAs',
              'Extensive: `5′ m7G` cap, `3′ poly-A` tail, and `spliceosome` intron splicing'
            ]
          ]
        }
      ],
      callouts: [
        {
          id: 'tx-trap-utr',
          kind: 'trap',
          title: 'Exam Trap: Are UTRs Removed During Splicing?',
          body: 'No! Only `introns` are removed by splicing. Both the `5′-UTR` and `3′-UTR` remain part of the final mature `mRNA` exons—they are simply not translated into amino acids by the ribosome.'
        },
        {
          id: 'tx-trap-prok',
          kind: 'trap',
          title: 'Exam Trap: Prokaryotic Poly-A & Nuclear Delay',
          body: 'A prokaryotic cell does not wait for a `5′` cap or `poly-A` tail addition before starting translation because bacteria lack a nucleus and couple transcription and translation simultaneously in the cytoplasm.'
        }
      ]
    },
    {
      id: 'tx-clinical-diagnostics',
      title: '6. Splice Variants, Beta-Thalassemia & RNA Lab Assays',
      badge: 'Clinical & Lab Integration',
      paragraphs: [
        'Mutations that alter transcription or RNA processing frequently cause severe genetic disease even when the protein-coding exons themselves look intact. Promoter/enhancer variants alter transcript quantity, while splice-site variants cause `exon skipping` or `intron retention`, shifting the reading frame or deleting functional protein domains.',
        'Clinically, a classic example is `beta-thalassemia`: mutations in `HBB` (`beta-globin` gene) that disrupt promoter transcription, `5′`/`3′` splice sites, cryptic splice activation, or mRNA stability slash functional beta-globin production, causing alpha/beta globin chain imbalance, ineffective erythropoiesis, and microcytic anemia.'
      ],
      rules: [
        {
          term: 'Clinical Case Checkpoint (HBB Splice Variant)',
          detail:
            'A patient presenting with `microcytic anemia` and a positive family history shows an `HBB` splice-site variant on sequencing. Because abnormal splicing introduces a premature stop codon or loses critical exons, molecular DNA/RNA testing must be interpreted alongside complete blood count (`CBC`), hemoglobin electrophoresis/HPLC, and peripheral smear findings.'
        },
        {
          term: 'RT-PCR (Reverse Transcription PCR)',
          detail:
            'Uses `reverse transcriptase` to convert isolated `mRNA` into complementary DNA (`cDNA`), then amplifies specific target regions—useful for detecting expressed transcripts, viral RNA, and aberrant splice isoforms.'
        },
        {
          term: 'qPCR (Quantitative Real-Time PCR)',
          detail:
            'Measures relative `mRNA`/`cDNA` abundance cycle-by-cycle in real time under validated reference-gene conditions to quantify fold changes in gene expression.'
        },
        {
          term: 'RNA-seq (RNA Sequencing)',
          detail:
            'High-throughput transcriptome sequencing that profiles both overall transcript abundance and exact exon-exon junction usage (alternative or cryptic splice variants) across the genome, subject to proper controls, QA, and clinical correlation.'
        }
      ],
      examples: [
        {
          id: 'tx-beta-thal-check',
          title: 'Knowledge Check Integration (Slides 32–36: Transcription Subset)',
          languageLabel: 'Concept Check',
          caption:
            'Key exam checks linking promoter function, RNA processing, and splice pathology.',
          code: `Q1: Which strand does RNA polymerase read, and in what polarity?
Q2: Why can a point mutation inside an HBB intron cause beta-thalassemia without changing a coding exon nucleotide?
Q3: Which assay directly converts cellular RNA into cDNA to confirm an abnormal exon-skipping isoform?`,
          output: `A1: The template (antisense) DNA strand is read 3′ → 5′, producing a 5′ → 3′ mRNA transcript.
A2: Intron mutations can disrupt donor/acceptor splice sites or create a cryptic splice site, causing exon skipping or intron retention that shifts the reading frame and triggers mRNA decay or nonfunctional globin.
A3: RT-PCR (or RNA-seq) converts mature/abnormal RNA into cDNA to reveal altered transcript size or exon junctions.`,
          annotations: [
            'Notice the distinction between `promoter` mutations (reduce total `pre-mRNA` initiation) and `splice-site` mutations (produce mis-spliced or unstable `mRNA` molecules).',
            'Always pair molecular detection of a splicing variant with hematologic correlation in `beta-thalassemia` workups.'
          ]
        }
      ]
    }
  ]
};
