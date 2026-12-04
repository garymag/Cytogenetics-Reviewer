import type { TopicId, TopicInfo } from '../types/quiz';

export const TOPICS: TopicInfo[] = [
  {
    id: 'transcription',
    title: 'Transcription & RNA Processing',
    shortTitle: 'Transcription',
    description:
      'Central Dogma, template vs. coding strand, initiation/elongation/termination, 5′ capping, poly-A tailing, and RNA splicing.',
    sourceDoc: 'Transcription & Translation / Advance Reading Material',
    accentClass: 'text-[#7C3AED] dark:text-[#C4B5FD]',
    badgeClass:
      'bg-[#7C3AED]/10 text-[#6D28D9] border-[#7C3AED]/25 dark:bg-[#8B5CF6]/15 dark:text-[#C4B5FD] dark:border-[#8B5CF6]/35',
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
      'bg-sky-500/10 text-sky-800 border-sky-500/25 dark:bg-sky-400/15 dark:text-sky-200 dark:border-sky-400/35',
  },
  {
    id: 'genetic-disorders',
    title: 'Genetic & Chromosomal Disorders',
    shortTitle: 'Genetic Disorders',
    description:
      'Inherited vs. de novo variants, Mendelian inheritance, aneuploidy, structural rearrangements, multifactorial traits, and penetrance/expressivity.',
    sourceDoc: 'Student Reading Material (Part I) / Advance Reading Material',
    accentClass: 'text-[#C2410C] dark:text-[#FB923C]',
    badgeClass:
      'bg-[#EA580C]/10 text-[#C2410C] border-[#EA580C]/25 dark:bg-[#F97316]/15 dark:text-[#FDBA74] dark:border-[#F97316]/35',
  },
  {
    id: 'recombinant-dna',
    title: 'Genetic Engineering & Recombinant DNA',
    shortTitle: 'Recombinant DNA',
    description:
      'Restriction enzymes, DNA ligase, plasmids/vectors, sticky vs. blunt ends, 5-step cloning workflow, and recombinant insulin.',
    sourceDoc: 'Student Reading Material (Part II) / Advance Reading Material',
    accentClass: 'text-[#A16207] dark:text-[#FACC15]',
    badgeClass:
      'bg-[#FACC15]/20 text-[#A16207] border-[#FACC15]/50 dark:bg-[#FACC15]/15 dark:text-[#FACC15] dark:border-[#FACC15]/35',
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
      'bg-[#10B981]/10 text-emerald-800 border-[#10B981]/25 dark:bg-[#10B981]/15 dark:text-emerald-200 dark:border-[#10B981]/35',
  },
  {
    id: 'gene-therapy',
    title: 'Gene Therapy & Bioethics',
    shortTitle: 'Gene Therapy',
    description:
      'Gene addition, editing (CRISPR-Cas), and silencing; viral vs. non-viral vectors; somatic vs. germline therapy; spider-goat bioethics.',
    sourceDoc: 'DNA Technology & Gene Therapy (Part II & Responsible Use)',
    accentClass: 'text-[#BE185D] dark:text-[#F472B6]',
    badgeClass:
      'bg-[#EC4899]/10 text-[#BE185D] border-[#EC4899]/25 dark:bg-[#F472B6]/15 dark:text-[#F472B6] dark:border-[#F472B6]/35',
  },
];

export const TOPICS_BY_ID: Record<TopicId, TopicInfo> = TOPICS.reduce(
  (acc, topic) => {
    acc[topic.id] = topic;
    return acc;
  },
  {} as Record<TopicId, TopicInfo>,
);
