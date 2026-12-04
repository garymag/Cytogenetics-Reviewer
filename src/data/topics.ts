import type { TopicId, TopicInfo } from '../types/quiz';

export const TOPICS: TopicInfo[] = [
  {
    id: 'transcription',
    title: 'Transcription & RNA Processing',
    shortTitle: 'Transcription',
    description:
      'Central Dogma, template vs. coding strand, initiation/elongation/termination, 5′ capping, poly-A tailing, and RNA splicing.',
    sourceDoc: 'Transcription & Translation / Advance Reading Material',
    accentClass: 'text-[#4F46E5] dark:text-indigo-300',
    badgeClass:
      'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-200 dark:border-indigo-400/30',
  },
  {
    id: 'translation',
    title: 'Translation & Gene Expression',
    shortTitle: 'Translation',
    description:
      'Genetic code (64 codons), codon–anticodon pairing, ribosome A/P/E sites, protein folding, variants, and clinical hemoglobinopathies.',
    sourceDoc: 'Transcription & Translation / Advance Reading Material',
    accentClass: 'text-sky-700 dark:text-sky-300',
    badgeClass:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-500/15 dark:text-sky-200 dark:border-sky-400/30',
  },
  {
    id: 'genetic-disorders',
    title: 'Genetic & Chromosomal Disorders',
    shortTitle: 'Genetic Disorders',
    description:
      'Inherited vs. de novo variants, Mendelian inheritance, aneuploidy, structural rearrangements, multifactorial traits, and penetrance/expressivity.',
    sourceDoc: 'Student Reading Material (Part I) / Advance Reading Material',
    accentClass: 'text-violet-700 dark:text-violet-300',
    badgeClass:
      'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-500/15 dark:text-violet-200 dark:border-violet-400/30',
  },
  {
    id: 'recombinant-dna',
    title: 'Genetic Engineering & Recombinant DNA',
    shortTitle: 'Recombinant DNA',
    description:
      'Restriction enzymes, DNA ligase, plasmids/vectors, sticky vs. blunt ends, 5-step cloning workflow, and recombinant insulin.',
    sourceDoc: 'Student Reading Material (Part II) / Advance Reading Material',
    accentClass: 'text-amber-800 dark:text-[#FBBF24]',
    badgeClass:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-400/15 dark:text-amber-200 dark:border-amber-400/30',
  },
  {
    id: 'dna-technology',
    title: 'DNA Technology & Lab Methods',
    shortTitle: 'DNA Technology',
    description:
      'PCR cycling, gel electrophoresis, DNA sequencing, restriction fragment analysis, FISH, chromosomal microarray, and MedTech quality roles.',
    sourceDoc: 'DNA Technology & Gene Therapy / Student Reading Material',
    accentClass: 'text-emerald-700 dark:text-emerald-300',
    badgeClass:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:border-emerald-400/30',
  },
  {
    id: 'gene-therapy',
    title: 'Gene Therapy & Bioethics',
    shortTitle: 'Gene Therapy',
    description:
      'Gene addition, editing (CRISPR-Cas), and silencing; viral vs. non-viral vectors; somatic vs. germline therapy; spider-goat bioethics.',
    sourceDoc: 'DNA Technology & Gene Therapy (Part II & Responsible Use)',
    accentClass: 'text-rose-700 dark:text-rose-300',
    badgeClass:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-400/30',
  },
];

export const TOPICS_BY_ID: Record<TopicId, TopicInfo> = TOPICS.reduce(
  (acc, topic) => {
    acc[topic.id] = topic;
    return acc;
  },
  {} as Record<TopicId, TopicInfo>,
);
