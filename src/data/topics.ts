import type { TopicId, TopicInfo } from '../types/quiz';

export const TOPICS: TopicInfo[] = [
  {
    id: 'transcription',
    title: 'Transcription & RNA Processing',
    shortTitle: 'Transcription',
    description:
      'Central Dogma, template vs. coding strand, initiation/elongation/termination, 5′ capping, poly-A tailing, and RNA splicing.',
    sourceDoc: 'Transcription & Translation / Advance Reading Material',
    accentClass: 'text-teal-700',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
  },
  {
    id: 'translation',
    title: 'Translation & Gene Expression',
    shortTitle: 'Translation',
    description:
      'Genetic code (64 codons), codon–anticodon pairing, ribosome A/P/E sites, protein folding, variants, and clinical hemoglobinopathies.',
    sourceDoc: 'Transcription & Translation / Advance Reading Material',
    accentClass: 'text-sky-700',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  {
    id: 'genetic-disorders',
    title: 'Genetic & Chromosomal Disorders',
    shortTitle: 'Genetic Disorders',
    description:
      'Inherited vs. de novo variants, Mendelian inheritance, aneuploidy, structural rearrangements, multifactorial traits, and penetrance/expressivity.',
    sourceDoc: 'Student Reading Material (Part I) / Advance Reading Material',
    accentClass: 'text-indigo-700',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  {
    id: 'recombinant-dna',
    title: 'Genetic Engineering & Recombinant DNA',
    shortTitle: 'Recombinant DNA',
    description:
      'Restriction enzymes, DNA ligase, plasmids/vectors, sticky vs. blunt ends, 5-step cloning workflow, and recombinant insulin.',
    sourceDoc: 'Student Reading Material (Part II) / Advance Reading Material',
    accentClass: 'text-amber-700',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    id: 'dna-technology',
    title: 'DNA Technology & Lab Methods',
    shortTitle: 'DNA Technology',
    description:
      'PCR cycling, gel electrophoresis, DNA sequencing, restriction fragment analysis, FISH, chromosomal microarray, and MedTech quality roles.',
    sourceDoc: 'DNA Technology & Gene Therapy / Student Reading Material',
    accentClass: 'text-emerald-700',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  {
    id: 'gene-therapy',
    title: 'Gene Therapy & Bioethics',
    shortTitle: 'Gene Therapy',
    description:
      'Gene addition, editing (CRISPR-Cas), and silencing; viral vs. non-viral vectors; somatic vs. germline therapy; spider-goat bioethics.',
    sourceDoc: 'DNA Technology & Gene Therapy (Part II & Responsible Use)',
    accentClass: 'text-rose-700',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
  },
];

export const TOPICS_BY_ID: Record<TopicId, TopicInfo> = TOPICS.reduce(
  (acc, topic) => {
    acc[topic.id] = topic;
    return acc;
  },
  {} as Record<TopicId, TopicInfo>,
);
