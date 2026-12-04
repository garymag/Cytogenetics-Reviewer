import type { Question } from '../../types/quiz';

export const GENE_THERAPY_QUESTIONS: Question[] = [
  // 5 Multiple Choice
  {
    id: 'gt-01',
    topicId: 'gene-therapy',
    type: 'mcq',
    prompt:
      'Which matching correctly describes the three broad gene-therapy strategies presented in the lecture?',
    options: [
      'Gene addition supplies a working copy; gene editing alters DNA sequence; gene silencing blocks a harmful gene',
      'Gene addition blocks a harmful gene; gene editing inserts a full plasmid; gene silencing edits CRISPR targets',
      'Gene addition uses electroporation; gene editing uses viral AAV capsids; gene silencing modifies embryo DNA',
      'Gene addition duplicates chromosomes; gene editing degrades mRNA transcripts; gene silencing adds exons back',
    ],
    correctIndex: 0,
    explanation:
      'Gene addition supplies a working gene copy, gene editing modifies an existing DNA sequence (e.g., via CRISPR-Cas systems), and gene silencing reduces or blocks an unwanted/harmful gene expression. They are not interchangeable.',
    reference: 'DNA Technology & Gene Therapy, Slide 21',
  },
  {
    id: 'gt-02',
    topicId: 'gene-therapy',
    type: 'mcq',
    prompt:
      'Which option lists ONLY viral vectors used to deliver genetic material in gene therapy?',
    options: [
      'Lipid nanoparticles, electroporation, and plasmid DNA',
      'AAV vectors, lipid nanoparticles, and chemical carriers',
      'AAV vectors, lentiviral vectors, and adenoviral vectors',
      'Electroporation, lentiviral vectors, and CRISPR-Cas9 RNA',
    ],
    correctIndex: 2,
    explanation:
      'Viral vectors include adeno-associated virus (AAV), lentiviral vectors, and adenoviral vectors because viruses naturally enter cells. Lipid nanoparticles, chemical delivery systems, and physical methods like electroporation are non-viral delivery approaches.',
    reference: 'DNA Technology & Gene Therapy, Slide 23 & Advance Reading Material, p. 11',
  },
  {
    id: 'gt-03',
    topicId: 'gene-therapy',
    type: 'mcq',
    prompt:
      'How does somatic gene therapy differ from germline gene therapy?',
    options: [
      'Somatic targets gametes and is heritable; germline targets body cells and affects one treated patient',
      'Somatic uses non-viral delivery vectors; germline uses viral vectors across routine clinical hospital care',
      'Somatic and germline therapies are both established standard treatments for inherited blood disorders',
      'Somatic targets body cells in one patient; germline targets reproductive cells and may be heritable',
    ],
    correctIndex: 3,
    explanation:
      'Somatic gene therapy targets body cells of the treated individual (non-heritable) and includes approved treatments for selected conditions. Germline gene therapy targets reproductive cells or early embryos, could affect future generations, raises major ethical questions, and is not an established clinical treatment in humans.',
    reference: 'DNA Technology & Gene Therapy, Slide 24; Advance Reading Material, p. 11',
  },
  {
    id: 'gt-04',
    topicId: 'gene-therapy',
    type: 'mcq',
    prompt:
      'Which set of conditions is cited in the lecture as diseases in which gene therapy is used or investigated, alongside key challenges?',
    options: [
      'Trisomy 21 and Turner syndrome; challenges include missing restriction enzymes and low Taq yield',
      'SMA, sickle cell disease, and hemophilia; challenges include high cost, immunity, and delivery',
      'Type 2 diabetes and hypertension; challenges include poor metaphase spreads and stain fading',
      'Albinism and PKU; challenges include rapid plasmid loss and non-heritable somatic cell division',
    ],
    correctIndex: 1,
    explanation:
      'The lecture lists SMA, certain inherited retinal disorders, hemophilia, sickle cell disease, and beta-thalassemia as conditions where gene therapy is approved or investigated, and highlights high cost/unequal access, immune reactions, delivery challenges, unintended edits, and long-term safety monitoring.',
    reference: 'DNA Technology & Gene Therapy, Slides 25 & 27',
  },
  {
    id: 'gt-05',
    topicId: 'gene-therapy',
    type: 'mcq',
    prompt:
      'In the spider-goat example (prompted by Lisa Jean Moore’s Our Transgenic Future, 2022), how is the biomaterial produced and what must still be evaluated?',
    options: [
      'Goats spin spider webs from salivary glands, proving the genetic modification needs no safety review',
      'Mammary cells secrete silk protein into milk, while welfare, stability, and access still need review',
      'Spider DNA is mixed into collected goat milk afterward, avoiding any transgenic embryo modification',
      'Goat skeletal muscle cells convert milk lactose into insulin, requiring standard pasteurization checks',
    ],
    correctIndex: 1,
    explanation:
      'In the spider-goat example, the spider-silk gene with mammary regulatory sequences is introduced into a developing goat so mammary cells secrete spider-silk protein into milk (the goat does not spin webs). Even when protein production succeeds, genetic stability, animal welfare, ecological risk, and fairness/access require oversight.',
    reference: 'DNA Technology & Gene Therapy, Slides 28–33',
  },

  // 5 True or False
  {
    id: 'gt-06',
    topicId: 'gene-therapy',
    type: 'tf',
    prompt:
      'Identifying a pathogenic genetic variant in a patient automatically means that gene therapy is available and clinically appropriate.',
    correctAnswer: false,
    explanation:
      'False. The lecture explicitly cautions: "Identifying a variant does not automatically mean gene therapy is available or appropriate." Mechanism, delivery feasibility, safety, and ethics must all be considered.',
    reference: 'DNA Technology & Gene Therapy, Slides 26 & 35',
  },
  {
    id: 'gt-07',
    topicId: 'gene-therapy',
    type: 'tf',
    prompt:
      'Germline gene therapy is currently an established standard clinical treatment in humans.',
    correctAnswer: false,
    explanation:
      'False. Somatic gene therapy is used in approved treatments for selected conditions, whereas germline gene therapy is not an established clinical treatment in humans and raises ethical and societal concerns across generations.',
    reference: 'DNA Technology & Gene Therapy, Slide 24 & Advance Reading Material, p. 11',
  },
  {
    id: 'gt-08',
    topicId: 'gene-therapy',
    type: 'tf',
    prompt:
      'A genetically engineered spider goat produces actual spider webs.',
    correctAnswer: false,
    explanation:
      'False. As emphasized in the lecture’s oral check: the spider goat does not spin a spider web; instead, its mammary cells secrete spider-silk protein into its milk.',
    reference: 'DNA Technology & Gene Therapy, Slides 29 & 33',
  },
  {
    id: 'gt-09',
    topicId: 'gene-therapy',
    type: 'tf',
    prompt:
      'A successful protein-production result in a transgenic animal automatically proves that every aspect of the genetic modification is safe and ethically acceptable.',
    correctAnswer: false,
    explanation:
      'False. Scientific capability and protein-production success do not prove safety or ethical acceptability; long-term monitoring, animal welfare, ecological risk, informed consent, and equitable access must be evaluated.',
    reference: 'DNA Technology & Gene Therapy, Slides 30 & 33',
  },
  {
    id: 'gt-10',
    topicId: 'gene-therapy',
    type: 'tf',
    prompt:
      'Lipid nanoparticles (LNPs) and physical methods such as electroporation are examples of non-viral gene delivery systems.',
    correctAnswer: true,
    explanation:
      'True. Non-viral delivery methods do not use viral carriers and include lipid nanoparticles, chemical delivery systems, and physical methods such as electroporation.',
    reference: 'DNA Technology & Gene Therapy, Slide 23 & Advance Reading Material, p. 11',
  },

  // 5 Identification
  {
    id: 'gt-11',
    topicId: 'gene-therapy',
    type: 'identification',
    prompt:
      'Which broad gene-therapy strategy introduces a functional copy of a gene to compensate for a defective or missing gene ("supply a working instruction")?',
    canonicalAnswer: 'Gene addition',
    acceptedAnswers: ['addition'],
    hint: 'One of the three broad gene-therapy strategies.',
    explanation:
      'Gene addition introduces a functional gene copy to supply a working instruction when an endogenous gene is defective or missing.',
    reference: 'DNA Technology & Gene Therapy, Slide 21; Advance Reading Material, p. 10',
  },
  {
    id: 'gt-12',
    topicId: 'gene-therapy',
    type: 'identification',
    prompt:
      'Which broad gene-therapy strategy reduces or blocks the expression of a harmful or abnormal gene ("reduce an unwanted instruction")?',
    canonicalAnswer: 'Gene silencing',
    acceptedAnswers: ['silencing'],
    hint: 'Reduces or blocks an unwanted gene instruction.',
    explanation:
      'Gene silencing targets and reduces or blocks expression of a harmful or abnormal gene.',
    reference: 'DNA Technology & Gene Therapy, Slide 21; Advance Reading Material, p. 10',
  },
  {
    id: 'gt-13',
    topicId: 'gene-therapy',
    type: 'identification',
    prompt:
      'Identify the category of gene therapy that targets body cells, affects only the treated individual, and is not normally passed to offspring.',
    canonicalAnswer: 'Somatic gene therapy',
    acceptedAnswers: ['somatic', 'somatic therapy'],
    hint: 'Contrasted with germline gene therapy.',
    explanation:
      'Somatic gene therapy modifies body cells rather than reproductive cells or early embryos, so the changes are not normally heritable.',
    reference: 'DNA Technology & Gene Therapy, Slide 24; Advance Reading Material, p. 11',
  },
  {
    id: 'gt-14',
    topicId: 'gene-therapy',
    type: 'identification',
    prompt:
      'Name the physical non-viral gene delivery method specifically cited in the lecture alongside lipid nanoparticles and chemical delivery systems.',
    canonicalAnswer: 'Electroporation',
    acceptedAnswers: [],
    hint: 'Uses an electrical pulse to help genetic material enter cells.',
    explanation:
      'Electroporation is listed as a physical non-viral delivery method for introducing genetic material into target cells without viral carriers.',
    reference: 'DNA Technology & Gene Therapy, Slide 23; Advance Reading Material, p. 11',
  },
  {
    id: 'gt-15',
    topicId: 'gene-therapy',
    type: 'identification',
    prompt:
      'Name the gene-editing technology system explicitly mentioned in the lecture for modifying specific DNA sequences ("change the existing instruction").',
    canonicalAnswer: 'CRISPR-Cas',
    acceptedAnswers: ['CRISPR-Cas9', 'CRISPR', 'CRISPR/Cas9', 'CRISPR/Cas'],
    hint: 'An acronym for a bacterial-derived genome editing system.',
    explanation:
      'Gene editing modifies specific DNA sequences using technologies such as CRISPR-Cas / CRISPR-Cas9 systems.',
    reference: 'DNA Technology & Gene Therapy, Slide 21; Advance Reading Material, p. 10',
  },
];
