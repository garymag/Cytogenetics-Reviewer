import { TopicLecture } from '../../types/quiz';

export const GENETIC_DISORDERS_LECTURE: TopicLecture = {
  topicId: 'genetic-disorders',
  subtitle:
    'Inherited vs. de novo variants, the 3 major disorder classes, Mendelian ratios, all 8 single-gene conditions, numerical & structural chromosomal abnormalities, genotype/phenotype/penetrance/expressivity, and the 5 cytogenetic/molecular lab methods.',
  sourceRefs: [
    'Advance Reading Material (Sec. IV, pp. 5–6; Sec. XI–XII, pp. 12–13)',
    'Student Reading Material: Genetic Disorders & Recombinant DNA (Part I, Sec. 1–11, pp. 1–3)',
    'Pyeritz, Korf & Grody (2019)'
  ],
  learningOutcomes: [
    'Distinguish `inherited` germline variants from `de novo` (spontaneous) variants and map mutations through the Central Dogma cascade.',
    'Classify genetic conditions across the three major categories: `single-gene` (Mendelian), `chromosomal` (numerical/structural), and `multifactorial`.',
    'Calculate Mendelian recurrence probabilities (`Hh × hh`, `Aa × Aa`, and `X-linked` transmission) and explain variable female carrier expression.',
    'Recall the gene, inheritance mode, and clinical hallmarks of all 8 benchmark single-gene disorders (`HBB`, `CFTR`, `HTT`, `FGFR3`, `PAH`, `F8`, `DMD`, `TYR`).',
    'Interpret numerical karyotypes (`47,XX,+21`, `47,XY,+18`, `47,XX,+13`, `45,X`, `47,XXY`) and structural rearrangements (`deletion`, `duplication`, `inversion`, `translocation`, `insertion`).',
    'Select the right diagnostic assay (`Karyotyping`, `FISH`, `PCR`, `DNA sequencing`, `Chromosomal microarray`) including metaphase workflow steps and method limitations.'
  ],
  sections: [
    {
      id: 'gd-origin-classes',
      title: '1. Origin of Variants (Inherited vs. De Novo) & Three Disorder Classes',
      badge: 'Classification',
      paragraphs: [
        'Genetic disorders arise when DNA sequence changes (`point mutations`, `indels`), meiotic chromosome segregation errors (`nondisjunction`), structural chromosome breaks, or defective DNA replication/repair alter normal RNA or protein output. Connecting back to the Central Dogma, a DNA defect disturbs `transcription` (`mRNA` quantity or splicing) or `translation` (amino acid sequence, length, or folding), producing cellular dysfunction.',
        'Clinically, a pathogenic variant is either `inherited` from one or both parents via egg or sperm, or arises `de novo` as a new change in a germ cell or early embryo—meaning absence of family history never rules out a genetic etiology.'
      ],
      tables: [
        {
          id: 'gd-inherited-denovo-table',
          title: 'Inherited vs. De Novo Genetic Variants (Student Reading Sec. 2)',
          headers: ['Origin', 'How It Arises', 'Family History & Recurrence Implication'],
          rows: [
            [
              'Inherited Variant',
              'Present in one or both biological parents’ germline and transmitted at conception',
              'Often shows an affected parent, affected siblings, or extended pedigree pattern; follows predictable Mendelian recurrence risk'
            ],
            [
              'De Novo (New) Variant',
              'Spontaneous DNA change in a parental germ cell (sperm/egg) or early post-zygotic embryo; parents usually test negative in blood',
              'Typically sporadic with NO prior family history (e.g., most `FGFR3` achondroplasia or `Trisomy 21` meiotic nondisjunction cases), yet once present in the child’s germline it becomes heritable to future offspring'
            ]
          ]
        },
        {
          id: 'gd-three-classes-table',
          title: 'Three Major Classes of Genetic Disorders',
          headers: ['Disorder Class', 'Primary Genetic Unit Affected', 'Typical Examples'],
          rows: [
            [
              '1. Single-Gene (Monogenic / Mendelian)',
              'Pathogenic variant in one specific gene on autosomes `1–22` or sex chromosomes (`X`/`Y`)',
              '`Sickle cell disease`, `Cystic fibrosis`, `Huntington disease`, `Hemophilia A`, `DMD`'
            ],
            [
              '2. Chromosomal',
              'Missing, extra, or structurally rearranged whole chromosomes or large multi-gene segments',
              '`Trisomy 21`, `Trisomy 18`, `Trisomy 13`, `Turner (45,X)`, `Klinefelter (47,XXY)`, `Translocations`'
            ],
            [
              '3. Multifactorial (Complex)',
              'Combined small effects of multiple gene variants interacting with diet, lifestyle, and environment',
              '`Type 2 diabetes mellitus`, `Hypertension`, `Congenital heart defects`, `Certain cancers`'
            ]
          ]
        }
      ]
    },
    {
      id: 'gd-mendelian-eight-disorders',
      title: '2. Mendelian Inheritance Mechanics & The 8 Single-Gene Disorders',
      badge: 'Single-Gene Pathology',
      paragraphs: [
        'Single-gene disorders follow classical Mendelian transmission across the `22` pairs of `autosomes` or the sex chromosomes (`X` and `Y`). In `autosomal dominant` conditions, one mutant allele suffices (`Hh × hh` yields `50%` affected offspring and `50%` unaffected offspring, affecting males and females equally). In `autosomal recessive` conditions (`Aa × Aa` carrier cross), each pregnancy carries `25%` affected (`aa`), `50%` unaffected carrier (`Aa`), and `25%` unaffected non-carrier (`AA`) probability.',
        'In `X-linked recessive` inheritance, males carry one `X` and one `Y`, so one hemizygous variant causes disease; an affected father transmits his `Y` to all sons (0% transmission) and his variant `X` to all daughters (`100%` carrier daughters). Crucially, heterozygous female carriers do not always remain symptom-free: random or skewed `X-chromosome inactivation` can produce mild-to-moderate manifestations (for example, reduced factor VIII clotting activity or mild muscle weakness).'
      ],
      tables: [
        {
          id: 'gd-eight-single-gene-table',
          title: 'Benchmark Single-Gene Disorders (Student Reading Sec. 5)',
          headers: ['Disorder', 'Mode', 'Gene', 'Mechanism & Hallmark Clinical Features'],
          rows: [
            [
              'Sickle Cell Disease',
              'Autosomal Recessive',
              '`HBB`',
              'Beta-globin missense (`Glu6Val`); deoxygenated `HbS` polymerizes → rigid sickle RBCs, hemolytic anemia, vaso-occlusive pain crises'
            ],
            [
              'Cystic Fibrosis',
              'Autosomal Recessive',
              '`CFTR`',
              'Defective epithelial chloride/bicarbonate channel → thick viscous mucus obstructing airways and pancreatic ducts, chronic lung infections, malabsorption'
            ],
            [
              'Phenylketonuria (PKU)',
              'Autosomal Recessive',
              '`PAH`',
              'Phenylalanine hydroxylase deficiency → toxic accumulation of phenylalanine damaging the developing brain; preventable with early newborn screening & low-Phe diet'
            ],
            [
              'Oculocutaneous Albinism',
              'Autosomal Recessive',
              '`TYR` (classic)',
              'Tyrosinase melanin biosynthesis defect → reduced or absent pigment in skin, hair, and iris/retina with foveal hypoplasia & photophobia'
            ],
            [
              'Huntington Disease',
              'Autosomal Dominant',
              '`HTT`',
              'Expanded `CAG` trinucleotide repeat → toxic polyglutamine huntingtin aggregates causing adult-onset progressive chorea, psychiatric changes, and cognitive decline'
            ],
            [
              'Achondroplasia',
              'Autosomal Dominant',
              '`FGFR3`',
              'Gain-of-function receptor tyrosine kinase activation → inhibited chondrocyte bone growth plate elongation (disproportionate short stature); most cases arise `de novo`'
            ],
            [
              'Hemophilia A',
              'X-Linked Recessive',
              '`F8`',
              'Coagulation Factor VIII deficiency → prolonged bleeding, hemarthroses (joint bleeds), and deep tissue hematomas predominantly in males'
            ],
            [
              'Duchenne Muscular Dystrophy (DMD)',
              'X-Linked Recessive',
              '`DMD`',
              'Loss-of-function frameshift/deletion in huge `dystrophin` gene → progressive proximal skeletal muscle degeneration, calf pseudohypertrophy, early loss of ambulation'
            ]
          ]
        }
      ],
      callouts: [
        {
          id: 'gd-trap-carrier',
          kind: 'trap',
          title: 'Exam Trap: Female Carriers in X-Linked Disorders & De Novo Dominance',
          body: 'Never assume a female carrier of `F8` or `DMD` is 100% asymptomatic—skewed X-inactivation can produce milder clinical signs. Also remember: unaffected parents can still have a child with an autosomal dominant disorder like `achondroplasia` via a `de novo` germline mutation.'
        }
      ]
    },
    {
      id: 'gd-chromosomal',
      title: '3. Chromosomal Disorders: Numerical Aneuploidy & Structural Rearrangements',
      badge: 'Cytogenetics Core',
      paragraphs: [
        'Human somatic cells normally possess `46` chromosomes (`46,XX` or `46,XY`). Changes in whole chromosome number are called `aneuploidy`: gaining one extra copy is `trisomy` (`47` chromosomes), whereas losing one copy is `monosomy` (`45` chromosomes). Most aneuploidies stem from `nondisjunction`—failure of homologous chromosomes (meiosis I) or sister chromatids (meiosis II) to separate cleanly.',
        'Alternatively, double-strand DNA breaks followed by erroneous rejoining generate **structural rearrangements** (balanced when total genetic dosage stays intact, or unbalanced when segments are lost or gained). Beside the four classic structural categories—`deletion`, `duplication`, `inversion`, and `translocation`—chromosome diagrams also depict `insertion` (moving a segment from one chromosome locus into another).'
      ],
      tables: [
        {
          id: 'gd-aneuploidy-table',
          title: 'Numerical Chromosomal Syndromes & Karyotype Interpretation',
          headers: ['Syndrome', 'Karyotype Formula', 'Key Cytogenetic & Clinical Interpretation'],
          rows: [
            [
              'Down Syndrome',
              '`47,XX,+21` or `47,XY,+21`',
              'Extra chromosome `21` (`Trisomy 21`, most viable autosomal trisomy); characteristic hypotonia, craniofacial features, developmental delay, congenital heart defects'
            ],
            [
              'Edwards Syndrome',
              '`47,XX,+18` or `47,XY,+18`',
              'Extra chromosome `18` (`Trisomy 18`); severe growth restriction, clenched overlapping fingers, rocker-bottom feet, congenital heart defects, high infant mortality'
            ],
            [
              'Patau Syndrome',
              '`47,XX,+13` or `47,XY,+13`',
              'Extra chromosome `13` (`Trisomy 13`); holoprosencephaly, cleft lip/palate, polydactyly, severe multisystem malformations'
            ],
            [
              'Turner Syndrome',
              '`45,X`',
              'Monosomy of the X chromosome (`45` total); only viable full human monosomy; short stature, webbed neck, ovarian dysgenesis/infertility, coarctation of aorta'
            ],
            [
              'Klinefelter Syndrome',
              '`47,XXY`',
              'Extra X chromosome in males (`47` total); tall eunuchoid stature, hypogonadism, gynecomastia, reduced fertility'
            ]
          ]
        },
        {
          id: 'gd-structural-table',
          title: 'Structural Chromosomal Rearrangements',
          headers: ['Rearrangement Type', 'Chromosomal Alteration', 'Genetic Consequence'],
          rows: [
            [
              'Deletion',
              'Loss of a terminal or interstitial chromosome segment',
              'Haploinsufficiency / gene loss (unbalanced); often causes multisystem developmental syndromes'
            ],
            [
              'Duplication',
              'Repetition / extra copy of a chromosome segment',
              'Excess gene dosage (unbalanced); disrupts dosage-sensitive developmental pathways'
            ],
            [
              'Inversion',
              'Segment breaks out, flips `180°`, and reinserts in reverse orientation',
              'Usually balanced in the carrier, but can disrupt a gene at breakpoints or create unbalanced gametes during meiotic crossing over'
            ],
            [
              'Translocation (Reciprocal / Robertsonian)',
              'Exchange or fusion of segments between two non-homologous chromosomes',
              'Balanced carriers often show normal phenotype yet face high risk of `infertility`, `recurrent pregnancy loss`, or unbalanced offspring (e.g., `BCR-ABL` Philadelphia chromosome in CML)'
            ],
            [
              'Insertion',
              'Segment removed from one chromosome and inserted into another region/chromosome',
              'Carrier may remain balanced, while offspring inheriting only one derivative chromosome suffer net deletion or duplication'
            ]
          ]
        }
      ]
    },
    {
      id: 'gd-multifactorial-terms',
      title: '4. Multifactorial Inheritance & Essential Clinical Genetics Terms',
      badge: 'Conceptual Definitions',
      paragraphs: [
        'Unlike Mendelian traits driven by one major locus, `multifactorial` conditions (`type 2 diabetes mellitus`, `hypertension`, `congenital heart defects`, and `some cancers`) arise from cumulative polygenic susceptibility interacting with diet, physical activity, environmental exposures, and life-course factors. Consequently, family history increases statistical risk rather than delivering a deterministic Mendelian percentage.',
        'Even among individuals who inherit an identical disease-causing variant, clinical outcomes vary dramatically—an observation captured by four core genetics terms.'
      ],
      rules: [
        {
          term: 'Genotype',
          detail:
            'The specific genetic constitution / set of alleles an individual carries at one locus or across the genome (for example, `HbA/HbS` or `47,XX,+21`).'
        },
        {
          term: 'Phenotype',
          detail:
            'The observable biochemical, physiological, or physical traits of an individual resulting from genotype–environment interaction (for example, normal carrier blood count vs. vaso-occlusive crises).'
        },
        {
          term: 'Penetrance (All-or-None Proportion)',
          detail:
            'The probability or percentage of individuals carrying a specific disease genotype who actually manifest the associated phenotype (`100%` complete penetrance vs. incomplete/reduced penetrance < `100%`).'
        },
        {
          term: 'Expressivity (Degree / Severity Spectrum)',
          detail:
            'Variation in clinical severity, age of onset, or organ involvement among different individuals who all carry the SAME pathogenic genotype and express the disorder.'
        }
      ],
      callouts: [
        {
          id: 'gd-rule-pen-exp',
          kind: 'rule',
          title: 'Key Rule of Thumb: Penetrance = "Whether", Expressivity = "How Much"',
          body: 'Remember: `Penetrance` is a binary yes/no count across carriers (`Does the person show any sign of the disorder at all?`), whereas `Expressivity` measures symptom severity (`Mild trait vs. severe multiorgan disease among affected carriers`).'
        }
      ]
    },
    {
      id: 'gd-lab-methods',
      title: '5. Cytogenetic & Molecular Diagnostic Methods + Worked Traces',
      badge: 'Diagnostic Selection',
      paragraphs: [
        'Clinical cytogenetics and molecular laboratories are consulted when patients present with `congenital abnormalities`, `developmental delays`, `infertility`, `recurrent pregnancy loss`, or `hematologic malignancies`. Selecting the right assay depends on scale: whole-chromosome abnormalities require microscopy (`karyotyping`) or targeted probes (`FISH`), submicroscopic copy gains/losses need `chromosomal microarray`, and single-base variants require `PCR` or `DNA sequencing`.',
        'Classical **karyotyping** follows five strict laboratory steps: (1) obtain dividing cells (e.g., peripheral blood lymphocytes, amniocytes, or bone marrow), (2) culture cells briefly to stimulate mitosis, (3) arrest cells at **metaphase** (`colchicine`/`Colcemid`) when chromosomes are maximally condensed, (4) stain chromosomes (`G-banding`) to reveal light/dark band patterns, and (5) photograph and arrange homologous pairs systematically by **size, banding pattern, and centromere position** (`metacentric`, `submetacentric`, `acrocentric`). In contrast, `FISH` acts as a glowing **"molecular highlighter"** usable on either `metaphase` spreads or non-dividing `interphase` nuclei.'
      ],
      tables: [
        {
          id: 'gd-lab-methods-table',
          title: 'Diagnostic Laboratory Methods, Targets & Limitations (Student Reading Sec. 11)',
          headers: ['Lab Method', 'Primary Targets Detected', 'Core Advantage & Key Limitation'],
          rows: [
            [
              'Karyotyping (G-Banding)',
              'Whole-chromosome aneuploidy (`Trisomy 21`, `45,X`, `47,XXY`) & large structural rearrangements (>5–10 Mb)',
              'Assesses the entire chromosome set at once and sees balanced translocations; **Limitation:** low resolution (~5–10 Mb) misses small microdeletions and single-base mutations, requires dividing metaphase cells'
            ],
            [
              'FISH (Fluorescence In Situ Hybridization)',
              'Targeted microdeletions, gene amplifications (`ERBB2/HER2`), specific translocations (`BCR-ABL`), rapid aneuploidy counts',
              'Works rapidly on `interphase` OR `metaphase` cells; **Limitation:** only sees the exact locus matched by the probe ("you only find what you look for")'
            ],
            [
              'PCR (Polymerase Chain Reaction)',
              'Specific known sequence targets, repeat expansions, targeted allele assays, infectious genomes',
              'Rapid, sensitive amplification from tiny DNA samples; **Limitation:** requires prior sequence knowledge to design primers and cannot survey unknown variants genome-wide'
            ],
            [
              'DNA Sequencing (Sanger / NGS)',
              'Single-nucleotide substitutions (`HBB Glu6Val`), small indels, splice variants at exact base resolution',
              'Gold-standard base-pair resolution; **Limitation:** standard short-read sequencing cannot reliably detect large balanced structural rearrangements or heterochromatic centromeres'
            ],
            [
              'Chromosomal Microarray (CMA)',
              'Genome-wide submicroscopic copy-number variants (`CNVs` — microdeletions & microduplications down to kb scale)',
              'High-resolution CNV scan without needing dividing cells; **Limitation:** CANNOT detect truly `balanced` translocations/inversions (net DNA dosage = normal) or single-base point mutations'
            ]
          ]
        }
      ],
      examples: [
        {
          id: 'gd-punnett-karyotype-trace',
          title: 'Worked Recurrence & Cytogenetic Triage Scenarios',
          languageLabel: 'Clinical Triage',
          caption:
            'Applying Mendelian probabilities, balanced translocation carrier risk, and diagnostic assay limits.',
          code: `Case A (Autosomal Recessive Aa × Aa): Calculate affected / carrier / non-carrier odds.
Case B (Balanced Translocation t(14;21) Parent): Why was Chromosomal Microarray normal despite 3 recurrent miscarriages?
Case C (Suspected Microdeletion < 2 Mb): Karyotype reported normal 46,XY. Next best assay?`,
          output: `Case A: 25% affected (aa), 50% unaffected carrier (Aa), 25% unaffected non-carrier (AA).
Case B: Microarray only measures net DNA dosage gain/loss; a BALANCED translocation keeps total DNA copy number equal, so conventional Karyotyping (or metaphase FISH) is required!
Case C: Chromosomal Microarray (genome-wide submicroscopic CNV scan) or targeted locus FISH—both resolve deletions far below karyotype (~5–10 Mb) optical limits.`,
          annotations: [
            'Remember: **Balanced rearrangements** = normal CMA copy number → detected by **Karyotype** or breakpoint **FISH**.',
            '**Submicroscopic microdeletions/duplications** = below Karyotype resolution → detected by **CMA** or targeted **FISH**.',
            '**Point mutations / single-base indels** = detected by **DNA sequencing** or targeted **PCR**.'
          ]
        }
      ]
    }
  ]
};
