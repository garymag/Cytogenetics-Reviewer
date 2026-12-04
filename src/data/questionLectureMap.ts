import { LECTURES_BY_TOPIC_ID } from './lectures';
import { TOPICS_BY_ID } from './topics';
import type { Question, TopicId } from '../types/quiz';

export interface LectureLinkTarget {
  topicId: TopicId;
  sectionId: string;
  focusHint: string;
}

export interface ResolvedLectureConnection {
  topicId: TopicId;
  topicTitle: string;
  sectionId: string;
  sectionNumber: string;
  sectionTitle: string;
  sectionBadge?: string;
  focusHint: string;
  keyExcerpt?: string;
}

export const QUESTION_LECTURE_MAP: Record<string, LectureLinkTarget> = {
  // Module 1: Transcription (15)
  'tr-01': {
    topicId: 'transcription',
    sectionId: 'tx-three-stages',
    focusHint: 'Elongation Polarity (3′→5′ Read / 5′→3′ Synthesis)',
  },
  'tr-02': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: '5′ Capping (7-Methylguanosine / m7G)',
  },
  'tr-03': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: 'Spliceosome-Mediated & Alternative Splicing',
  },
  'tr-04': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: 'Prokaryotic vs. Eukaryotic Transcription Table',
  },
  'tr-05': {
    topicId: 'transcription',
    sectionId: 'tx-guided-practice',
    focusHint: 'Guided Practice 1: DNA Template to mRNA Trace',
  },
  'tr-06': {
    topicId: 'transcription',
    sectionId: 'tx-gene-strands',
    focusHint: 'Coding (Sense) vs. Template (Antisense) Strand',
  },
  'tr-07': {
    topicId: 'transcription',
    sectionId: 'tx-gene-strands',
    focusHint: 'Pre-mRNA Initial Transcript & Processing',
  },
  'tr-08': {
    topicId: 'transcription',
    sectionId: 'tx-three-stages',
    focusHint: 'Distant Enhancers & Silencers',
  },
  'tr-09': {
    topicId: 'transcription',
    sectionId: 'tx-clinical-diagnostics',
    focusHint: 'Splice Variants & Beta-Thalassemia',
  },
  'tr-10': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: 'Nuclear Transcription vs. Cytoplasmic Export',
  },
  'tr-11': {
    topicId: 'transcription',
    sectionId: 'tx-gene-strands',
    focusHint: 'RNA Polymerase & Phosphodiester Bond Synthesis',
  },
  'tr-12': {
    topicId: 'transcription',
    sectionId: 'tx-gene-strands',
    focusHint: 'Template (Antisense) Strand',
  },
  'tr-13': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: '5′ Capping (7-Methylguanosine / m7G)',
  },
  'tr-14': {
    topicId: 'transcription',
    sectionId: 'tx-gene-strands',
    focusHint: 'Introns vs. Exons Vocabulary',
  },
  'tr-15': {
    topicId: 'transcription',
    sectionId: 'tx-pre-mrna-processing',
    focusHint: 'Spliceosome-Mediated Splicing',
  },

  // Module 2: Translation (15)
  'tl-01': {
    topicId: 'translation',
    sectionId: 'tl-genetic-code',
    focusHint: 'The 64-Codon Genetic Code (61 Sense + 3 Stop)',
  },
  'tl-02': {
    topicId: 'translation',
    sectionId: 'tl-machinery',
    focusHint: 'Ribosome Sites — A, P, and E',
  },
  'tl-03': {
    topicId: 'translation',
    sectionId: 'tl-three-stages',
    focusHint: 'Stage 1 — Initiation (5′ Cap Scanning & P Site)',
  },
  'tl-04': {
    topicId: 'translation',
    sectionId: 'tl-variants-pathology',
    focusHint: 'Missense Variants (e.g., HBB Glu6Val)',
  },
  'tl-05': {
    topicId: 'transcription',
    sectionId: 'tx-clinical-diagnostics',
    focusHint: 'Beta-Thalassemia & HBB Globin Imbalance',
  },
  'tl-06': {
    topicId: 'translation',
    sectionId: 'tl-three-stages',
    focusHint: 'Stage 3 — Termination & Release Factors',
  },
  'tl-07': {
    topicId: 'translation',
    sectionId: 'tl-genetic-code',
    focusHint: 'Antiparallel Codon–Anticodon Pairing',
  },
  'tl-08': {
    topicId: 'translation',
    sectionId: 'tl-genetic-code',
    focusHint: '3rd-Position Wobble Pairing',
  },
  'tl-09': {
    topicId: 'transcription',
    sectionId: 'tx-clinical-diagnostics',
    focusHint: 'RT-PCR (Reverse Transcription PCR)',
  },
  'tl-10': {
    topicId: 'translation',
    sectionId: 'tl-three-stages',
    focusHint: 'Four Levels of Protein Structure & PTMs',
  },
  'tl-11': {
    topicId: 'translation',
    sectionId: 'tl-genetic-code',
    focusHint: 'AUG Start Codon (Methionine)',
  },
  'tl-12': {
    topicId: 'translation',
    sectionId: 'tl-machinery',
    focusHint: 'Aminoacyl-tRNA Synthetase',
  },
  'tl-13': {
    topicId: 'translation',
    sectionId: 'tl-machinery',
    focusHint: 'Large-Subunit rRNA Ribozyme',
  },
  'tl-14': {
    topicId: 'translation',
    sectionId: 'tl-variants-pathology',
    focusHint: 'Nonsense Variants (Premature Termination Codon)',
  },
  'tl-15': {
    topicId: 'transcription',
    sectionId: 'tx-clinical-diagnostics',
    focusHint: 'qPCR (Quantitative Real-Time PCR)',
  },

  // Module 3: Genetic Disorders (15)
  'gd-01': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-mendelian-eight-disorders',
    focusHint: 'Autosomal Recessive Carrier Cross (Aa × Aa)',
  },
  'gd-02': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-mendelian-eight-disorders',
    focusHint: '8 Benchmark Single-Gene Disorders Table',
  },
  'gd-03': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-chromosomal',
    focusHint: 'Numerical Chromosomal Syndromes Table',
  },
  'gd-04': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-chromosomal',
    focusHint: 'Structural Rearrangements (Inversion)',
  },
  'gd-05': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-multifactorial-terms',
    focusHint: 'Penetrance vs. Expressivity',
  },
  'gd-06': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-origin-classes',
    focusHint: 'Inherited vs. De Novo Genetic Variants',
  },
  'gd-07': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-mendelian-eight-disorders',
    focusHint: 'Autosomal Dominant Cross (Hh × hh)',
  },
  'gd-08': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-mendelian-eight-disorders',
    focusHint: 'X-Linked Recessive Transmission',
  },
  'gd-09': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-lab-methods',
    focusHint: 'Chromosomal Microarray (CMA) Targets & Limits',
  },
  'gd-10': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-lab-methods',
    focusHint: '5-Step Metaphase Karyotyping Workflow',
  },
  'gd-11': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-origin-classes',
    focusHint: 'De Novo (Spontaneous) Variants',
  },
  'gd-12': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-mendelian-eight-disorders',
    focusHint: 'Achondroplasia (FGFR3)',
  },
  'gd-13': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-chromosomal',
    focusHint: 'Aneuploidy & Meiotic Nondisjunction',
  },
  'gd-14': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-chromosomal',
    focusHint: 'Turner Syndrome (45,X) Karyotype',
  },
  'gd-15': {
    topicId: 'genetic-disorders',
    sectionId: 'gd-multifactorial-terms',
    focusHint: 'Penetrance (All-or-None Proportion)',
  },

  // Module 4: Recombinant DNA (15)
  'rd-01': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-ge-vs-rdna',
    focusHint: 'Genetic Engineering vs. Recombinant DNA Table',
  },
  'rd-02': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Restriction Enzymes — Sticky vs. Blunt Ends',
  },
  'rd-03': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-workflow',
    focusHint: 'Step-by-Step Cloning & Selection Pipeline',
  },
  'rd-04': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Three Mandatory Plasmid Elements',
  },
  'rd-05': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-insulin-applications',
    focusHint: 'Recombinant Human Insulin Downstream Processing',
  },
  'rd-06': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Vector vs. Plasmid Rule',
  },
  'rd-07': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'DNA Ligase vs. Restriction Enzymes',
  },
  'rd-08': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-workflow',
    focusHint: 'Transformation & Cloning Step',
  },
  'rd-09': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-qc-biosafety-checklist',
    focusHint: 'Three Biological Failure Modes & QC Limits',
  },
  'rd-10': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Plasmid Anatomy & Role',
  },
  'rd-11': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Restriction Enzymes ("Molecular Scissors")',
  },
  'rd-12': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'DNA Ligase ("Molecular Glue")',
  },
  'rd-13': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-workflow',
    focusHint: 'Selection & Expression on Antibiotic Plates',
  },
  'rd-14': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-toolkit',
    focusHint: 'Sticky (Cohesive) Ends',
  },
  'rd-15': {
    topicId: 'recombinant-dna',
    sectionId: 'rd-workflow',
    focusHint: 'Host Selection & Protein Expression',
  },

  // Module 5: DNA Technology (15)
  'dt-01': {
    topicId: 'dna-technology',
    sectionId: 'dt-pcr-principles',
    focusHint: 'Three PCR Thermal Steps (~95°C / ~55°C / ~72°C)',
  },
  'dt-02': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'Gel Electrophoresis Migration & Size Sieving',
  },
  'dt-03': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'DNA Sequencing (A·T·C·G Base Readout)',
  },
  'dt-04': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'FISH Targeted Probe Limitation',
  },
  'dt-05': {
    topicId: 'dna-technology',
    sectionId: 'dt-medtech-roles',
    focusHint: 'Six MedTech Professional Quality Responsibilities',
  },
  'dt-06': {
    topicId: 'dna-technology',
    sectionId: 'dt-bridge-workflow',
    focusHint: 'Bridge from Recombinant DNA to DNA Technology',
  },
  'dt-07': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'Exam Trap: Smaller Fragments Travel Farthest',
  },
  'dt-08': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'Choosing the Appropriate DNA Method Table',
  },
  'dt-09': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'Restriction Fragment Analysis (4-Step Pipeline)',
  },
  'dt-10': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'FISH (Interphase & Metaphase Signal Analysis)',
  },
  'dt-11': {
    topicId: 'dna-technology',
    sectionId: 'dt-pcr-principles',
    focusHint: 'Cycle Step 2 — Annealing (~55°C)',
  },
  'dt-12': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'FISH Full Name & Mechanism',
  },
  'dt-13': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'Negatively Charged Phosphate Backbone',
  },
  'dt-14': {
    topicId: 'dna-technology',
    sectionId: 'dt-gel-sequencing-rflp-fish',
    focusHint: 'DNA Sequencing (A·T·C·G)',
  },
  'dt-15': {
    topicId: 'dna-technology',
    sectionId: 'dt-pcr-principles',
    focusHint: 'Cycle Step 1 — Denaturation (~95°C)',
  },

  // Module 6: Gene Therapy (15)
  'gt-01': {
    topicId: 'gene-therapy',
    sectionId: 'gt-strategies-pathway',
    focusHint: 'Three Core Gene Therapy Strategies',
  },
  'gt-02': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Viral Delivery Vectors (AAV, Lentiviral, Adenoviral)',
  },
  'gt-03': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Somatic vs. Germline Gene Therapy Table',
  },
  'gt-04': {
    topicId: 'gene-therapy',
    sectionId: 'gt-diseases-pros-cons',
    focusHint: 'Five Approved & Clinical Gene Therapy Targets',
  },
  'gt-05': {
    topicId: 'gene-therapy',
    sectionId: 'gt-spider-goat-bioethics',
    focusHint: 'Spider-Goat Biofactory & Bioethics (Moore, 2022)',
  },
  'gt-06': {
    topicId: 'gene-therapy',
    sectionId: 'gt-strategies-pathway',
    focusHint: 'Slide 26 Rule: Variant ≠ Automatic Eligibility',
  },
  'gt-07': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Somatic vs. Germline Regulatory Status',
  },
  'gt-08': {
    topicId: 'gene-therapy',
    sectionId: 'gt-spider-goat-bioethics',
    focusHint: 'Mammary Milk Secretion (No Web-Spinning)',
  },
  'gt-09': {
    topicId: 'gene-therapy',
    sectionId: 'gt-spider-goat-bioethics',
    focusHint: 'Four Biosafety Assessments & Animal Welfare',
  },
  'gt-10': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Non-Viral Carriers (LNPs & Electroporation)',
  },
  'gt-11': {
    topicId: 'gene-therapy',
    sectionId: 'gt-strategies-pathway',
    focusHint: 'Strategy 1 — Gene Addition (Replacement)',
  },
  'gt-12': {
    topicId: 'gene-therapy',
    sectionId: 'gt-strategies-pathway',
    focusHint: 'Strategy 3 — Gene Silencing (Knockdown)',
  },
  'gt-13': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Somatic Gene Therapy',
  },
  'gt-14': {
    topicId: 'gene-therapy',
    sectionId: 'gt-delivery-somatic-germline',
    focusHint: 'Electroporation (Physical Ex Vivo Delivery)',
  },
  'gt-15': {
    topicId: 'gene-therapy',
    sectionId: 'gt-strategies-pathway',
    focusHint: 'Strategy 2 — Gene Editing (CRISPR-Cas Systems)',
  },
};

function stripLeadingSectionNum(title: string): string {
  return title.replace(/^\d+\.\s*/, '');
}

function findBestKeyExcerpt(section: { paragraphs: string[]; rules?: { term: string; detail: string }[] }, focusHint: string): string | undefined {
  const keywords = focusHint
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4);

  if (section.rules && section.rules.length > 0 && keywords.length > 0) {
    let bestRule: { term: string; detail: string } | undefined;
    let bestScore = 0;

    for (const rule of section.rules) {
      const hay = `${rule.term} ${rule.detail}`.toLowerCase();
      let score = 0;
      for (const kw of keywords) {
        if (hay.includes(kw)) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        bestRule = rule;
      }
    }

    if (bestRule && bestScore > 0) {
      return `${bestRule.term}: ${bestRule.detail}`;
    }
  }

  return section.paragraphs[0];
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
  const focusHint = mapped?.focusHint ?? stripLeadingSectionNum(section.title);

  return {
    topicId: targetTopicId,
    topicTitle,
    sectionId: section.id,
    sectionNumber: String(sectionIdx + 1).padStart(2, '0'),
    sectionTitle: stripLeadingSectionNum(section.title),
    sectionBadge: section.badge,
    focusHint,
    keyExcerpt: findBestKeyExcerpt(section, focusHint),
  };
}
