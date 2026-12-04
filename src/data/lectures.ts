import type { TopicId, TopicLecture } from '../types/quiz';

export const LECTURES: TopicLecture[] = [
  {
    topicId: 'transcription',
    subtitle: 'Central Dogma, DNA Strands, RNA Polymerase & Eukaryotic Pre-mRNA Processing',
    sourceRefs: [
      'Advance Reading Material (pp. 1–3)',
      'Transcription & Translation Lecture (Slides 4–15, 32–33)',
    ],
    summary: [
      'In the Central Dogma (`DNA → RNA → Protein`), DNA stores hereditary instructions inside the nucleus while transcription copies genetic information from a DNA template into RNA—particularly messenger RNA (`mRNA`). `RNA polymerase` catalyzes phosphodiester-bond formation between ribonucleoside triphosphates (`ATP`, `GTP`, `CTP`, and `UTP`), incorporating uracil (`U`) instead of thymine (`T`).',
      'Transcription proceeds through three stages: Initiation (transcription factors and `RNA polymerase II` bind the `promoter`, assisted at a distance by enhancers and silencers via DNA looping), Elongation (reading the DNA template/antisense strand `3′ → 5′` to synthesize complementary, antiparallel RNA `5′ → 3′`), and Termination (cleavage downstream of a polyadenylation signal and polymerase dissociation).',
      'In eukaryotes, the initial RNA polymerase II transcript (`pre-mRNA`) is not yet mature; it undergoes nuclear processing—`5′ capping` (`7-methylguanosine`), `3′ polyadenylation` (poly-A tail), and `RNA splicing` (spliceosome removal of introns and joining of exons, including alternative splicing for protein diversity)—before export through nuclear pores.',
    ],
    keyTakeaways: [
      'Template (antisense) strand is read `3′ → 5′`; new RNA grows `5′ → 3′` by adding nucleotides to the `3′` end.',
      'Coding (sense) DNA strand matches the RNA sequence except DNA has `T` where RNA has `U`.',
      'Prokaryotes lack a nucleus and can couple transcription and translation; eukaryotes transcribe in the nucleus with multiple RNA polymerases and process `pre-mRNA`.',
      'Abnormal splicing (e.g., beta-thalassemia) can alter reading frames or protein domains even when the DNA coding sequence is unchanged.',
    ],
    examples: [
      {
        id: 'tr-ex-1',
        title: 'Guided Practice 1: Transcribe a DNA Template Strand',
        languageLabel: 'BASE PAIRING',
        code: `Template DNA (3′ → 5′):  3′–TAC GGA CTT ACT–5′
Pairing rules:           DNA A→U | T→A | C→G | G→C
Synthesize RNA:          5′ → 3′ (complementary & antiparallel)`,
        output: `mRNA (5′ → 3′):          5′–AUG CCU GAA UGA–3′
First codon (AUG):       Start codon (specifies Methionine, Met)
Last codon (UGA):        Stop codon (signals end of translation)`,
        caption: 'Transcription & Translation, Guided Practice 1 (Slide 15).',
      },
      {
        id: 'tr-ex-2',
        title: 'Eukaryotic Pre-mRNA Processing Pipeline',
        languageLabel: 'RNA PROCESSING',
        code: `Initial Pol II transcript (pre-mRNA):
5′–[5′-UTR]–[Exon 1]–[Intron]–[Exon 2]–[Intron]–[Exon 3]–[3′-UTR]–3′
Modifications: Add 5′ m7G cap + Spliceosome excision + 3′ Poly-A tail`,
        output: `Mature mRNA (exported through nuclear pores):
5′ [m7G Cap]–[5′-UTR]–[Exon 1][Exon 2][Exon 3]–[3′-UTR]–[AAAAAAA] 3′`,
        caption: 'Advance Reading Material (p. 2) & Lecture Slides 11–12.',
      },
    ],
    tables: [
      {
        id: 'tr-tbl-1',
        title: 'Three Modifications of Eukaryotic Pre-mRNA',
        headers: ['Modification', 'Location', 'Main Function'],
        rows: [
          [
            '5′ Cap (7-methylguanosine, m7G)',
            'Beginning (5′ end)',
            'Protects mRNA from enzymatic breakdown, aids nuclear export, and helps ribosome recognition',
          ],
          [
            '3′ Poly-A Tail',
            'End (3′ end after cleavage)',
            'Protects mRNA from degradation, increases stability/lifespan, and supports export and translation',
          ],
          [
            'RNA Splicing (Spliceosome)',
            'Throughout the transcript',
            'Removes non-coding introns and joins exons; alternative splicing yields distinct isoforms',
          ],
        ],
      },
      {
        id: 'tr-tbl-2',
        title: 'Transcription in Prokaryotes vs. Eukaryotes',
        headers: ['Feature', 'Prokaryotes', 'Eukaryotes'],
        rows: [
          ['Compartment', 'Cytoplasm (no nucleus)', 'Nucleus (mRNA exported for translation)'],
          ['Coupling', 'Transcription and translation can be coupled', 'Separated in space and time'],
          ['RNA Polymerase', 'Generally one main RNA polymerase', 'Multiple nuclear RNA polymerases (e.g., Pol II)'],
          ['RNA Processing', 'No nuclear pre-mRNA capping/splicing pipeline', '5′ capping, splicing, and 3′ polyadenylation'],
        ],
      },
    ],
    examTraps: [
      {
        id: 'tr-trap-1',
        title: 'Template vs. Coding Strand Directionality',
        body: 'Do not confuse which strand `RNA polymerase` reads. It reads the `template (antisense)` strand `3′ → 5′` to build RNA `5′ → 3′`. The opposite `coding (sense)` strand simply shares the RNA sequence (`T` instead of `U`).',
      },
      {
        id: 'tr-trap-2',
        title: 'Pre-mRNA Is Not Immediately Mature mRNA',
        body: 'When eukaryotic `RNA polymerase II` cleaves and releases a protein-coding transcript, the product is `pre-mRNA`—it still requires `5′ capping`, `3′ polyadenylation`, and `splicing` before translation.',
      },
      {
        id: 'tr-trap-3',
        title: 'Disease Without Coding-Base Substitution',
        body: 'Errors in `RNA processing` (such as abnormal splicing in certain forms of `beta-thalassemia`) can alter the reading frame or remove protein domains even when the DNA coding exons themselves are unchanged.',
      },
    ],
  },
  {
    topicId: 'translation',
    subtitle: 'Genetic Code, Codon–Anticodon Pairing, Ribosome Sites, Protein Folding & Clinical Variants',
    sourceRefs: [
      'Advance Reading Material (pp. 3–5)',
      'Transcription & Translation Lecture (Slides 16–30, 34)',
    ],
    summary: [
      'Translation decodes mature `mRNA` on ribosomes in the cytoplasm or attached to the rough endoplasmic reticulum to assemble a polypeptide chain. Key players include `mRNA` (carries codons), `tRNA` (adaptor carrying an anticodon and amino acid), `aminoacyl-tRNA synthetase` (attaches the correct amino acid to its matching tRNA), and the `ribosome` (whose large-subunit `rRNA` acts as a catalytic `ribozyme` forming peptide bonds).',
      'Of the `64` possible three-nucleotide `mRNA` codons, `61` specify amino acids and `3` (`UAA`, `UAG`, `UGA`) act as stop codons. The genetic code is degenerate (several codons can specify one amino acid, aided by `wobble` pairing at the `third` codon position) yet unambiguous. `AUG` usually serves as the start codon (`Methionine`), establishing the reading frame in the ribosomal `P site` after `5′ cap` scanning in a `Kozak` context.',
      'During elongation, incoming `aminoacyl-tRNA` enters the `A site`, peptide bonds form and transfer the chain, and translocation shifts tRNAs `A → P → E` until a stop codon enters the `A site` and `release factors` trigger polypeptide release. Polypeptides fold through primary, secondary (alpha helices and beta sheets), tertiary, and sometimes quaternary structures; variants at any stage can produce disorders such as `sickle cell disease` or `beta-thalassemia`.',
    ],
    keyTakeaways: [
      'Codons are read `5′ → 3′` on `mRNA` and pair antiparallel (`3′ → 5′`) with `tRNA` anticodons (`5′-AUG-3′` pairs with `3′-UAC-5′`).',
      'Ribosome sites: `A` = incoming aminoacyl-tRNA, `P` = tRNA holding growing peptide, `E` = exiting uncharged tRNA.',
      'No standard `tRNA` matches stop codons (`UAA`, `UAG`, `UGA`); `release factors` recognize them in the `A site`.',
      'Molecular RNA assays: `RT-PCR` converts RNA to `cDNA`; `qPCR` monitors amplification in real time; `RNA-seq` assesses transcript abundance and splice variants.',
    ],
    examples: [
      {
        id: 'tl-ex-1',
        title: 'Antiparallel Codon–Anticodon & Termination Trace',
        languageLabel: 'TRANSLATION TRACE',
        code: `mRNA (5′ → 3′):    5′–AUG – CCU – GAA – UGA–3′
Initiation:        Small subunit scans 5′ cap → AUG in P site
tRNA anticodon:    3′–UAC–5′ (carries Methionine)
Termination codon: UGA enters A site`,
        output: `Codon 1 (AUG) → Met (start) | Codon 2 (CCU) → Pro | Codon 3 (GAA) → Glu
UGA in A site → recognized by Release Factor (no standard tRNA matches)
Result: Completed polypeptide released; ribosomal subunits & tRNA recycled`,
        caption: 'Transcription & Translation, Slides 15 & 20–24.',
      },
      {
        id: 'tl-ex-2',
        title: 'Clinical Variant Trace: Sickle Cell Disease vs. Beta-Thalassemia',
        languageLabel: 'GENOTYPE → PHENOTYPE',
        code: `Sickle Cell Disease:  HBB missense variant at beta-globin amino acid 6
                      Glutamic acid ──▶ Valine
Beta-Thalassemia:     HBB variants in transcription, splicing, stability, or translation`,
        output: `Sickle Cell (HbS):    Polymerizes when deoxygenated → rigid sickle RBCs → hemolysis & vaso-occlusion
Beta-Thalassemia:     Reduced/absent beta-globin → globin-chain imbalance → ineffective erythropoiesis`,
        caption: 'Transcription & Translation, Slides 28–29.',
      },
    ],
    tables: [
      {
        id: 'tl-tbl-1',
        title: 'Transcription vs. Translation',
        headers: ['Feature', 'Transcription', 'Translation'],
        rows: [
          ['Main process', 'DNA → RNA', 'mRNA → Polypeptide (protein)'],
          ['Location (eukaryotes)', 'Nucleus', 'Cytoplasm or rough ER ribosomes'],
          ['Main machinery', 'RNA polymerase', 'Ribosome (with tRNA & factors)'],
          ['Building blocks', 'Ribonucleotides (ATP, GTP, CTP, UTP)', 'Amino acids'],
          ['Main product', 'RNA transcript (pre-mRNA → mRNA)', 'Polypeptide → functional protein'],
        ],
      },
      {
        id: 'tl-tbl-2',
        title: 'Ribosome Functional Sites & Gene-Expression Variants',
        headers: ['Structure / Variant', 'Role or Molecular Effect', 'Clinical / Functional Example'],
        rows: [
          ['A site (Aminoacyl)', 'Receives incoming aminoacyl-tRNA', 'Checked for codon–anticodon accuracy'],
          ['P site (Peptidyl)', 'Holds tRNA with growing polypeptide', 'Initiator Met-tRNA binds AUG here'],
          ['E site (Exit)', 'Releases empty/uncharged tRNA', 'Follows A → P → E translocation'],
          ['Missense variant', 'Changes one encoded amino acid', 'Sickle cell disease (HBB Glu6Val)'],
          ['Nonsense variant', 'Introduces premature stop codon', 'Truncated, often nonfunctional protein'],
          ['Synonymous / Frameshift', 'Same amino acid / indels not multiples of 3', 'Silent vs. shifted downstream reading frame'],
        ],
      },
    ],
    examTraps: [
      {
        id: 'tl-trap-1',
        title: 'Wobble Occurs at the Third Codon Position',
        body: 'Degeneracy allows some `tRNAs` to recognize multiple synonymous codons via `wobble` at the **third** codon position—not the first or second position.',
      },
      {
        id: 'tl-trap-2',
        title: 'Release Factors vs. tRNA at Termination',
        body: 'No standard `tRNA` carries a "stop amino acid" for `UAA`, `UAG`, or `UGA`. Instead, `release factors` bind the stop codon in the `A site` and promote polypeptide release.',
      },
      {
        id: 'tl-trap-3',
        title: 'Frameshift Rule (Multiples of Three)',
        body: 'Insertions or deletions only preserve the downstream reading frame when their length is a multiple of `3` nucleotides; indels not divisible by `3` cause a `frameshift`.',
      },
    ],
  },
  {
    topicId: 'genetic-disorders',
    subtitle: 'Inherited vs. De Novo Variants, Mendelian Patterns, Aneuploidy & Structural Rearrangements',
    sourceRefs: [
      'Advance Reading Material (pp. 5–6)',
      'Student Reading Material (Part I, Sections 1–11)',
    ],
    summary: [
      'Genetic disorders arise from changes in a single gene (`Mendelian`), multiple genes plus environmental factors (`Multifactorial`, such as type 2 diabetes, hypertension, and some congenital heart defects/cancers), or entire chromosomes/segments (`Chromosomal`). Crucially, "genetic" means genetic material is involved, whereas "inherited" describes parental transmission—so a genetic disorder can also arise `de novo` in an egg, sperm, or early embryo without a family history.',
      'Single-gene conditions follow `autosomal dominant` (one altered copy sufficient; `Hh × hh` gives `50%` chance per pregnancy), `autosomal recessive` (two altered copies required; carrier cross `Aa × Aa` gives `25%` affected, `50%` carrier, `25%` non-carrier), or `X-linked` inheritance (fathers pass `X` to daughters and `Y` to sons). Penetrance measures the proportion of genotype carriers showing the trait, while expressivity describes the severity range.',
      'Chromosomal disorders include `aneuploidy` (gain or loss of whole chromosomes, commonly from `nondisjunction` during cell division, yielding trisomies like `Trisomy 21` or monosomies like `45,X`) and structural rearrangements (`deletion`, `duplication`, `inversion`, `translocation`). Laboratory diagnosis matches the clinical question using `karyotyping` (metaphase spreads), `FISH`, `PCR`, `DNA sequencing`, and `chromosomal microarray`.',
    ],
    keyTakeaways: [
      'Autosomal recessive carrier cross (`Aa × Aa`): `25%` affected (`aa`), `50%` carrier (`Aa`), `25%` neither altered copy (`AA`).',
      'X-linked recessive inheritance: males have one `X` chromosome and are often affected; fathers never pass `X`-linked traits to sons.',
      'Numerical karyotypes: Down (`Trisomy 21`), Edwards (`Trisomy 18`), Patau (`Trisomy 13`), Turner (`45,X`), Klinefelter (`47,XXY`).',
      'Cytogenetic testing supports evaluation of congenital abnormalities, developmental delay, infertility, recurrent pregnancy loss, and hematologic malignancies.',
    ],
    examples: [
      {
        id: 'gd-ex-1',
        title: 'Mendelian Cross Probabilities (Per Pregnancy)',
        languageLabel: 'INHERITANCE MATH',
        code: `Autosomal Dominant (Hh × hh):  1 affected parent (Hh) + 1 unaffected (hh)
Autosomal Recessive (Aa × Aa): 2 unaffected carrier parents (Aa × Aa)
X-Linked Father Transmission:  Father (XY) → X to daughters, Y to sons`,
        output: `Hh × hh → 50% affected (Hh) | 50% unaffected (hh)
Aa × Aa → 25% affected (aa) | 50% carrier (Aa) | 25% non-carrier (AA)
X-Linked → No male-to-male transmission from father to son`,
        caption: 'Student Reading Material, Section 5 (p. 2).',
      },
      {
        id: 'gd-ex-2',
        title: 'Numerical & Structural Chromosome Shorthand',
        languageLabel: 'CYTOGENETICS',
        code: `Aneuploidies:  Trisomy 21 | Trisomy 18 | Trisomy 13 | 45,X | 47,XXY
Structural:    Deletion | Duplication | Inversion | Translocation`,
        output: `Trisomy 21 = Down syndrome (47 chr)   | Trisomy 18 = Edwards | Trisomy 13 = Patau
45,X       = Turner syndrome (45 chr) | 47,XXY     = Klinefelter (extra X in male)
Deletion: loss | Duplication: repeat | Inversion: reversed | Translocation: moved`,
        caption: 'Student Reading Material, Section 7 (pp. 2–3).',
      },
    ],
    tables: [
      {
        id: 'gd-tbl-1',
        title: 'Inherited vs. De Novo Genetic Changes',
        headers: ['Feature', 'Inherited Change', 'De Novo Change'],
        rows: [
          ['Meaning', 'Passed from a parent to a child', 'Newly occurring variant'],
          ['Parent blood sample', 'Present in a parent’s genetic material', 'Usually not detected in routine blood'],
          ['Family history', 'May be present', 'Often absent'],
          ['When it occurs', 'Transmitted via egg or sperm', 'Arises in egg, sperm, or early embryo'],
          ['Lecture example', 'Sickle cell disease', 'Achondroplasia (FGFR3)'],
        ],
      },
      {
        id: 'gd-tbl-2',
        title: 'Single-Gene Disorders, Genes & Main Lecture Effects',
        headers: ['Disorder', 'Gene', 'Main Effect Described in Lecture'],
        rows: [
          ['Sickle cell disease', 'HBB', 'Abnormal hemoglobin (HbS) production'],
          ['Cystic fibrosis', 'CFTR', 'Thick, sticky mucus'],
          ['Huntington disease', 'HTT', 'Progressive brain cell damage'],
          ['Achondroplasia', 'FGFR3', 'Disproportionate short stature'],
          ['Phenylketonuria (PKU)', 'PAH', 'Impaired phenylalanine metabolism'],
          ['Hemophilia A', 'F8', 'Deficiency of clotting factor VIII'],
          ['Duchenne muscular dystrophy', 'DMD', 'Progressive muscle weakness'],
          ['Albinism (some forms)', 'TYR', 'Reduced or absent melanin production'],
        ],
      },
    ],
    examTraps: [
      {
        id: 'gd-trap-1',
        title: '“Genetic” Does Not Always Mean “Inherited”',
        body: 'A `de novo` variant (such as `FGFR3` in achondroplasia) involves genetic material without being inherited from either parent’s somatic DNA—so absence of family history never rules out a genetic disorder.',
      },
      {
        id: 'gd-trap-2',
        title: 'Karyotyping Arrests Cells in Metaphase, Not Interphase',
        body: 'Standard `karyotyping` arrests dividing cells in `metaphase` (when chromosomes are condensed and visible), whereas `FISH` can evaluate specific target sequences on either `interphase` or `metaphase` cells.',
      },
      {
        id: 'gd-trap-3',
        title: 'Penetrance vs. Expressivity',
        body: '`Penetrance` is the proportion (percentage) of individuals with a genotype who show the phenotype; `expressivity` is the degree or severity range among affected individuals.',
      },
    ],
  },
  {
    topicId: 'recombinant-dna',
    subtitle: 'Genetic Engineering, Molecular Toolkit, Cloning Workflow & Recombinant Insulin',
    sourceRefs: [
      'Advance Reading Material (pp. 7–8)',
      'Student Reading Material (Part II, Sections 12–18)',
    ],
    summary: [
      'Genetic engineering is the broad process of deliberately modifying an organism’s genetic material (adding, deleting, or editing genes), whereas `recombinant DNA technology` is a specific molecular technique within it that combines DNA from different sources into a new DNA molecule and introduces it into host cells (`bacteria`, `yeast`, or `mammalian cells`).',
      'The molecular toolkit relies on `restriction enzymes` ("molecular scissors" that recognize specific DNA sequences and cut to leave `sticky ends` with complementary overhangs or flush `blunt ends`), `DNA ligase` (seals breaks in the sugar-phosphate backbone), and `vectors` (`plasmids` or viral vectors) carrying an `origin of replication`, a `selectable marker`, and a `gene insertion site`.',
      'The 5-step recombinant DNA workflow moves sequentially through `(1) Gene identification`, `(2) DNA cutting`, `(3) DNA joining`, `(4) Transformation` into host cells, and `(5) Selection and expression`. As shown in recombinant human insulin production, host expression is not automatically functional—recovered proteins require purification and testing for identity, purity, potency/activity, and safety.',
    ],
    keyTakeaways: [
      '5-step workflow order: `Gene identification → DNA cutting → DNA joining → Transformation → Selection and expression`.',
      'Restriction enzymes cut DNA; `DNA ligase` seals the sugar-phosphate backbone to join insert and vector.',
      'A `plasmid` is one type of vector (circular bacterial DNA separate from the main chromosome), but not every vector is a plasmid.',
      'Medical products include recombinant human `insulin`, `human growth hormone`, `blood-clotting factors`, and `recombinant vaccines`.',
    ],
    examples: [
      {
        id: 'rd-ex-1',
        title: 'Sticky Ends vs. Blunt Ends Restriction Cuts',
        languageLabel: 'RESTRICTION CUTTING',
        code: `Staggered Cut (Sticky Ends):
5′-G | A A T T C-3′   ──▶  Leaves complementary single-stranded overhangs
3′-C T T A A | G-5′

Flush Cut (Blunt Ends):
5′-C C C | G G G-3′   ──▶  Cuts both strands at the exact same position
3′-G G G | C C C-5′`,
        output: `Sticky ends: Base-pair directly with complementary overhangs before DNA ligase seals backbone
Blunt ends:  Leave no single-stranded overhang (require blunt-end ligation without overhang pairing)`,
        caption: 'Student Reading Material, Section 14 (p. 5).',
      },
      {
        id: 'rd-ex-2',
        title: 'Worked Example: Recombinant Human Insulin Pipeline',
        languageLabel: 'WORKFLOW TRACE',
        code: `1. Identify & isolate human insulin gene
2. Cut insulin gene & plasmid vector with compatible restriction enzymes
3. Join insert + vector with DNA ligase → recombinant plasmid
4. Transform bacterial or yeast host cells
5. Select marker-positive clones & express human insulin`,
        output: `Post-expression mandatory steps before medical use:
Recover insulin → Purify protein → Test for identity, activity (potency), purity & safety`,
        caption: 'Student Reading Material, Sections 16–18 (pp. 5–6).',
      },
    ],
    tables: [
      {
        id: 'rd-tbl-1',
        title: 'Genetic Engineering vs. Recombinant DNA Technology',
        headers: ['Feature', 'Genetic Engineering', 'Recombinant DNA Technology'],
        rows: [
          ['Scope', 'Broad process of modifying genetic material', 'Specific molecular technique within the field'],
          ['DNA action', 'May insert, delete, or edit genes', 'Combines DNA from different sources'],
          ['Common tools', 'May include gene editing and gene transfer', 'Vectors, restriction enzymes, and DNA ligase'],
          ['Applications', 'Medicine, agriculture, and research', 'Therapeutic proteins and biotechnology products'],
        ],
      },
      {
        id: 'rd-tbl-2',
        title: 'The Recombinant DNA Molecular Toolkit',
        headers: ['Component', 'Primary Role'],
        rows: [
          ['Restriction enzymes', '"Molecular scissors" cutting specific DNA sequences into sticky or blunt ends'],
          ['DNA ligase', 'Seals sugar-phosphate backbone breaks to join gene of interest with vector'],
          ['Plasmid', 'Small circular bacterial DNA separate from the main chromosome; common vector'],
          ['Vector', 'DNA carrier (plasmid or viral) with origin of replication, marker, and insertion site'],
          ['Host cell', 'Living cell (bacteria, yeast, mammalian) transformed to copy and express DNA'],
        ],
      },
    ],
    examTraps: [
      {
        id: 'rd-trap-1',
        title: 'Not Every Vector Is a Plasmid',
        body: 'While bacterial `plasmids` are classic cloning vectors, `viral vectors` are also vectors. Always remember: every plasmid used for delivery is a vector, but not every vector is a plasmid.',
      },
      {
        id: 'rd-trap-2',
        title: 'Restriction Enzymes Cut; DNA Ligase Joins',
        body: 'Do not invert these two enzymes on workflow questions: `restriction enzymes` cleave both target DNA and vector, and `DNA ligase` covalently joins them together.',
      },
      {
        id: 'rd-trap-3',
        title: 'Expression and Proper Folding Are Not Guaranteed',
        body: 'Successful `transformation` does not guarantee correctly folded or active protein. Every biologic requires recovery, purification, and `identity, purity, potency, and safety` testing.',
      },
    ],
  },
  {
    topicId: 'dna-technology',
    subtitle: 'PCR, Gel Electrophoresis, DNA Sequencing, Restriction Analysis, FISH & MedTech QA',
    sourceRefs: [
      'Advance Reading Material (pp. 8–10)',
      'DNA Technology & Gene Therapy Lecture (Slides 8–18)',
      'Student Reading Material (Section 11)',
    ],
    summary: [
      'Whereas recombinant DNA focuses on constructing DNA products, `DNA technology` provides investigative laboratory tools to isolate, amplify, separate, identify, and analyze patient DNA. `Polymerase Chain Reaction (PCR)` amplifies a targeted DNA sequence exponentially through repeated cycles of `Denaturation` (~95 °C), `Annealing` (~55 °C), and `Extension` (~72 °C using `Taq DNA polymerase`).',
      '`Gel electrophoresis` separates DNA fragments by size: the negatively charged `phosphate backbone` drives DNA toward the positive electrode (`anode`), and smaller fragments move faster and travel farther than larger fragments. `DNA sequencing` determines the exact nucleotide order (`A`, `T`, `C`, `G`) to uncover substitutions and small indels, while `restriction fragment analysis` compares enzyme-cleaved fragment patterns.',
      '`Fluorescence In Situ Hybridization (FISH)` uses fluorescently labeled DNA probes on interphase or metaphase cells like a "molecular highlighter" for deletions, amplifications, and translocations, complementing `karyotyping` and `chromosomal microarray`. Because no single test detects every genetic change, Medical Technologists must match the method to the clinical question and uphold strict specimen ID, controls, biosafety, and contamination prevention.',
    ],
    keyTakeaways: [
      'PCR thermal cycle order: `Denaturation` (~95 °C) → `Annealing` (~55 °C) → `Extension` (~72 °C).',
      'Negative `phosphate backbone` pulls DNA toward the positive electrode; smaller fragments migrate farther.',
      '`FISH` is targeted to its probes—abnormalities outside the probe-targeted region may be missed.',
      'MedTech QA essentials: verify patient/specimen ID, assess specimen suitability, run positive/negative/internal controls, prevent contamination, and document/refer complex findings.',
    ],
    examples: [
      {
        id: 'dt-ex-1',
        title: 'PCR Thermal Cycling & Exponential Amplification',
        languageLabel: 'PCR CYCLE',
        code: `Starting template: 1 copy of target DNA region
1. Denaturation (~95 °C): Heat separates dsDNA into single strands
2. Annealing    (~55 °C): Primers bind complementary target ends
3. Extension    (~72 °C): Taq DNA polymerase synthesizes new strands`,
        output: `Cycle 1 → 2 copies | Cycle 2 → 4 copies | Cycle 3 → 8 copies
Repeated cycles produce millions of copies of the selected target sequence`,
        caption: 'DNA Technology & Gene Therapy, Slide 10; Advance Reading Material, p. 8.',
      },
      {
        id: 'dt-ex-2',
        title: 'Agarose Gel Electrophoresis Migration Readout',
        languageLabel: 'GEL SEPARATION',
        code: `Wells loaded near negative cathode (−): [200 bp, 600 bp, 1500 bp]
Electrical field applied: DNA (negative phosphate backbone) → positive anode (+)`,
        output: `Band order from well (top) toward anode (bottom):
  [Top / slowest]   1500 bp  (largest fragment, highest resistance)
  [Middle]           600 bp
  [Bottom / farthest] 200 bp (smallest fragment moves fastest & farthest)
Always compare band positions against a DNA size standard and controls.`,
        caption: 'DNA Technology & Gene Therapy, Slide 12; Advance Reading Material, p. 9.',
      },
    ],
    tables: [
      {
        id: 'dt-tbl-1',
        title: 'Choosing the Appropriate DNA / Cytogenetic Method',
        headers: ['Method', 'What It Does', 'Typical Question & Key Limitation'],
        rows: [
          ['PCR', 'Amplifies a selected DNA region', 'Known/targeted sequence; no whole-chromosome overview'],
          ['Gel electrophoresis', 'Separates DNA fragments by size', 'Fragment-size comparison against DNA ladder & controls'],
          ['DNA sequencing', 'Reads exact A, T, C, G base order', 'Sequence-level variants; limited to analyzed region'],
          ['Restriction analysis', 'Compares enzyme-cut fragment patterns', 'Selected sequence differences altering cut sites'],
          ['FISH', 'Detects probe-targeted DNA regions', 'Deletions/translocations; misses off-probe abnormalities'],
          ['Karyotyping', 'Examines whole metaphase chromosome set', 'Aneuploidies & large structural changes; misses tiny variants'],
          ['Chromosomal microarray', 'Surveys genome for copy-number gains/losses', 'Focuses on copy-number changes (deletions/duplications)'],
        ],
      },
      {
        id: 'dt-tbl-2',
        title: 'Applications of DNA Technology in Medical Technology',
        headers: ['Application', 'Clinical / Laboratory Importance'],
        rows: [
          ['Genetic testing', 'Identifies selected inherited genetic changes'],
          ['Infectious disease diagnosis', 'Detects pathogen genetic material'],
          ['Cancer diagnostics', 'Investigates somatic/germline mutations and chromosome changes'],
          ['Forensic testing', 'Helps establish biological identity from limited specimens'],
          ['Prenatal testing', 'Helps investigate selected fetal genetic conditions'],
          ['Research', 'Studies genes, mutations, and inherited traits'],
        ],
      },
    ],
    examTraps: [
      {
        id: 'dt-trap-1',
        title: 'Smaller DNA Fragments Travel Farther',
        body: 'On electrophoresis questions, never reverse fragment speed: smaller DNA fragments face less gel resistance and migrate **faster and farther** toward the positive `anode` than larger fragments.',
      },
      {
        id: 'dt-trap-2',
        title: 'FISH Only Sees What Its Probes Target',
        body: 'Even though `FISH` works on both `interphase` and `metaphase` cells, it acts like a targeted molecular highlighter—any deletion or rearrangement outside the fluorescent probe region can be missed.',
      },
      {
        id: 'dt-trap-3',
        title: 'No Single Assay Detects Every Genetic Change',
        body: '`PCR`, `karyotyping`, `FISH`, `DNA sequencing`, and `microarray` are complementary. A normal karyotype does not exclude a single-nucleotide variant, and sequencing one gene does not exclude aneuploidy.',
      },
    ],
  },
  {
    topicId: 'gene-therapy',
    subtitle: 'Addition/Editing/Silencing, Viral vs. Non-Viral Delivery, Somatic vs. Germline & Bioethics',
    sourceRefs: [
      'Advance Reading Material (pp. 10–11)',
      'DNA Technology & Gene Therapy Lecture (Slides 19–35)',
    ],
    summary: [
      '`Gene therapy` aims to treat or prevent disease by modifying genetic material inside a patient’s cells through three non-interchangeable strategies: `gene addition` (supplying a functional gene copy for a defective/missing gene), `gene editing` (modifying a specific DNA sequence via technologies such as `CRISPR-Cas`), and `gene silencing` (reducing or blocking expression of a harmful/abnormal gene).',
      'Therapeutic DNA or RNA is delivered using `viral vectors` (`adeno-associated virus [AAV]`, `lentiviral`, or `adenoviral` vectors, which leverage natural viral cell entry) or `non-viral delivery` (`lipid nanoparticles [LNPs]`, chemical delivery systems, and physical methods such as `electroporation`). `Somatic gene therapy` targets body cells of one treated individual (non-heritable, used in approved treatments), whereas `germline gene therapy` targets reproductive cells or early embryos (potentially heritable and **not** an established human clinical treatment).',
      'Approved or investigated targets include `spinal muscular atrophy (SMA)`, certain `inherited retinal disorders`, `hemophilia`, `sickle cell disease`, and `beta-thalassemia`. Key challenges include high cost and unequal access, immune reactions, delivery difficulty, unintended genetic edits, and long-term safety monitoring—reinforced ethically by Moore’s (2022) `spider-goat` case showing that scientific capability requires oversight, animal welfare, and equitable access.',
    ],
    keyTakeaways: [
      'Three strategies are not interchangeable: `gene addition` (supply working instruction), `gene editing` (change existing instruction via `CRISPR-Cas`), `gene silencing` (reduce unwanted instruction).',
      'Viral carriers: `AAV`, `lentiviral`, `adenoviral`; Non-viral carriers: `lipid nanoparticles`, `chemical systems`, `electroporation`.',
      'Identifying a pathogenic variant does **not** automatically mean gene therapy is available or appropriate.',
      'In Moore’s (2022) spider-goat example, mammary cells secrete spider-silk protein into milk (the goat does not spin webs), and production success does not automatically prove safety or ethical acceptability.',
    ],
    examples: [
      {
        id: 'gt-ex-1',
        title: '5-Step Clinical Gene Therapy Pathway',
        languageLabel: 'THERAPY WORKFLOW',
        code: `1. Identify disease-related genetic change
2. Develop therapeutic DNA/RNA or CRISPR-Cas editor
3. Deliver to target cells (Viral: AAV/Lentiviral | Non-viral: LNP/Electroporation)
4. Genetic material acts in cell (addition, editing, or silencing)
5. Evaluate function, durability, immune response & long-term safety`,
        output: `Outcome: Target cells produce functional protein or silence harmful gene
Guardrail: Variant detection ≠ automatic eligibility for gene therapy`,
        caption: 'DNA Technology & Gene Therapy, Slides 21–26.',
      },
      {
        id: 'gt-ex-2',
        title: 'Spider-Goat Transgenic Bioethics Case (Moore, 2022)',
        languageLabel: 'BIOETHICS TRACE',
        code: `1. Identify spider-silk gene → 2. Pair with mammary regulatory DNA
3. Introduce construct into developing goat → 4. Secrete silk protein in milk
5. Recover & purify biomaterial (Note: goat does NOT spin a spider web)`,
        output: `Required ethical & safety evaluations beyond protein yield:
• Genetic stability & unintended biological effects
• Animal health, humane handling, & environmental containment
• Informed consent, affordability, & fair access across communities`,
        caption: 'DNA Technology & Gene Therapy, Slides 28–33.',
      },
    ],
    tables: [
      {
        id: 'gt-tbl-1',
        title: 'Three Broad Gene-Therapy Strategies & Delivery Systems',
        headers: ['Category', 'Mechanism / Examples', 'Core Principle'],
        rows: [
          ['Gene addition', 'Introduces functional gene copy', 'Supply a working instruction'],
          ['Gene editing', 'Modifies DNA sequence (e.g., CRISPR-Cas)', 'Change the existing instruction'],
          ['Gene silencing', 'Reduces/blocks harmful gene expression', 'Reduce an unwanted instruction'],
          ['Viral vectors', 'AAV, lentiviral, adenoviral vectors', 'Modified viruses naturally enter cells'],
          ['Non-viral delivery', 'Lipid nanoparticles, chemical, electroporation', 'Avoids viral carriers; distinct safety profile'],
        ],
      },
      {
        id: 'gt-tbl-2',
        title: 'Somatic vs. Germline Gene Therapy',
        headers: ['Feature', 'Somatic Gene Therapy', 'Germline Gene Therapy'],
        rows: [
          ['Target cells', 'Body cells', 'Reproductive cells or early embryos'],
          ['Who is affected?', 'Treated individual', 'Potentially future generations'],
          ['Inheritance', 'Not normally passed to offspring', 'Potentially heritable'],
          ['Clinical status', 'Used in approved treatments for selected conditions', 'Not an established clinical treatment in humans'],
        ],
      },
    ],
    examTraps: [
      {
        id: 'gt-trap-1',
        title: 'Variant Identification ≠ Gene Therapy Eligibility',
        body: 'The lecture explicitly warns: identifying a pathogenic variant does **not** automatically mean gene therapy is available or clinically appropriate. Mechanism, target tissue delivery, safety, and ethics must align.',
      },
      {
        id: 'gt-trap-2',
        title: 'Germline Therapy Is Not an Established Human Treatment',
        body: 'Approved clinical gene therapies (such as treatments for `SMA` or inherited retinal disorders) are `somatic`, affecting only the treated individual—`germline` therapy is not an established clinical treatment in humans.',
      },
      {
        id: 'gt-trap-3',
        title: 'The Spider-Goat Oral Check Trap',
        body: 'Transgenic spider goats do **not** spin spider webs—mammary cells secrete `spider-silk protein` into milk. Moreover, successful protein production does not by itself prove safety or ethical acceptability.',
      },
    ],
  },
];

export const LECTURES_BY_TOPIC_ID: Record<TopicId, TopicLecture> = LECTURES.reduce(
  (acc, lecture) => {
    acc[lecture.topicId] = lecture;
    return acc;
  },
  {} as Record<TopicId, TopicLecture>,
);
