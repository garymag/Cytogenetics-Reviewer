import type { Question } from '../../types/quiz';

export const TRANSCRIPTION_QUESTIONS: Question[] = [
  // 5 Multiple Choice
  {
    id: 'tr-01',
    topicId: 'transcription',
    type: 'mcq',
    prompt:
      'During transcription elongation, in what directions do RNA polymerase read the DNA template strand and synthesize the new RNA molecule?',
    options: [
      'Reads DNA template 3′ → 5′; synthesizes RNA 5′ → 3′',
      'Reads DNA template 5′ → 3′; synthesizes RNA 3′ → 5′',
      'Reads DNA template 5′ → 3′; synthesizes RNA 5′ → 3′',
      'Reads DNA template 3′ → 5′; synthesizes RNA 3′ → 5′',
    ],
    correctIndex: 0,
    explanation:
      'RNA polymerase moves along the DNA template (antisense) strand in the 3′ → 5′ direction while adding ribonucleotides to the 3′ end, synthesizing RNA 5′ → 3′.',
    reference: 'Transcription & Translation, Slides 6 & 9',
  },
  {
    id: 'tr-02',
    topicId: 'transcription',
    type: 'mcq',
    prompt:
      'Which statement best describes the function of the 5′ cap added to eukaryotic pre-mRNA?',
    options: [
      'It removes non-coding introns and joins coding exons together',
      'It protects mRNA from enzymatic breakdown, aids nuclear export, and helps ribosome recognition',
      'It adds a long sequence of adenine nucleotides to the 3′ end after cleavage',
      'It terminates transcription downstream of the polyadenylation signal',
    ],
    correctIndex: 1,
    explanation:
      'The 5′ cap (7-methylguanosine, m7G) protects mRNA from degradation by enzymes, assists export from the nucleus, and helps the ribosome recognize and attach to mRNA during translation.',
    reference: 'Transcription & Translation, Slide 11 (Structure of eukaryotic mRNA)',
  },
  {
    id: 'tr-03',
    topicId: 'transcription',
    type: 'mcq',
    prompt:
      'How does alternative splicing increase protein diversity in eukaryotic cells?',
    options: [
      'By switching the DNA template strand from antisense to sense during elongation',
      'By allowing one gene to produce different mRNA and protein isoforms',
      'By replacing thymine with uracil after the mRNA exits the nuclear pore',
      'By adding multiple 7-methylguanosine caps at internal exons',
    ],
    correctIndex: 1,
    explanation:
      'Alternative splicing selectively joins different combinations of exons from a single pre-mRNA transcript, enabling one gene to generate distinct mRNA and protein isoforms.',
    reference: 'Transcription & Translation, Slide 12 (Introns, Exons, and Splicing)',
  },
  {
    id: 'tr-04',
    topicId: 'transcription',
    type: 'mcq',
    prompt:
      'Which comparison accurately contrasts transcription in prokaryotes versus eukaryotes?',
    options: [
      'Prokaryotic transcription occurs in the nucleus, whereas eukaryotic transcription occurs in the cytoplasm',
      'Prokaryotes use multiple nuclear RNA polymerases, whereas eukaryotes use a single RNA polymerase',
      'Prokaryotic transcription and translation can be coupled, whereas eukaryotic transcription occurs in the nucleus and pre-mRNA undergoes capping, splicing, and polyadenylation',
      'Eukaryotic pre-mRNA is translated immediately without leaving the nucleus',
    ],
    correctIndex: 2,
    explanation:
      'Prokaryotes lack a nucleus so transcription and translation occur in the cytoplasm and can be coupled; eukaryotes transcribe in the nucleus using multiple nuclear RNA polymerases and process pre-mRNA (capping, splicing, polyadenylation) before export.',
    reference: 'Transcription & Translation, Slide 14 (Transcription in Prokaryotes vs Eukaryotes)',
  },
  {
    id: 'tr-05',
    topicId: 'transcription',
    type: 'mcq',
    prompt:
      'Given the template DNA strand 3′–TAC GGA CTT ACT–5′, what is the complementary mRNA sequence in the 5′ → 3′ direction?',
    options: [
      '5′–ATG CCT GAA TGA–3′',
      '5′–AUG CCU GAA UGA–3′',
      '5′–UAC GGA CUU ACU–3′',
      '5′–AGU AAG UCC GUA–3′',
    ],
    correctIndex: 1,
    explanation:
      'Using complementary base pairing (DNA A→U, T→A, C→G, G→C) from the 3′→5′ template TAC GGA CTT ACT yields 5′–AUG CCU GAA UGA–3′.',
    reference: 'Transcription & Translation, Guided Practice 1 (Slide 15)',
  },

  // 5 True or False
  {
    id: 'tr-06',
    topicId: 'transcription',
    type: 'tf',
    prompt:
      'The coding (sense) strand of DNA has the same nucleotide sequence as the RNA transcript, except DNA contains thymine (T) where RNA contains uracil (U).',
    correctAnswer: true,
    explanation:
      'True. Because RNA polymerase builds RNA complementary to the template (antisense) strand, the resulting RNA matches the opposite coding (sense) DNA strand with U in place of T.',
    reference: 'Transcription & Translation, Slide 6 (Foundation: DNA, Gene, and Strands)',
  },
  {
    id: 'tr-07',
    topicId: 'transcription',
    type: 'tf',
    prompt:
      'The initial RNA transcript released immediately after RNA polymerase II terminates transcription in eukaryotes is already mature mRNA ready for translation.',
    correctAnswer: false,
    explanation:
      'False. For eukaryotic protein-coding genes, the initial transcript is pre-mRNA and is not yet mature mRNA; it must undergo 5′ capping, 3′ polyadenylation, and splicing in the nucleus.',
    reference: 'Transcription & Translation, Slides 6, 10 & 11',
  },
  {
    id: 'tr-08',
    topicId: 'transcription',
    type: 'tf',
    prompt:
      'Enhancers and silencers can influence transcription from a distance through DNA looping and regulatory proteins.',
    correctAnswer: true,
    explanation:
      'True. While transcription machinery assembles at the promoter, distant enhancers and silencers can regulate transcription via DNA looping and bound regulatory proteins.',
    reference: 'Transcription & Translation, Slide 8 (Promoters and Transcription Initiation)',
  },
  {
    id: 'tr-09',
    topicId: 'transcription',
    type: 'tf',
    prompt:
      'Errors in RNA processing can only cause disease if the DNA coding sequence itself is mutated.',
    correctAnswer: false,
    explanation:
      'False. Errors in RNA processing (such as abnormal splicing, as seen in certain forms of beta-thalassemia) may cause disease even when the DNA coding sequence is unchanged.',
    reference: 'Transcription & Translation, Slide 13 & Advance Reading Material, p. 2',
  },
  {
    id: 'tr-10',
    topicId: 'transcription',
    type: 'tf',
    prompt:
      'In eukaryotic cells, transcription primarily occurs in the nucleus, whereas mature mRNA is exported through nuclear pores to the cytoplasm for translation.',
    correctAnswer: true,
    explanation:
      'True. Eukaryotic transcription and pre-mRNA processing take place in the nucleus, and mature mRNA exits through nuclear pores for translation in the cytoplasm or on the rough ER.',
    reference: 'Transcription & Translation, Slides 11 & 14; Advance Reading Material, p. 2',
  },

  // 5 Identification
  {
    id: 'tr-11',
    topicId: 'transcription',
    type: 'identification',
    prompt:
      'Name the enzyme that synthesizes RNA from a DNA template by catalyzing phosphodiester-bond formation between ribonucleotides.',
    canonicalAnswer: 'RNA polymerase',
    acceptedAnswers: ['DNA-dependent RNA polymerase', 'RNA polymerase II'],
    hint: 'Use the general enzyme name listed in the transcription molecular players.',
    explanation:
      'RNA polymerase (including RNA polymerase II for eukaryotic protein-coding genes) synthesizes RNA from the DNA template using ribonucleoside triphosphates (ATP, GTP, CTP, UTP).',
    reference: 'Transcription & Translation, Slides 6 & 7',
  },
  {
    id: 'tr-12',
    topicId: 'transcription',
    type: 'identification',
    prompt:
      'What do you call the specific DNA strand that is read by RNA polymerase in the 3′ → 5′ direction to synthesize complementary RNA?',
    canonicalAnswer: 'Template strand',
    acceptedAnswers: [
      'antisense strand',
      'template',
      'DNA template strand',
      'template (antisense) strand',
    ],
    hint: 'Also referred to as the antisense strand.',
    explanation:
      'RNA polymerase reads the template (antisense) strand 3′ → 5′ to synthesize a complementary, antiparallel RNA transcript 5′ → 3′.',
    reference: 'Transcription & Translation, Slides 6 & 33',
  },
  {
    id: 'tr-13',
    topicId: 'transcription',
    type: 'identification',
    prompt:
      'Identify the modified guanine nucleotide attached to the 5′ end of eukaryotic mRNA to form the 5′ cap.',
    canonicalAnswer: '7-methylguanosine',
    acceptedAnswers: ['m7G', '7-methylguanosine (m7G)', '7-methyl GTP', '7 methylguanosine'],
    hint: 'Abbreviated m7G.',
    explanation:
      'The 5′ cap is 7-methylguanosine (m7G), which protects mRNA from enzymatic degradation, aids nuclear export, and supports ribosome recognition.',
    reference: 'Transcription & Translation, Slides 11 & 33',
  },
  {
    id: 'tr-14',
    topicId: 'transcription',
    type: 'identification',
    prompt:
      'What are the non-coding intervening RNA segments that are removed from eukaryotic pre-mRNA during splicing?',
    canonicalAnswer: 'Introns',
    acceptedAnswers: ['intron'],
    hint: 'Exons are retained; these are removed.',
    explanation:
      'Introns are intervening non-coding RNA segments excised during splicing, while exons are retained and joined together in mature mRNA.',
    reference: 'Transcription & Translation, Slides 11, 12 & Advance Reading Material, p. 3',
  },
  {
    id: 'tr-15',
    topicId: 'transcription',
    type: 'identification',
    prompt:
      'Name the complex composed of small nuclear RNAs (snRNAs) and proteins that recognizes splice sites during RNA splicing.',
    canonicalAnswer: 'Spliceosome',
    acceptedAnswers: ['the spliceosome'],
    hint: 'Ends in "-some", named for splicing.',
    explanation:
      'The spliceosome is a complex of small nuclear RNAs and proteins that recognizes splice sites to remove introns and join exons.',
    reference: 'Transcription & Translation, Slide 12 (Introns, Exons, and Splicing)',
  },
];
