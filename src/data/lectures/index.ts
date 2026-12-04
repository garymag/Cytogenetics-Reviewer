import { TopicId, TopicLecture } from '../../types/quiz';
import { TRANSCRIPTION_LECTURE } from './transcription';
import { TRANSLATION_LECTURE } from './translation';
import { GENETIC_DISORDERS_LECTURE } from './geneticDisorders';
import { RECOMBINANT_DNA_LECTURE } from './recombinantDna';
import { DNA_TECHNOLOGY_LECTURE } from './dnaTechnology';
import { GENE_THERAPY_LECTURE } from './geneTherapy';

export const LECTURES: TopicLecture[] = [
  TRANSCRIPTION_LECTURE,
  TRANSLATION_LECTURE,
  GENETIC_DISORDERS_LECTURE,
  RECOMBINANT_DNA_LECTURE,
  DNA_TECHNOLOGY_LECTURE,
  GENE_THERAPY_LECTURE
];

export const LECTURES_BY_TOPIC_ID: Record<TopicId, TopicLecture> = LECTURES.reduce(
  (acc, item) => {
    acc[item.topicId] = item;
    return acc;
  },
  {} as Record<TopicId, TopicLecture>
);
