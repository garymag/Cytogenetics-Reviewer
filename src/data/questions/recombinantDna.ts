import type { Question } from '../../types/quiz';

export const RECOMBINANT_DNA_QUESTIONS: Question[] = [
  // 5 Multiple Choice
  {
    id: 'rd-01',
    topicId: 'recombinant-dna',
    type: 'mcq',
    prompt:
      'How does recombinant DNA technology relate to the broader field of genetic engineering?',
    options: [
      'Genetic engineering is a single step inside recombinant DNA technology',
      'Recombinant DNA technology is one specific molecular technique (combining DNA from different sources) within the broader field of genetic engineering',
      'Genetic engineering applies only to human gene therapy, while recombinant DNA applies only to agriculture',
      'The two terms are completely unrelated and use no overlapping molecular tools',
    ],
    correctIndex: 1,
    explanation:
      'Genetic engineering is the broad process of deliberately modifying an organism’s genetic material (inserting, deleting, or editing genes), whereas recombinant DNA technology is a specific molecular technique within it that combines DNA from different sources using vectors, restriction enzymes, and DNA ligase.',
    reference: 'Student Reading Material, Section 13 (Comparison Table)',
  },
  {
    id: 'rd-02',
    topicId: 'recombinant-dna',
    type: 'mcq',
    prompt:
      'How do sticky ends differ from blunt ends when restriction enzymes cut DNA?',
    options: [
      'Sticky ends are formed by DNA ligase, whereas blunt ends are formed by plasmids',
      'Sticky ends are produced by staggered cuts leaving short single-stranded overhangs that can base-pair, whereas blunt ends result when both strands are cut at the same position leaving no overhang',
      'Sticky ends prevent base pairing with complementary vectors, whereas blunt ends always base-pair spontaneously',
      'Sticky ends occur only in RNA transcripts, whereas blunt ends occur only in bacterial chromosomes',
    ],
    correctIndex: 1,
    explanation:
      'Staggered cuts by restriction enzymes generate sticky ends with short single-stranded overhangs capable of base-pairing with complementary ends; cutting both DNA strands at the exact same position produces blunt ends with no overhang.',
    reference: 'Student Reading Material, Section 14 (The Molecular Toolkit)',
  },
  {
    id: 'rd-03',
    topicId: 'recombinant-dna',
    type: 'mcq',
    prompt:
      'Which sequence lists the five steps of the recombinant DNA workflow in the correct order?',
    options: [
      'DNA cutting → Gene identification → Transformation → DNA joining → Selection and expression',
      'Gene identification → DNA joining → DNA cutting → Selection and expression → Transformation',
      'Gene identification → DNA cutting → DNA joining → Transformation → Selection and expression',
      'Transformation → Gene identification → DNA cutting → DNA joining → Selection and expression',
    ],
    correctIndex: 2,
    explanation:
      'The 5-step recombinant DNA workflow is: (1) Gene identification, (2) DNA cutting with restriction enzymes, (3) DNA joining with DNA ligase, (4) Transformation into a host cell, and (5) Selection and expression of the desired gene product.',
    reference: 'Student Reading Material, Section 16 & Advance Reading Material, p. 7',
  },
  {
    id: 'rd-04',
    topicId: 'recombinant-dna',
    type: 'mcq',
    prompt:
      'Which combination of features makes a DNA vector especially useful in recombinant DNA technology?',
    options: [
      'A ribosome binding site only, no origin of replication, and a stop codon at the 5′ cap',
      'An origin of replication, a selectable marker, and a site for insertion of the gene of interest',
      'A centromere, telomeres, and a poly-A polymerase enzyme',
      'A reverse transcriptase domain and a mitotic spindle attachment',
    ],
    correctIndex: 1,
    explanation:
      'Useful vector features include an origin of replication (so the vector can be copied), a selectable marker (to identify host cells carrying the construct), and a site for inserting the gene of interest.',
    reference: 'Student Reading Material, Section 14 (The Molecular Toolkit)',
  },
  {
    id: 'rd-05',
    topicId: 'recombinant-dna',
    type: 'mcq',
    prompt:
      'In the worked example of recombinant human insulin production, what must occur after selected bacterial or yeast host cells express the insulin protein?',
    options: [
      'The living bacteria are injected directly into patients with diabetes',
      'The protein is recovered, purified, and tested for identity, activity, and quality before medical use',
      'The plasmid is removed from the protein using restriction enzymes and discarded',
      'The insulin gene is converted back into RNA inside the patient’s bloodstream',
    ],
    correctIndex: 1,
    explanation:
      'After host cells express the inserted human insulin gene, the product must be recovered, purified, and tested for identity, activity (potency), purity, and safety/quality prior to medical use.',
    reference: 'Student Reading Material, Sections 17 & 18',
  },

  // 5 True or False
  {
    id: 'rd-06',
    topicId: 'recombinant-dna',
    type: 'tf',
    prompt:
      'A plasmid is one type of vector, and every vector used to transport genetic material into a host cell is a plasmid.',
    correctAnswer: false,
    explanation:
      'False. As emphasized in the reading material, a plasmid is one type of vector, but not every vector is a plasmid—for example, viral vectors are also used to transport genetic material.',
    reference: 'Student Reading Material, Section 14',
  },
  {
    id: 'rd-07',
    topicId: 'recombinant-dna',
    type: 'tf',
    prompt:
      'DNA ligase cuts DNA at specific recognition sequences and is commonly described as "molecular scissors."',
    correctAnswer: false,
    explanation:
      'False. Restriction enzymes are the "molecular scissors" that cut DNA at specific sequences; DNA ligase joins DNA fragments together by sealing breaks in the sugar-phosphate backbone.',
    reference: 'Student Reading Material, Section 14 & Advance Reading Material, p. 7',
  },
  {
    id: 'rd-08',
    topicId: 'recombinant-dna',
    type: 'tf',
    prompt:
      'Transformation is the process of introducing recombinant DNA into a bacterial host cell.',
    correctAnswer: true,
    explanation:
      'True. Transformation refers to introducing the recombinant DNA construct (such as a recombinant plasmid) into a suitable bacterial host cell.',
    reference: 'Student Reading Material, Sections 15 & 16',
  },
  {
    id: 'rd-09',
    topicId: 'recombinant-dna',
    type: 'tf',
    prompt:
      'Once a gene is inserted into a host cell, proper protein folding and functional expression are guaranteed.',
    correctAnswer: false,
    explanation:
      'False. Successful insertion and expression are not guaranteed; host cells may fail to produce a correctly folded or functional protein product, which is why testing for identity, purity, potency, and safety is essential.',
    reference: 'Student Reading Material, Section 18 (Limitations & Responsible Use)',
  },
  {
    id: 'rd-10',
    topicId: 'recombinant-dna',
    type: 'tf',
    prompt:
      'Plasmids are small, usually circular DNA molecules found in many bacteria, separate from the main bacterial chromosome.',
    correctAnswer: true,
    explanation:
      'True. Plasmids exist independently of the bacterial chromosome and are widely used as vectors in recombinant DNA construction.',
    reference: 'Student Reading Material, Section 14 & Advance Reading Material, p. 12',
  },

  // 5 Identification
  {
    id: 'rd-11',
    topicId: 'recombinant-dna',
    type: 'identification',
    prompt:
      'What molecular tools are often called "molecular scissors" because they recognize specific DNA sequences and cut DNA at particular sites?',
    canonicalAnswer: 'Restriction enzymes',
    acceptedAnswers: [
      'restriction enzyme',
      'restriction endonuclease',
      'restriction endonucleases',
    ],
    hint: 'They can produce sticky or blunt ends.',
    explanation:
      'Restriction enzymes recognize specific DNA sequences and cleave DNA at those sites, producing compatible sticky or blunt ends for cloning.',
    reference: 'Student Reading Material, Section 14 & Advance Reading Material, p. 7',
  },
  {
    id: 'rd-12',
    topicId: 'recombinant-dna',
    type: 'identification',
    prompt:
      'Name the enzyme that joins DNA fragments together by sealing breaks in the sugar-phosphate backbone during recombinant DNA construction.',
    canonicalAnswer: 'DNA ligase',
    acceptedAnswers: ['ligase'],
    hint: 'Restriction enzymes cut; this enzyme joins.',
    explanation:
      'DNA ligase covalently joins the gene of interest to the prepared vector by sealing breaks in the sugar-phosphate backbone.',
    reference: 'Student Reading Material, Section 14 & Advance Reading Material, p. 12',
  },
  {
    id: 'rd-13',
    topicId: 'recombinant-dna',
    type: 'identification',
    prompt:
      'Which step in host-cell handling involves identifying cells that carry the desired recombinant construct, often using a selectable marker?',
    canonicalAnswer: 'Selection',
    acceptedAnswers: ['cell selection'],
    hint: 'Occurs after transformation and alongside expression.',
    explanation:
      'Selection identifies host cells that successfully took up the recombinant construct, typically through a selectable marker carried on the vector.',
    reference: 'Student Reading Material, Sections 15 & 16',
  },
  {
    id: 'rd-14',
    topicId: 'recombinant-dna',
    type: 'identification',
    prompt:
      'What term refers to the short single-stranded DNA overhangs created by staggered restriction enzyme cuts that can base-pair with complementary ends?',
    canonicalAnswer: 'Sticky ends',
    acceptedAnswers: ['sticky end', 'cohesive ends', 'cohesive end'],
    hint: 'Contrasted with blunt ends.',
    explanation:
      'Sticky ends are single-stranded overhangs produced by staggered cuts that facilitate base-pairing between insert DNA and vector DNA prior to ligation.',
    reference: 'Student Reading Material, Section 14',
  },
  {
    id: 'rd-15',
    topicId: 'recombinant-dna',
    type: 'identification',
    prompt:
      'What term describes the process by which a host cell uses the inserted recombinant genetic information to produce the desired RNA or protein?',
    canonicalAnswer: 'Expression',
    acceptedAnswers: ['gene expression'],
    hint: 'Paired with selection in the final step of the recombinant DNA workflow.',
    explanation:
      'Expression is the synthesis of the desired RNA or protein product (such as human insulin) from the inserted recombinant DNA inside the host cell.',
    reference: 'Student Reading Material, Sections 15 & 16',
  },
];
