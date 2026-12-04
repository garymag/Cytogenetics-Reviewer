import { LECTURES_BY_TOPIC_ID } from './lectures';
import { TOPICS_BY_ID } from './topics';
import type { LectureSection, Question, TopicId } from '../types/quiz';

export type LecturePartSelector =
  | { kind: 'rule'; index: number }
  | { kind: 'paragraph'; index: number }
  | { kind: 'table'; tableId: string; rowIndex?: number }
  | { kind: 'example'; exampleId: string }
  | { kind: 'callout'; calloutId: string };

export interface LectureLinkTarget {
  topicId: TopicId;
  sectionId: string;
  focusHint: string;
  part: LecturePartSelector;
}

export interface LectureJumpPayload {
  topicId: TopicId;
  sectionId: string;
  elementId: string;
  partKindLabel: string;
  partLabel: string;
  focusHint: string;
}

export interface ResolvedLectureConnection extends LectureJumpPayload {
  topicTitle: string;
  sectionNumber: string;
  sectionTitle: string;
  sectionBadge?: string;
  partKind: 'rule' | 'paragraph' | 'table' | 'table-row' | 'example' | 'callout' | 'section';
  keyExcerpt?: string;
}

export const QUESTION_LECTURE_MAP: Record<string, LectureLinkTarget> = {
  // Module 1: Transcription (15)
  'tr-01': {
    topicId: 'transcription',
    sectionId: 'tx-three-stages',
    focusHint: 'Elongation Polarity (3′→5′ Read / 5′→3′ Synthesis)',
    part: { kind: 'rule', index: 1 },
  },
  'tr-02': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: '5′ Capping (7-Methylguanosine / m7G)',
    part: { kind: 'rule', index: 0 },
  },
  'tr-03': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: 'Spliceosome-Mediated & Alternative Splicing',
    part: { kind: 'rule', index: 2 },
  },
  'tr-04': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: 'Prokaryotic vs. Eukaryotic Transcription Table',
    part: { kind: 'table', tableId: 'tx-prok-vs-euk' },
  },
  'tr-05': {
    topicId: 'transcription',
    sectionId: 'tx-guided-practice',
    focusHint: 'Guided Practice 1: DNA Template to mRNA Trace',
    part: { kind: 'example', exampleId: 'tx-slide15-trace' },
  },
  'tr-06': {
    topicId: 'transcription',
    sectionId: 'tx-gene-strands',
    focusHint: 'Coding (Sense) vs. Template (Antisense) Strand',
    part: { kind: 'rule', index: 1 },
  },
  'tr-07': {
    topicId: 'transcription',
    sectionId: 'tx-gene-strands',
    focusHint: 'Pre-mRNA Initial Transcript & Processing',
    part: { kind: 'paragraph', index: 1 },
  },
  'tr-08': {
    topicId: 'transcription',
    sectionId: 'tx-three-stages',
    focusHint: 'Distant Enhancers & Silencers',
    part: { kind: 'rule', index: 3 },
  },
  'tr-09': {
    topicId: 'transcription',
    sectionId: 'tx-clinical-diagnostics',
    focusHint: 'Splice Variants & Beta-Thalassemia',
    part: { kind: 'paragraph', index: 0 },
  },
  'tr-10': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: 'Nuclear Transcription vs. Cytoplasmic Export',
    part: { kind: 'table', tableId: 'tx-prok-vs-euk', rowIndex: 0 },
  },
  'tr-11': {
    topicId: 'transcription',
    sectionId: 'tx-gene-strands',
    focusHint: 'RNA Polymerase & Phosphodiester Bond Synthesis',
    part: { kind: 'table', tableId: 'tx-terms-table', rowIndex: 1 },
  },
  'tr-12': {
    topicId: 'transcription',
    sectionId: 'tx-gene-strands',
    focusHint: 'Template (Antisense) Strand',
    part: { kind: 'rule', index: 0 },
  },
  'tr-13': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: '5′ Capping (7-Methylguanosine / m7G)',
    part: { kind: 'rule', index: 0 },
  },
  'tr-14': {
    topicId: 'transcription',
    sectionId: 'tx-gene-strands',
    focusHint: 'Introns vs. Exons Vocabulary',
    part: { kind: 'table', tableId: 'tx-terms-table', rowIndex: 4 },
  },
  'tr-15': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: 'Spliceosome-Mediated Splicing',
    part: { kind: 'rule', index: 2 },
  },

  // Module 2: Translation (15)
  'tl-01': {
    topicId: 'translation',
    sectionId: 'tl-genetic-code',
    focusHint: 'The 64-Codon Genetic Code (61 Sense + 3 Stop)',
    part: { kind: 'paragraph', index: 0 },
  },
  'tl-02': {
    topicId: 'translation',
    sectionId: 'tl-machinery',
    focusHint: 'Ribosome Sites — A, P, and E',
    part: { kind: 'rule', index: 4 },
  },
  'tl-03': {
    topicId: 'translation',
    sectionId: 'tl-three-stages',
    focusHint: 'Stage 1 — Initiation (5′ Cap Scanning & P Site)',
    part: { kind: 'rule', index: 0 },
  },
  'tl-04': {
    topicId: 'translation',
    sectionId: 'tl-variants-pathology',
    focusHint: 'Missense Variants (e.g., HBB Glu6Val)',
    part: { kind: 'table', tableId: 'tl-variant-types-table', rowIndex: 1 },
  },
  'tl-05': {
    topicId: 'transcription',
    sectionId: 'tx-clinical-diagnostics',
    focusHint: 'Beta-Thalassemia & HBB Globin Imbalance',
    part: { kind: 'paragraph', index: 1 },
  },
  'tl-06': {
    topicId: 'translation',
    sectionId: 'tl-three-stages',
    focusHint: 'Stage 3 — Termination & Release Factors',
    part: { kind: 'rule', index: 2 },
  },
  'tl-07': {
    topicId: 'translation',
    sectionId: 'tl-genetic-code',
    focusHint: 'Antiparallel Codon–Anticodon Pairing',
    part: { kind: 'callout', calloutId: 'tl-trap-wobble' },
  },
  'tl-08': {
    topicId: 'translation',
    sectionId: 'tl-genetic-code',
    focusHint: '3rd-Position Wobble Pairing',
    part: { kind: 'paragraph', index: 1 },
  },
  'tl-09': {
    topicId: 'transcription',
    sectionId: 'tx-clinical-diagnostics',
    focusHint: 'RT-PCR (Reverse Transcription PCR)',
    part: { kind: 'rule', index: 1 },
  },
  'tl-10': {
    topicId: 'translation',
    sectionId: 'tl-three-stages',
    focusHint: 'Four Levels of Protein Structure & PTMs',
    part: { kind: 'rule', index: 3 },
  },
  'tl-11': {
    topicId: 'translation',
    sectionId: 'tl-genetic-code',
    focusHint: 'AUG Start Codon (Methionine)',
    part: { kind: 'table', tableId: 'tl-codons-table', rowIndex: 0 },
  },
  'tl-12': {
    topicId: 'translation',
    sectionId: 'tl-machinery',
    focusHint: 'Aminoacyl-tRNA Synthetase',
    part: { kind: 'rule', index: 2 },
  },
  'tl-13': {
    topicId: 'translation',
    sectionId: 'tl-machinery',
    focusHint: 'Ribosome & rRNA Ribozyme',
    part: { kind: 'rule', index: 3 },
  },
  'tl-14': {
    topicId: 'translation',
    sectionId: 'tl-variants-pathology',
    focusHint: 'Nonsense Variants (Premature Termination Codon)',
    part: { kind: 'table', tableId: 'tl-variant-types-table', rowIndex: 2 },
  },
  'tl-15': {
    topicId: 'transcription',
    sectionId: 'tx-clinical-diagnostics',
    focusHint: 'qPCR (Quantitative Real-Time PCR)',
    part: { kind: 'rule', index: 2 },
  },

  // Module 3: Genetic Disorders (15)
  'gd-01': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-mendelian-eight-disorders',
    focusHint: 'Autosomal Recessive Carrier Cross (Aa × Aa)',
    part: { kind: 'paragraph', index: 0 },
  },
  'gd-02': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-mendelian-eight-disorders',
    focusHint: '8 Benchmark Single-Gene Disorders Table',
    part: { kind: 'table', tableId: 'gd-eight-single-gene-table' },
  },
  'gd-03': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-chromosomal',
    focusHint: 'Numerical Chromosomal Syndromes Table',
    part: { kind: 'table', tableId: 'gd-aneuploidy-table' },
  },
  'gd-04': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-chromosomal',
    focusHint: 'Structural Rearrangements (Inversion)',
    part: { kind: 'table', tableId: 'gd-structural-table', rowIndex: 2 },
  },
  'gd-05': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-multifactorial-terms',
    focusHint: 'Penetrance vs. Expressivity Key Rule',
    part: { kind: 'callout', calloutId: 'gd-rule-pen-exp' },
  },
  'gd-06': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-origin-classes',
    focusHint: 'Inherited vs. De Novo Genetic Variants',
    part: { kind: 'table', tableId: 'gd-inherited-denovo-table' },
  },
  'gd-07': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-mendelian-eight-disorders',
    focusHint: 'Autosomal Dominant Cross (Hh × hh)',
    part: { kind: 'paragraph', index: 0 },
  },
  'gd-08': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-mendelian-eight-disorders',
    focusHint: 'X-Linked Recessive Transmission',
    part: { kind: 'paragraph', index: 1 },
  },
  'gd-09': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-lab-methods',
    focusHint: 'Chromosomal Microarray (CMA) Targets & Limits',
    part: { kind: 'table', tableId: 'gd-lab-methods-table', rowIndex: 4 },
  },
  'gd-10': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-lab-methods',
    focusHint: '5-Step Metaphase Karyotyping Workflow',
    part: { kind: 'paragraph', index: 1 },
  },
  'gd-11': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-origin-classes',
    focusHint: 'De Novo (Spontaneous) Variants',
    part: { kind: 'table', tableId: 'gd-inherited-denovo-table', rowIndex: 1 },
  },
  'gd-12': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-mendelian-eight-disorders',
    focusHint: 'Achondroplasia (FGFR3)',
    part: { kind: 'table', tableId: 'gd-eight-single-gene-table', rowIndex: 5 },
  },
  'gd-13': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-chromosomal',
    focusHint: 'Aneuploidy & Meiotic Nondisjunction',
    part: { kind: 'paragraph', index: 0 },
  },
  'gd-14': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-chromosomal',
    focusHint: 'Turner Syndrome (45,X) Karyotype',
    part: { kind: 'table', tableId: 'gd-aneuploidy-table', rowIndex: 3 },
  },
  'gd-15': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-multifactorial-terms',
    focusHint: 'Penetrance (All-or-None Proportion)',
    part: { kind: 'rule', index: 2 },
  },

  // Module 4: Recombinant DNA (15)
  'rd-01': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-ge-vs-rdna',
    focusHint: 'Genetic Engineering vs. Recombinant DNA Table',
    part: { kind: 'table', tableId: 'rd-ge-vs-rdna-table' },
  },
  'rd-02': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Restriction Enzymes — Sticky vs. Blunt Ends',
    part: { kind: 'rule', index: 0 },
  },
  'rd-03': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-workflow',
    focusHint: 'Step-by-Step Cloning & Selection Pipeline',
    part: { kind: 'paragraph', index: 0 },
  },
  'rd-04': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Three Mandatory Plasmid Elements',
    part: { kind: 'rule', index: 2 },
  },
  'rd-05': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-insulin-applications',
    focusHint: 'Recombinant Human Insulin Downstream Processing',
    part: { kind: 'rule', index: 0 },
  },
  'rd-06': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Vector vs. Plasmid Rule',
    part: { kind: 'rule', index: 3 },
  },
  'rd-07': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'DNA Ligase vs. Restriction Enzymes Exam Trap',
    part: { kind: 'callout', calloutId: 'rd-trap-plasmid-vector' },
  },
  'rd-08': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-workflow',
    focusHint: 'Transformation & Cloning Step',
    part: { kind: 'example', exampleId: 'rd-sticky-ligation-trace' },
  },
  'rd-09': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-qc-biosafety-checklist',
    focusHint: 'Three Biological Failure Modes & QC Limits',
    part: { kind: 'rule', index: 0 },
  },
  'rd-10': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Plasmid Anatomy & Role',
    part: { kind: 'rule', index: 2 },
  },
  'rd-11': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Restriction Enzymes ("Molecular Scissors")',
    part: { kind: 'rule', index: 0 },
  },
  'rd-12': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'DNA Ligase ("Molecular Glue")',
    part: { kind: 'rule', index: 1 },
  },
  'rd-13': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-workflow',
    focusHint: 'Selection & Expression on Antibiotic Plates',
    part: { kind: 'example', exampleId: 'rd-sticky-ligation-trace' },
  },
  'rd-14': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Sticky (Cohesive) Ends',
    part: { kind: 'rule', index: 0 },
  },
  'rd-15': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-qc-biosafety-checklist',
    focusHint: 'Host Selection & Protein Expression (Mastery Checklist)',
    part: { kind: 'rule', index: 2 },
  },

  // Module 5: DNA Technology (15)
  'dt-01': {
    topicId: 'dna-technology',
    sectionId: 'dt-pcr-principles',
    focusHint: 'Three PCR Thermal Steps (~95°C / ~55°C / ~72°C)',
    part: { kind: 'example', exampleId: 'dt-pcr-math-trace' },
  },
  'dt-02': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'Gel Electrophoresis Migration & Size Sieving',
    part: { kind: 'paragraph', index: 0 },
  },
  'dt-03': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'DNA Sequencing (A·T·C·G Base Readout)',
    part: { kind: 'rule', index: 0 },
  },
  'dt-04': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'FISH Targeted Probe Limitation',
    part: { kind: 'rule', index: 2 },
  },
  'dt-05': {
    topicId: 'dna-technology',
    sectionId: 'dt-medtech-roles',
    focusHint: 'Six MedTech Professional Quality Responsibilities',
    part: { kind: 'rule', index: 1 },
  },
  'dt-06': {
    topicId: 'dna-technology',
    sectionId: 'dt-bridge-workflow',
    focusHint: 'Bridge from Recombinant DNA to DNA Technology',
    part: { kind: 'paragraph', index: 0 },
  },
  'dt-07': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'Exam Trap: Smaller Fragments Travel Farthest',
    part: { kind: 'callout', calloutId: 'dt-trap-gel-charge' },
  },
  'dt-08': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'Choosing the Appropriate DNA Method Table',
    part: { kind: 'table', tableId: 'dt-method-selection-table' },
  },
  'dt-09': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'Restriction Fragment Analysis (4-Step Pipeline)',
    part: { kind: 'rule', index: 1 },
  },
  'dt-10': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'FISH (Interphase & Metaphase Signal Analysis)',
    part: { kind: 'rule', index: 2 },
  },
  'dt-11': {
    topicId: 'dna-technology',
    sectionId: 'dt-pcr-principles',
    focusHint: 'Cycle Step 2 — Annealing (~55°C)',
    part: { kind: 'rule', index: 1 },
  },
  'dt-12': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'FISH Full Name & Mechanism',
    part: { kind: 'rule', index: 2 },
  },
  'dt-13': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'Negatively Charged Phosphate Backbone',
    part: { kind: 'paragraph', index: 0 },
  },
  'dt-14': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'DNA Sequencing (A·T·C·G)',
    part: { kind: 'rule', index: 0 },
  },
  'dt-15': {
    topicId: 'dna-technology',
    sectionId: 'dt-pcr-principles',
    focusHint: 'Cycle Step 1 — Denaturation (~95°C)',
    part: { kind: 'rule', index: 0 },
  },

  // Module 6: Gene Therapy (15)
  'gt-01': {
    topicId: 'gene-therapy',
    sectionId: 'gt-strategies-pathway',
    focusHint: 'Three Core Gene Therapy Strategies',
    part: { kind: 'paragraph', index: 1 },
  },
  'gt-02': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Viral Delivery Vectors (AAV, Lentiviral, Adenoviral)',
    part: { kind: 'table', tableId: 'gt-delivery-vectors-table' },
  },
  'gt-03': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Somatic vs. Germline Gene Therapy Table',
    part: { kind: 'table', tableId: 'gt-somatic-germline-table' },
  },
  'gt-04': {
    topicId: 'gene-therapy',
    sectionId: 'gt-diseases-pros-cons',
    focusHint: 'Five Approved & Clinical Gene Therapy Targets',
    part: { kind: 'paragraph', index: 0 },
  },
  'gt-05': {
    topicId: 'gene-therapy',
    sectionId: 'gt-spider-goat-bioethics',
    focusHint: 'Spider-Goat Biofactory & Bioethics (Moore, 2022)',
    part: { kind: 'rule', index: 0 },
  },
  'gt-06': {
    topicId: 'gene-therapy',
    sectionId: 'gt-strategies-pathway',
    focusHint: 'Slide 26 Rule: Variant ≠ Automatic Eligibility',
    part: { kind: 'rule', index: 4 },
  },
  'gt-07': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Somatic vs. Germline Regulatory Status',
    part: { kind: 'table', tableId: 'gt-somatic-germline-table', rowIndex: 3 },
  },
  'gt-08': {
    topicId: 'gene-therapy',
    sectionId: 'gt-spider-goat-bioethics',
    focusHint: 'Mammary Milk Secretion (No Web-Spinning)',
    part: { kind: 'paragraph', index: 1 },
  },
  'gt-09': {
    topicId: 'gene-therapy',
    sectionId: 'gt-spider-goat-bioethics',
    focusHint: 'Four Biosafety Assessments & Animal Welfare',
    part: { kind: 'rule', index: 1 },
  },
  'gt-10': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Non-Viral Carriers (LNPs & Electroporation)',
    part: { kind: 'table', tableId: 'gt-delivery-vectors-table', rowIndex: 3 },
  },
  'gt-11': {
    topicId: 'gene-therapy',
    sectionId: 'gt-strategies-pathway',
    focusHint: 'Strategy 1 — Gene Addition (Replacement)',
    part: { kind: 'rule', index: 0 },
  },
  'gt-12': {
    topicId: 'gene-therapy',
    sectionId: 'gt-strategies-pathway',
    focusHint: 'Strategy 3 — Gene Silencing (Knockdown)',
    part: { kind: 'rule', index: 2 },
  },
  'gt-13': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Somatic Gene Therapy (Target Cells)',
    part: { kind: 'table', tableId: 'gt-somatic-germline-table', rowIndex: 0 },
  },
  'gt-14': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Electroporation (Physical Ex Vivo Delivery)',
    part: { kind: 'table', tableId: 'gt-delivery-vectors-table', rowIndex: 5 },
  },
  'gt-15': {
    topicId: 'gene-therapy',
    sectionId: 'gt-strategies-pathway',
    focusHint: 'Strategy 2 — Gene Editing (CRISPR-Cas Systems)',
    part: { kind: 'rule', index: 1 },
  },
};

function stripLeadingSectionNum(title: string): string {
  return title.replace(/^\d+\.\s*/, '');
}

function resolveSectionSubPart(section: LectureSection, part?: LecturePartSelector): {
  partKind: ResolvedLectureConnection['partKind'];
  partKindLabel: string;
  elementId: string;
  partLabel: string;
  keyExcerpt?: string;
} {
  if (!part) {
    return {
      partKind: 'section',
      partKindLabel: 'Section',
      elementId: section.id,
      partLabel: stripLeadingSectionNum(section.title),
      keyExcerpt: section.paragraphs[0],
    };
  }

  if (part.kind === 'rule' && section.rules && section.rules[part.index]) {
    const rule = section.rules[part.index];
    return {
      partKind: 'rule',
      partKindLabel: 'Concept Card',
      elementId: `${section.id}--rule-${part.index}`,
      partLabel: rule.term,
      keyExcerpt: `${rule.term}: ${rule.detail}`,
    };
  }

  if (part.kind === 'paragraph' && section.paragraphs[part.index]) {
    const para = section.paragraphs[part.index];
    return {
      partKind: 'paragraph',
      partKindLabel: 'Key Paragraph',
      elementId: `${section.id}--para-${part.index}`,
      partLabel: `Paragraph ${part.index + 1} in ${stripLeadingSectionNum(section.title)}`,
      keyExcerpt: para,
    };
  }

  if (part.kind === 'table' && section.tables) {
    const table = section.tables.find((t) => t.id === part.tableId);
    if (table) {
      if (part.rowIndex !== undefined && table.rows[part.rowIndex]) {
        const row = table.rows[part.rowIndex];
        return {
          partKind: 'table-row',
          partKindLabel: 'Table Row',
          elementId: `${table.id}--row-${part.rowIndex}`,
          partLabel: `${row[0]} (${table.title})`,
          keyExcerpt: `${row[0]} — ${row.slice(1).join(' | ')}`,
        };
      }
      return {
        partKind: 'table',
        partKindLabel: 'Reference Table',
        elementId: table.id,
        partLabel: table.title,
        keyExcerpt: table.caption ?? table.title,
      };
    }
  }

  if (part.kind === 'example' && section.examples) {
    const ex = section.examples.find((e) => e.id === part.exampleId);
    if (ex) {
      return {
        partKind: 'example',
        partKindLabel: 'Worked Walkthrough',
        elementId: ex.id,
        partLabel: ex.title,
        keyExcerpt: ex.caption ?? ex.title,
      };
    }
  }

  if (part.kind === 'callout' && section.callouts) {
    const callout = section.callouts.find((c) => c.id === part.calloutId);
    if (callout) {
      return {
        partKind: 'callout',
        partKindLabel: callout.kind === 'trap' ? 'Exam Trap' : 'Key Rule',
        elementId: callout.id,
        partLabel: callout.title,
        keyExcerpt: callout.body,
      };
    }
  }

  return {
    partKind: 'section',
    partKindLabel: 'Section',
    elementId: section.id,
    partLabel: stripLeadingSectionNum(section.title),
    keyExcerpt: section.paragraphs[0],
  };
}

export function getLectureConnection(question: Question): ResolvedLectureConnection {
  const mapped = QUESTION_LECTURE_MAP[question.id];
  const targetTopicId: TopicId = mapped?.topicId ?? question.topicId;
  const lecture = LECTURES_BY_TOPIC_ID[targetTopicId];
  const topicTitle = TOPICS_BY_ID[targetTopicId].title;

  let sectionIdx = mapped
    ? lecture.sections.findIndex((s) => s.id === mapped.sectionId)
    : 0;
  if (sectionIdx < 0) sectionIdx = 0;

  const section = lecture.sections[sectionIdx];
  const resolvedPart = resolveSectionSubPart(section, mapped?.part);

  return {
    topicId: targetTopicId,
    topicTitle,
    sectionId: section.id,
    sectionNumber: String(sectionIdx + 1).padStart(2, '0'),
    sectionTitle: stripLeadingSectionNum(section.title),
    sectionBadge: section.badge,
    focusHint: mapped?.focusHint ?? resolvedPart.partLabel,
    partKind: resolvedPart.partKind,
    partKindLabel: resolvedPart.partKindLabel,
    elementId: resolvedPart.elementId,
    partLabel: resolvedPart.partLabel,
    keyExcerpt: resolvedPart.keyExcerpt,
  };
}
