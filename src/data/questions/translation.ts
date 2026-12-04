import type { Question } from '../../types/quiz';

export const TRANSLATION_QUESTIONS: Question[] = [
  // 5 Multiple Choice
  {
    id: 'tl-01',
    topicId: 'translation',
    type: 'mcq',
    prompt:
      'In the standard genetic code, how are the 64 possible three-nucleotide mRNA codons distributed?',
    options: [
      '60 specify amino acids and 4 serve as stop codons',
      '61 specify amino acids and 3 serve as stop codons (UAA, UAG, UGA)',
      '62 specify amino acids and 2 serve as start codons',
      '64 specify amino acids, with AUG acting as both start and stop',
    ],
    correctIndex: 1,
    explanation:
      'There are 64 possible codons: 61 specify amino acids and 3 (UAA, UAG, and UGA) are stop codons. The code is degenerate because multiple codons can specify the same amino acid.',
    reference: 'Transcription & Translation, Slide 19 & Advance Reading Material, p. 4',
  },
  {
    id: 'tl-02',
    topicId: 'translation',
    type: 'mcq',
    prompt:
      'Which matching correctly describes the three functional tRNA binding sites of a ribosome?',
    options: [
      'A site: exiting uncharged tRNA; P site: incoming aminoacyl-tRNA; E site: growing peptide chain',
      'A site: incoming aminoacyl-tRNA; P site: tRNA holding the growing peptide chain; E site: exiting uncharged tRNA',
      'A site: mRNA 5′ cap binding; P site: poly-A tail binding; E site: release factor synthesis',
      'A site: peptide bond hydrolysis; P site: DNA template reading; E site: aminoacyl-tRNA entry',
    ],
    correctIndex: 1,
    explanation:
      'In the ribosome, the A (aminoacyl) site receives incoming aminoacyl-tRNA, the P (peptidyl) site holds the tRNA attached to the growing polypeptide chain, and the E (exit) site releases empty/uncharged tRNA.',
    reference: 'Transcription & Translation, Slides 21 & 34',
  },
  {
    id: 'tl-03',
    topicId: 'translation',
    type: 'mcq',
    prompt:
      'During eukaryotic translation initiation, where does the initiator tRNA carrying methionine pair with the AUG start codon?',
    options: [
      'In the A site after the large subunit binds first',
      'In the P site after the small subunit scans from the 5′ cap to AUG in a Kozak context',
      'In the E site prior to mRNA nuclear export',
      'Directly on the rough ER membrane without a small ribosomal subunit',
    ],
    correctIndex: 1,
    explanation:
      'In eukaryotes, the small ribosomal subunit with initiation factors recognizes the 5′ cap and scans to an AUG start codon in a Kozak context; the initiator tRNA carrying methionine pairs with AUG in the P site before the large subunit joins.',
    reference: 'Transcription & Translation, Slide 22 (Translation Initiation)',
  },
  {
    id: 'tl-04',
    topicId: 'translation',
    type: 'mcq',
    prompt:
      'Which type of DNA variant alters the amino acid sequence of a protein by changing one encoded amino acid to another (as seen in sickle cell disease)?',
    options: [
      'Synonymous variant',
      'Nonsense variant',
      'Missense variant',
      'Promoter variant',
    ],
    correctIndex: 2,
    explanation:
      'Missense variants change an encoded amino acid (in sickle cell disease, an HBB missense variant changes beta-globin amino acid 6 from glutamic acid to valine, forming HbS). Synonymous variants do not change the amino acid, and nonsense variants create premature stop codons.',
    reference: 'Transcription & Translation, Slides 27 & 29',
  },
  {
    id: 'tl-05',
    topicId: 'translation',
    type: 'mcq',
    prompt:
      'Which clinical mechanism explains beta-thalassemia as described in the lecture?',
    options: [
      'An HBB missense variant turns glutamic acid into valine, causing HbS polymerization when deoxygenated',
      'HBB gene variants reduce or abolish beta-globin production, causing globin-chain imbalance and ineffective erythropoiesis',
      'Deletion of chromosome 21 prevents alpha-globin mRNA from leaving the nucleus',
      'Nondisjunction during meiosis creates an extra copy of the CFTR gene',
    ],
    correctIndex: 1,
    explanation:
      'Beta-thalassemia commonly results from HBB variants affecting transcription, RNA splicing, mRNA stability, or translation that reduce or abolish beta-globin production, leading to globin-chain imbalance and ineffective erythropoiesis.',
    reference: 'Transcription & Translation, Slide 28 (Clinical Connection: Beta-Thalassemia)',
  },

  // 5 True or False
  {
    id: 'tl-06',
    topicId: 'translation',
    type: 'tf',
    prompt:
      'During translation termination, specialized standard tRNAs carry termination amino acids into the A site to match UAA, UAG, and UGA.',
    correctAnswer: false,
    explanation:
      'False. No standard tRNA matches a stop codon; instead, release factors recognize the stop codon (UAA, UAG, or UGA) in the A site and promote release of the completed polypeptide.',
    reference: 'Transcription & Translation, Slide 24 & Advance Reading Material, p. 4',
  },
  {
    id: 'tl-07',
    topicId: 'translation',
    type: 'tf',
    prompt:
      'The mRNA codon 5′–AUG–3′ pairs in an antiparallel orientation with the tRNA anticodon 3′–UAC–5′.',
    correctAnswer: true,
    explanation:
      'True. The mRNA codon is read 5′ → 3′, and the tRNA anticodon pairs with it in an antiparallel orientation (5′-AUG-3′ pairs with 3′-UAC-5′).',
    reference: 'Transcription & Translation, Slide 20 (Codon and Anticodon)',
  },
  {
    id: 'tl-08',
    topicId: 'translation',
    type: 'tf',
    prompt:
      'Wobble base pairing at the first codon position allows some tRNAs to recognize more than one codon.',
    correctAnswer: false,
    explanation:
      'False. Wobble occurs at the third codon position, allowing some tRNAs to recognize more than one synonymous codon.',
    reference: 'Transcription & Translation, Slide 20 (Codon and Anticodon)',
  },
  {
    id: 'tl-09',
    topicId: 'translation',
    type: 'tf',
    prompt:
      'RT-PCR converts RNA into complementary DNA (cDNA) prior to amplification, making it useful for detecting or measuring RNA targets.',
    correctAnswer: true,
    explanation:
      'True. Reverse transcription PCR (RT-PCR) converts RNA to cDNA before PCR amplification to detect or measure RNA transcripts.',
    reference: 'Transcription & Translation, Slide 30 (Laboratory Applications)',
  },
  {
    id: 'tl-10',
    topicId: 'translation',
    type: 'tf',
    prompt:
      'The linear amino acid sequence of a polypeptide defines its primary structure, whereas local folding such as alpha helices and beta sheets forms secondary structure.',
    correctAnswer: true,
    explanation:
      'True. Primary structure is the amino acid sequence, secondary structure consists of local folding (alpha helices and beta sheets), tertiary structure is the full 3D chain fold, and quaternary structure involves multiple polypeptide subunits.',
    reference: 'Transcription & Translation, Slide 25 (From Polypeptide to Functional Protein)',
  },

  // 5 Identification
  {
    id: 'tl-11',
    topicId: 'translation',
    type: 'identification',
    prompt:
      'Write the three-letter mRNA codon that usually serves as the start codon and encodes methionine.',
    canonicalAnswer: 'AUG',
    acceptedAnswers: ["5'-AUG-3'", '5-AUG-3'],
    hint: 'A three-nucleotide mRNA codon.',
    explanation:
      'AUG is the usual start codon in mRNA; it establishes the reading frame during initiation and codes for methionine (Met).',
    reference: 'Transcription & Translation, Slides 19, 22 & 34',
  },
  {
    id: 'tl-12',
    topicId: 'translation',
    type: 'identification',
    prompt:
      'Name the enzyme that attaches the correct amino acid to its corresponding tRNA molecule.',
    canonicalAnswer: 'Aminoacyl-tRNA synthetase',
    acceptedAnswers: ['aminoacyl tRNA synthetase', 'aminoacyl-tRNA synthetases'],
    hint: 'Named after the charged tRNA product it forms.',
    explanation:
      'Aminoacyl-tRNA synthetase catalyzes the attachment of the correct specific amino acid to its matching tRNA.',
    reference: 'Transcription & Translation, Slide 18 (The Players in Translation)',
  },
  {
    id: 'tl-13',
    topicId: 'translation',
    type: 'identification',
    prompt:
      'What term describes an RNA molecule with catalytic activity, such as the rRNA in the large ribosomal subunit that catalyzes peptide-bond formation?',
    canonicalAnswer: 'Ribozyme',
    acceptedAnswers: ['ribozymes'],
    hint: 'Portmanteau of ribonucleic acid and enzyme.',
    explanation:
      'In the large ribosomal subunit, rRNA has catalytic activity—making the ribosome a ribozyme that catalyzes peptide-bond formation.',
    reference: 'Transcription & Translation, Slide 21 (Ribosome Structure and Sites)',
  },
  {
    id: 'tl-14',
    topicId: 'translation',
    type: 'identification',
    prompt:
      'Identify the type of DNA variant that introduces a premature stop codon into the coding sequence.',
    canonicalAnswer: 'Nonsense variant',
    acceptedAnswers: ['nonsense', 'nonsense mutation', 'nonsense variants'],
    hint: 'Contrast with missense and synonymous variants.',
    explanation:
      'Nonsense variants alter a codon specifying an amino acid into a premature stop codon (UAA, UAG, or UGA), truncating the polypeptide.',
    reference: 'Transcription & Translation, Slide 27 (When Gene Expression Goes Wrong)',
  },
  {
    id: 'tl-15',
    topicId: 'translation',
    type: 'identification',
    prompt:
      'Which PCR-based laboratory method monitors amplification in real time and can estimate target abundance under validated conditions?',
    canonicalAnswer: 'qPCR',
    acceptedAnswers: ['quantitative PCR', 'real-time PCR', 'real time PCR'],
    hint: 'Four-character abbreviation starting with a lowercase letter.',
    explanation:
      'qPCR (quantitative / real-time PCR) tracks DNA amplification in real time and can estimate target nucleic acid abundance under validated assay conditions.',
    reference: 'Transcription & Translation, Slide 30 (Laboratory Applications)',
  },
];
