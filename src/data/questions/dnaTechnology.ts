import type { Question } from '../../types/quiz';

export const DNA_TECHNOLOGY_QUESTIONS: Question[] = [
  // 5 Multiple Choice
  {
    id: 'dt-01',
    topicId: 'dna-technology',
    type: 'mcq',
    prompt:
      'What is the correct sequence of thermal steps in each cycle of Polymerase Chain Reaction (PCR)?',
    options: [
      'Annealing → Denaturation → Extension',
      'Denaturation → Annealing → Extension',
      'Extension → Denaturation → Annealing',
      'Denaturation → Extension → Annealing',
    ],
    correctIndex: 1,
    explanation:
      'Each PCR cycle proceeds through (1) Denaturation (~95 °C, heat separates double-stranded DNA), (2) Annealing (~55 °C, cooling lets primers bind complementary targets), and (3) Extension (~72 °C, DNA polymerase synthesizes new strands).',
    reference: 'DNA Technology & Gene Therapy, Slide 10; Advance Reading Material, p. 8',
  },
  {
    id: 'dt-02',
    topicId: 'dna-technology',
    type: 'mcq',
    prompt:
      'Why do DNA fragments migrate toward the positive electrode and separate by size during gel electrophoresis?',
    options: [
      'DNA carries a positive charge from nitrogenous bases, and larger fragments move faster',
      'DNA carries a negative charge from its phosphate backbone, moves toward the positive electrode, and smaller fragments generally move faster and travel farther',
      'DNA is electrically neutral and moves only by capillary osmosis, with larger fragments traveling farthest',
      'DNA binds negatively charged stains before loading, pulling larger fragments toward the cathode',
    ],
    correctIndex: 1,
    explanation:
      'Because its phosphate backbone gives DNA a negative electrical charge, DNA migrates toward the positive electrode (anode); smaller fragments encounter less resistance and travel farther through the gel.',
    reference: 'DNA Technology & Gene Therapy, Slide 12; Advance Reading Material, p. 9',
  },
  {
    id: 'dt-03',
    topicId: 'dna-technology',
    type: 'mcq',
    prompt:
      'A clinician suspects a single-nucleotide substitution or small insertion/deletion within a specific gene. According to the lecture’s method selection table, which laboratory method directly reads nucleotide order to answer this question?',
    options: [
      'Karyotyping',
      'Gel electrophoresis',
      'DNA sequencing',
      'Restriction fragment analysis alone',
    ],
    correctIndex: 2,
    explanation:
      'DNA sequencing determines the exact nucleotide order (A, T, C, G) in the analyzed region and reveals sequence-level variants such as single-nucleotide substitutions and small insertions/deletions.',
    reference: 'DNA Technology & Gene Therapy, Slides 13 & 16; Student Reading Material, Section 11',
  },
  {
    id: 'dt-04',
    topicId: 'dna-technology',
    type: 'mcq',
    prompt:
      'Which statement describes a key limitation of Fluorescence In Situ Hybridization (FISH)?',
    options: [
      'It can only detect whole-chromosome trisomies and cannot detect translocations',
      'It evaluates only the DNA regions targeted by the fluorescent probes, so abnormalities outside the probe target may be missed',
      'It requires amplifying DNA with Taq polymerase before visualization',
      'It determines the exact base-by-base nucleotide order across the entire genome',
    ],
    correctIndex: 1,
    explanation:
      'FISH acts like a "molecular highlighter" using fluorescently labeled DNA probes for specific target sequences; therefore, abnormalities outside the probe-targeted region may be missed.',
    reference: 'DNA Technology & Gene Therapy, Slide 15 & Student Reading Material, Section 11',
  },
  {
    id: 'dt-05',
    topicId: 'dna-technology',
    type: 'mcq',
    prompt:
      'Which set of practices reflects the medical technologist’s role in ensuring reliable molecular test results?',
    options: [
      'Skipping negative controls when starting DNA is abundant and reporting unvalidated assays immediately',
      'Verifying patient/specimen ID, assessing specimen suitability, using positive/negative/internal controls, preventing contamination, and recognizing method limitations',
      'Using a single universal method for every genetic abnormality to standardize turnaround time',
      'Interpreting sequencing results without clinical history or documentation',
    ],
    correctIndex: 1,
    explanation:
      'Reliable molecular testing requires verifying patient and specimen identification, assessing specimen quality, following validated procedures and biosafety rules, running positive/negative/internal controls, preventing contamination, recognizing method limitations, and documenting/referring complex results.',
    reference: 'DNA Technology & Gene Therapy, Slides 11 & 18; Advance Reading Material, p. 10',
  },

  // 5 True or False
  {
    id: 'dt-06',
    topicId: 'dna-technology',
    type: 'tf',
    prompt:
      'Recombinant DNA technology focuses on constructing or using genetic material to produce useful biological products, whereas DNA technology provides laboratory tools to isolate, amplify, separate, identify, and study DNA.',
    correctAnswer: true,
    explanation:
      'True. Both work with DNA, but recombinant DNA technology focuses on combining/constructing DNA for products (like insulin), while DNA technology provides investigative tools for analyzing patient DNA.',
    reference: 'DNA Technology & Gene Therapy, Slides 8 & 9',
  },
  {
    id: 'dt-07',
    topicId: 'dna-technology',
    type: 'tf',
    prompt:
      'During gel electrophoresis, larger DNA fragments travel faster and farther through the gel than smaller fragments.',
    correctAnswer: false,
    explanation:
      'False. Smaller DNA fragments move faster and travel farther through the gel matrix than larger fragments; band positions are compared against a DNA size standard and controls.',
    reference: 'DNA Technology & Gene Therapy, Slide 12',
  },
  {
    id: 'dt-08',
    topicId: 'dna-technology',
    type: 'tf',
    prompt:
      'A single molecular or cytogenetic laboratory method, such as PCR or karyotyping, can detect every possible type of genetic change.',
    correctAnswer: false,
    explanation:
      'False. No single laboratory method detects every genetic change. Karyotyping, FISH, PCR, DNA sequencing, and chromosomal microarray are complementary because each answers a different genetic question.',
    reference: 'DNA Technology & Gene Therapy, Slide 16 & Student Reading Material, Section 11',
  },
  {
    id: 'dt-09',
    topicId: 'dna-technology',
    type: 'tf',
    prompt:
      'In restriction fragment analysis, different DNA sequences can produce different fragment patterns when cut with the same restriction enzyme.',
    correctAnswer: true,
    explanation:
      'True. Because restriction enzymes cut at specific recognition sequences, sequence differences that create or remove cut sites produce distinct fragment patterns.',
    reference: 'DNA Technology & Gene Therapy, Slide 14; Advance Reading Material, p. 9',
  },
  {
    id: 'dt-10',
    topicId: 'dna-technology',
    type: 'tf',
    prompt:
      'FISH can be performed on either interphase or metaphase cells to detect selected deletions, gene amplification, translocations, and chromosome-number abnormalities.',
    correctAnswer: true,
    explanation:
      'True. Unlike standard karyotyping (which requires metaphase arrest), FISH can evaluate specific probe-targeted regions in both interphase and metaphase cells.',
    reference: 'Student Reading Material, Section 11 & DNA Technology, Slide 15',
  },

  // 5 Identification
  {
    id: 'dt-11',
    topicId: 'dna-technology',
    type: 'identification',
    prompt:
      'Name the PCR step during which cooling (around 55 °C) allows primers to bind to complementary target DNA sequences.',
    canonicalAnswer: 'Annealing',
    acceptedAnswers: ['primer annealing'],
    hint: 'Step 2 of the PCR cycle.',
    explanation:
      'During annealing, the reaction cools so short DNA primers can hybridize (bind) to complementary sequences flanking the target region.',
    reference: 'DNA Technology & Gene Therapy, Slide 10; Advance Reading Material, p. 8',
  },
  {
    id: 'dt-12',
    topicId: 'dna-technology',
    type: 'identification',
    prompt:
      'Write out the full name of the cytogenetic technique abbreviated as FISH.',
    canonicalAnswer: 'Fluorescence in situ hybridization',
    acceptedAnswers: ['fluorescent in situ hybridization'],
    hint: 'Uses fluorescently labeled DNA probes.',
    explanation:
      'FISH stands for Fluorescence In Situ Hybridization, a targeted method using fluorescently labeled DNA probes to mark complementary sequences in cells or chromosomes.',
    reference: 'DNA Technology & Gene Therapy, Slide 15 & Student Reading Material, Section 11',
  },
  {
    id: 'dt-13',
    topicId: 'dna-technology',
    type: 'identification',
    prompt:
      'Which negatively charged chemical component of DNA’s backbone causes DNA to migrate toward the positive electrode in gel electrophoresis?',
    canonicalAnswer: 'Phosphate',
    acceptedAnswers: ['phosphate backbone', 'phosphate group', 'phosphate groups'],
    hint: 'Sugar-____ backbone.',
    explanation:
      'DNA carries a negative electrical charge due to its phosphate backbone, causing it to move toward the positive electrode during gel electrophoresis.',
    reference: 'DNA Technology & Gene Therapy, Slide 12; Advance Reading Material, p. 9',
  },
  {
    id: 'dt-14',
    topicId: 'dna-technology',
    type: 'identification',
    prompt:
      'Name the laboratory technique that determines the exact order of nucleotide bases (A, T, C, G) in a DNA molecule.',
    canonicalAnswer: 'DNA sequencing',
    acceptedAnswers: ['sequencing'],
    hint: 'Reads nucleotide order to find substitutions, insertions, or deletions.',
    explanation:
      'DNA sequencing reads the exact order of adenine, thymine, cytosine, and guanine bases in an analyzed DNA region.',
    reference: 'DNA Technology & Gene Therapy, Slides 13 & 16',
  },
  {
    id: 'dt-15',
    topicId: 'dna-technology',
    type: 'identification',
    prompt:
      'Name the first thermal step of a PCR cycle in which high heat (~95 °C) separates double-stranded DNA into single strands.',
    canonicalAnswer: 'Denaturation',
    acceptedAnswers: ['heat denaturation'],
    hint: 'Step 1 of PCR.',
    explanation:
      'Denaturation heats the reaction to separate double-stranded template DNA into single strands so primers can bind during annealing.',
    reference: 'DNA Technology & Gene Therapy, Slide 10; Advance Reading Material, p. 8',
  },
];
