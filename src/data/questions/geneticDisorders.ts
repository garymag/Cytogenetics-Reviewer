import type { Question } from '../../types/quiz';

export const GENETIC_DISORDERS_QUESTIONS: Question[] = [
  // 5 Multiple Choice
  {
    id: 'gd-01',
    topicId: 'genetic-disorders',
    type: 'mcq',
    prompt:
      'In an autosomal recessive disorder, when both parents are unaffected carriers (Aa × Aa), what are the expected probabilities for each pregnancy?',
    options: [
      '50% affected (aa), 25% carrier (Aa), and 25% non-carrier (AA)',
      '75% affected (aa), 25% carrier (Aa), and 0% non-carrier (AA)',
      '0% affected (aa), 100% carrier (Aa), and 0% non-carrier (AA)',
      '25% affected (aa), 50% carrier (Aa), and 25% non-carrier (AA)',
    ],
    correctIndex: 3,
    explanation:
      'In an Aa × Aa carrier cross, each pregnancy has a 25% chance of an affected child (aa), a 50% chance of an unaffected carrier child (Aa), and a 25% chance of inheriting neither altered copy (AA).',
    reference: 'Student Reading Material, Section 5 (Autosomal Recessive)',
  },
  {
    id: 'gd-02',
    topicId: 'genetic-disorders',
    type: 'mcq',
    prompt:
      'Which single-gene disorder is correctly paired with its associated gene and main lecture-described effect?',
    options: [
      'Cystic fibrosis — CFTR — thick, sticky mucus in airways',
      'Hemophilia A — DMD — progressive skeletal muscle wasting',
      'Phenylketonuria (PKU) — FGFR3 — short stature in limbs',
      'Huntington disease — F8 — clotting factor VIII deficit',
    ],
    correctIndex: 0,
    explanation:
      'Cystic fibrosis is caused by CFTR variants leading to thick, sticky mucus. Hemophilia A involves F8 (clotting factor VIII deficiency), PKU involves PAH (impaired phenylalanine metabolism), achondroplasia involves FGFR3, Huntington disease involves HTT, and Duchenne muscular dystrophy involves DMD.',
    reference: 'Student Reading Material, Section 6 (Examples of Single-Gene Disorders)',
  },
  {
    id: 'gd-03',
    topicId: 'genetic-disorders',
    type: 'mcq',
    prompt:
      'Which pairing correctly matches a chromosomal disorder with its karyotype or numerical abnormality?',
    options: [
      'Edwards syndrome — Trisomy 13',
      'Klinefelter syndrome — 47,XXY',
      'Patau syndrome — Trisomy 18',
      'Down syndrome — Monosomy 45,X',
    ],
    correctIndex: 1,
    explanation:
      'Klinefelter syndrome is 47,XXY (additional X chromosome in a male karyotype). Down syndrome is Trisomy 21, Edwards syndrome is Trisomy 18, Patau syndrome is Trisomy 13, and Turner syndrome is 45,X.',
    reference: 'Student Reading Material, Section 7 & Advance Reading Material, p. 6',
  },
  {
    id: 'gd-04',
    topicId: 'genetic-disorders',
    type: 'mcq',
    prompt:
      'Which structural chromosome abnormality occurs when a chromosome segment breaks, reverses its orientation, and reinserts into the chromosome?',
    options: [
      'Segment deletion',
      'Segment duplication',
      'Segment inversion',
      'Segment translocation',
    ],
    correctIndex: 2,
    explanation:
      'An inversion occurs when a chromosome segment breaks, reverses orientation, and reinserts. Deletion is segment loss, duplication is repetition, and translocation moves a segment to another chromosome or location.',
    reference: 'Student Reading Material, Section 7 (Structural Chromosome Abnormalities)',
  },
  {
    id: 'gd-05',
    topicId: 'genetic-disorders',
    type: 'mcq',
    prompt:
      'How do penetrance and expressivity differ in medical genetics?',
    options: [
      'Penetrance is the proportion showing a trait, while expressivity is the range of trait severity',
      'Penetrance is the observable phenotype, while expressivity is the specific DNA alleles inherited',
      'Penetrance describes structural breaks, while expressivity describes numerical trisomy severity',
      'Penetrance tracks environmental triggers, while expressivity measures gene mutation frequency',
    ],
    correctIndex: 0,
    explanation:
      'Penetrance refers to the proportion of individuals with a particular genotype who exhibit the associated phenotype, whereas expressivity refers to the degree or severity range to which a phenotype is expressed.',
    reference: 'Student Reading Material, Section 10',
  },

  // 5 True or False
  {
    id: 'gd-06',
    topicId: 'genetic-disorders',
    type: 'tf',
    prompt:
      'Every genetic disorder must be inherited from an affected parent and have a known family history.',
    correctAnswer: false,
    explanation:
      'False. "Genetic" means genetic material is involved, whereas "inherited" describes transmission from a parent. A genetic disorder may arise as a new (de novo) variant in an egg, sperm, or early embryo without an affected parent or family history (e.g., achondroplasia).',
    reference: 'Student Reading Material, Section 3 (Inherited vs. De Novo)',
  },
  {
    id: 'gd-07',
    topicId: 'genetic-disorders',
    type: 'tf',
    prompt:
      'In an autosomal dominant disorder, if one heterozygous affected parent (Hh) and one unaffected parent (hh) have a child, each pregnancy has a 50% chance of inheriting the altered variant.',
    correctAnswer: true,
    explanation:
      'True. One altered copy is sufficient to cause an autosomal dominant condition; an Hh × hh cross yields a 50% chance per pregnancy of passing on the altered allele (H).',
    reference: 'Student Reading Material, Section 5 (Autosomal Dominant)',
  },
  {
    id: 'gd-08',
    topicId: 'genetic-disorders',
    type: 'tf',
    prompt:
      'In X-linked inheritance, fathers pass their X chromosome to their sons and their Y chromosome to their daughters.',
    correctAnswer: false,
    explanation:
      'False. Fathers pass their X chromosome to their daughters and their Y chromosome to their sons, so male-to-male transmission does not occur in X-linked traits.',
    reference: 'Student Reading Material, Section 5 (X-Linked Disorders)',
  },
  {
    id: 'gd-09',
    topicId: 'genetic-disorders',
    type: 'tf',
    prompt:
      'Chromosomal microarray is a laboratory method that surveys many genomic regions for copy-number gains and losses.',
    correctAnswer: true,
    explanation:
      'True. Chromosomal microarray focuses on genomic copy-number changes (deletions and duplications) across many regions.',
    reference: 'Student Reading Material, Section 11 & Advance Reading Material, p. 6',
  },
  {
    id: 'gd-10',
    topicId: 'genetic-disorders',
    type: 'tf',
    prompt:
      'In a typical karyotyping workflow, dividing cells are arrested in interphase before staining and arranging chromosomes.',
    correctAnswer: false,
    explanation:
      'False. In karyotyping, cells are arrested in metaphase (when chromosomes are condensed and visible), stained, and arranged in homologous pairs by size, banding pattern, and centromere position.',
    reference: 'Student Reading Material, Section 11 (Karyotyping)',
  },

  // 5 Identification
  {
    id: 'gd-11',
    topicId: 'genetic-disorders',
    type: 'identification',
    prompt:
      'What Latin term describes a newly occurring genetic variant that arises in an egg, sperm, or early embryo and is usually not detected in either parent’s routine blood sample (as often seen in achondroplasia)?',
    canonicalAnswer: 'De novo',
    acceptedAnswers: ['de novo change', 'de novo variant', 'de novo mutation'],
    hint: 'Two words meaning "anew".',
    explanation:
      'A de novo genetic change is a newly occurring variant not inherited from either parent’s somatic genetic material, which explains why family history is often absent.',
    reference: 'Student Reading Material, Sections 2 & 3',
  },
  {
    id: 'gd-12',
    topicId: 'genetic-disorders',
    type: 'identification',
    prompt:
      'Identify the gene listed in the lecture whose pathogenic variant causes achondroplasia (disproportionate short stature).',
    canonicalAnswer: 'FGFR3',
    acceptedAnswers: ['FGFR3 gene'],
    hint: 'Fibroblast growth factor receptor 3 symbol.',
    explanation:
      'Achondroplasia is associated with variants in the FGFR3 gene, resulting in disproportionate short stature.',
    reference: 'Student Reading Material, Section 6 (Examples of Single-Gene Disorders)',
  },
  {
    id: 'gd-13',
    topicId: 'genetic-disorders',
    type: 'identification',
    prompt:
      'Name the common cellular mechanism behind aneuploidy in which chromosomes or sister chromatids fail to separate properly during cell division.',
    canonicalAnswer: 'Nondisjunction',
    acceptedAnswers: ['chromosomal nondisjunction', 'non-disjunction'],
    hint: 'Failure of disjunction.',
    explanation:
      'Nondisjunction during cell division leads to gametes or cells with an extra chromosome (trisomy) or a missing chromosome (monosomy).',
    reference: 'Student Reading Material, Section 7 (Numerical Abnormalities: Aneuploidy)',
  },
  {
    id: 'gd-14',
    topicId: 'genetic-disorders',
    type: 'identification',
    prompt:
      'Write the standard karyotype designation for Turner syndrome (one X chromosome and 45 total chromosomes).',
    canonicalAnswer: '45,X',
    acceptedAnswers: ['45, X', '45X', '45,XO'],
    hint: 'Format: total chromosomes, sex chromosome(s).',
    explanation:
      'Turner syndrome is characterized by monosomy X, represented by the karyotype 45,X (45 total chromosomes with a single X chromosome).',
    reference: 'Student Reading Material, Section 7 & Advance Reading Material, p. 6',
  },
  {
    id: 'gd-15',
    topicId: 'genetic-disorders',
    type: 'identification',
    prompt:
      'What genetic term refers to the proportion of individuals with a particular genotype who actually show the associated phenotype?',
    canonicalAnswer: 'Penetrance',
    acceptedAnswers: ['genetic penetrance'],
    hint: 'Often contrasted with expressivity.',
    explanation:
      'Penetrance is the proportion of individuals carrying a particular genotype who express the associated phenotype.',
    reference: 'Student Reading Material, Section 10',
  },
];
