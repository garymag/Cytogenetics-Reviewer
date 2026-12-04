import { TopicLecture } from '../../types/quiz';

export const TRANSLATION_LECTURE: TopicLecture = {
  topicId: 'translation',
  subtitle:
    'The genetic code (64 codons), wobble pairing, aminoacyl-tRNA charging, A/P/E ribosome mechanics, Kozak initiation, elongation, release-factor termination, post-translational folding, variant classes (HBB Glu6Val), and integrated clinical cases.',
  sourceRefs: [
    'Advance Reading Material (Sec. III, pp. 3–5; Sec. XI–XII, p. 13)',
    'Transcription & Translation Lecture (Slides 16–36)',
    'Pyeritz, Korf & Grody (2019); Alberts et al.; Lodish et al.'
  ],
  learningOutcomes: [
    'Identify every core player in translation (`mRNA`, `tRNA`, `aminoacyl-tRNA synthetase`, `ribosome` `A/P/E` sites, `rRNA` ribozyme) and trace diagram labels including peptide bonds and anticodons.',
    'Explain the 64-codon table (61 sense + 3 stop codons), why the code is degenerate yet unambiguous, and how 3rd-position wobble operates in antiparallel codon–anticodon pairing.',
    'Trace Initiation (`5′ cap` scanning to `AUG` in `Kozak context`), Elongation (`A → P → E` cycling), and Termination (`UAA/UAG/UGA` + release factors + subunit recycling).',
    'Classify primary, secondary (`alpha-helix`, `beta-sheet`), tertiary, and quaternary protein structures along with chaperone-assisted folding and post-translational modifications (`PTMs`).',
    'Predict the molecular consequences of `synonymous`, `missense` (`HBB Glu6Val` sickle cell), `nonsense`, and `frameshift` (non-multiple-of-3) coding variants.'
  ],
  sections: [
    {
      id: 'tl-machinery',
      title: '1. Core Translation Machinery & Ribosome Architecture',
      badge: 'Molecular Players',
      paragraphs: [
        'Translation converts the nucleotide sequence of mature `mRNA` into a linear chain of amino acids joined by covalent `peptide bonds`. Cytosolic proteins are translated on free cytoplasmic `ribosomes`, whereas secreted, lysosomal, or membrane proteins are translated on ribosomes docked to the `rough endoplasmic reticulum (rough ER)`.',
        'Accuracy during protein synthesis depends on two sequential checkpoints: first, `aminoacyl-tRNA synthetases` covalently attach the single correct amino acid onto each `tRNA` using ATP; second, the small ribosomal subunit verifies Watson–Crick geometry between the `mRNA codon` and `tRNA anticodon` inside the decoding center.'
      ],
      rules: [
        {
          term: 'mRNA (Template Blueprint)',
          detail:
            'Presents consecutive non-overlapping `5′→3′` triplets (`codons`) starting at `AUG` and ending at a stop codon.'
        },
        {
          term: 'tRNA (Molecular Adaptor) & Anticodon',
          detail:
            'Folds into an L-shaped cloverleaf carrying a specific amino acid at its `3′-CCA` acceptor stem and an exposed three-base `anticodon` loop that base-pairs antiparallel (`3′→5′`) against the `5′→3′` `mRNA codon`.'
        },
        {
          term: 'Aminoacyl-tRNA Synthetase',
          detail:
            'Family of proofreading enzymes (one per amino acid) responsible for "charging" each uncharged `tRNA` with its matching amino acid.'
        },
        {
          term: 'Ribosome (Small + Large Subunits & rRNA Ribozyme)',
          detail:
            'Ribonucleoprotein machine (`rRNA` + ribosomal proteins). The small subunit binds `mRNA` and decodes codon–anticodon fit; the large subunit `rRNA` acts as a catalytic `ribozyme` (`peptidyl transferase`) forming peptide bonds.'
        },
        {
          term: 'Ribosome Sites — A, P, and E',
          detail:
            '`A (Aminoacyl)` site accepts the incoming charged `tRNA`; `P (Peptidyl)` site holds the `tRNA` attached to the growing `polypeptide`; `E (Exit)` site releases uncharged `tRNA` back into the cytoplasm as the ribosome advances strictly `one codon at a time`.'
        }
      ],
      tables: [
        {
          id: 'tl-vs-tx-table',
          title: 'Transcription vs. Translation Side-by-Side (Advance Reading Sec. III)',
          headers: ['Comparison Dimension', 'Transcription', 'Translation'],
          rows: [
            ['Main Process', 'Copies DNA gene into complementary RNA', 'Decodes mature `mRNA` into an amino acid polypeptide'],
            ['Location (Eukaryotes)', 'Nucleus', 'Cytoplasm (free ribosomes) or Rough ER'],
            ['Primary Machinery', '`RNA polymerase` + general transcription factors', '`Ribosomes` (`rRNA` + proteins), `tRNAs`, initiation/elongation/release factors'],
            ['Molecular Product', 'Single-stranded RNA (`pre-mRNA` → `mRNA`)', 'Polypeptide chain folding into functional protein'],
            ['Biological Purpose', 'Produce protected, portable working copies & regulate transcript abundance', 'Build functional structural, enzymatic, transport, signaling, and regulatory proteins']
          ]
        }
      ]
    },
    {
      id: 'tl-genetic-code',
      title: '2. The Genetic Code, Antiparallel Wobble & Codon Table',
      badge: 'Code Rules',
      paragraphs: [
        'With 4 RNA bases read in groups of 3 (`4^3`), there are exactly `64 codons`: `61` specify amino acids (including `AUG` for Methionine / translation start) and `3` are stop codons (`UAA`, `UAG`, `UGA`). Notice how even though multiple codons encode the same amino acid, the code remains unambiguous because each individual codon specifies at most one amino acid.',
        'Codon–anticodon pairing obeys antiparallel polarity: a `5′-AUG-3′` mRNA codon pairs with a `3′-UAC-5′` tRNA anticodon. Flexibility at the third nucleotide of the codon (`wobble position`) allows a single `tRNA` isoacceptor to recognize more than one synonymous codon differing only at the `3′` codon position.'
      ],
      tables: [
        {
          id: 'tl-codons-table',
          title: 'Key Codons Emphasized in Reading Material & Lecture',
          headers: ['mRNA Codon (5′→3′)', 'Assigned Amino Acid / Signal', 'Functional Role'],
          rows: [
            ['AUG', 'Methionine (Met) — Start Codon', 'Initiates translation, establishes the reading frame, and inserts Met at the N-terminus'],
            ['UUU', 'Phenylalanine (Phe)', 'Canonical example of a non-degenerate/two-codon hydrophobic aromatic amino acid'],
            ['GGU', 'Glycine (Gly)', 'Small nonpolar amino acid illustrated in Advance Reading codon chart'],
            ['CCU', 'Proline (Pro)', 'Appears in Slide 15 Guided Practice (`AUG-CCU-GAA-UGA`)'],
            ['GAA', 'Glutamic acid (Glu)', 'Wild-type `HBB` codon 6 mutated to `GUG` (Val) in sickle cell disease (`Glu6Val`)'],
            ['UAA, UAG, UGA', 'Stop / Termination Codons', 'Carry NO amino acid; recognized by protein `release factors` inside the `A` site']
          ]
        }
      ],
      callouts: [
        {
          id: 'tl-rule-degenerate',
          kind: 'rule',
          title: 'Key Rule of Thumb: Degenerate ≠ Ambiguous',
          body: '`Degenerate` (redundant) means multiple codons can specify the same amino acid (for example, `CCU`, `CCC`, `CCA`, `CCG` all code Proline). `Unambiguous` means one codon NEVER encodes two different amino acids (`CCU` only ever means Proline, never Alanine).'
        },
        {
          id: 'tl-trap-wobble',
          kind: 'trap',
          title: 'Exam Trap: Codon–Anticodon Directionality',
          body: 'An `mRNA` codon `5′-AUG-3′` pairs antiparallel with `3′-UAC-5′` (`5′-CAU-3′` when written `5′→3′`). Always double-check `5′` and `3′` ends on exam questions asking for a tRNA anticodon!'
        }
      ]
    },
    {
      id: 'tl-three-stages',
      title: '3. Initiation, Elongation, Termination & Protein Folding',
      badge: 'Three-Stage Mechanism',
      paragraphs: [
        'Like transcription, translation unfolds across three regulated stages—Initiation, Elongation, and Termination—followed by polypeptide folding and post-translational maturation. Every cycle advances the ribosome smoothly from `5′` toward `3′` along the `mRNA`, synthesizing the polypeptide from its `N-terminus` (amino end) to its `C-terminus` (carboxyl end).',
        'Crucially, selecting the correct `AUG` start codon locks the **reading frame**: shifting translation start by even a single base scrambles every downstream triplet.'
      ],
      rules: [
        {
          term: 'Stage 1 — Initiation (5′ Cap Scanning & Kozak Context)',
          detail:
            'In eukaryotes, the small ribosomal subunit + initiator `Met-tRNA` + initiation factors bind the `5′ m7G cap` and scan downstream along the `5′-UTR` until encountering the first `AUG` embedded in a favorable `Kozak sequence context`. The large subunit then joins so the initiator `Met-tRNA` sits directly inside the `P` site, leaving the `A` site vacant for codon 2.'
        },
        {
          term: 'Stage 2 — Elongation (Decoding, Peptide Transfer, Translocation)',
          detail:
            'An incoming `aminoacyl-tRNA` enters the `A` site, undergoes accuracy checking against the codon, and receives the growing peptide chain from the `P`-site `tRNA` via `rRNA`-catalyzed peptide bond formation. The ribosome translocates strictly `one codon (3 nt)` toward `3′`, shifting `A→P` and moving spent `tRNA` from `P→E` for ejection.'
        },
        {
          term: 'Stage 3 — Termination & Recycling',
          detail:
            'When `UAA`, `UAG`, or `UGA` enters the `A` site, NO standard aminoacyl-tRNA binds. Instead, a protein `release factor` enters the `A` site, hydrolyzes the bond between the polypeptide and `P`-site `tRNA`, releases the finished chain, and triggers disassembly/recycling of the `mRNA` and ribosomal subunits.'
        },
        {
          term: 'Four Levels of Protein Structure & PTMs',
          detail:
            '`Primary (1°)` linear amino acid sequence drives `Secondary (2°)` local `alpha-helices` and `beta-sheets`, `Tertiary (3°)` 3D domain folding assisted by `chaperones`, and `Quaternary (4°)` multi-subunit assembly (e.g., `alpha2-beta2` hemoglobin). Post-translational modifications (`PTMs`—cleavage, phosphorylation, glycosylation, disulfide bonds) finalize activity.'
        }
      ],
      examples: [
        {
          id: 'tl-trace-elongation',
          title: 'Ribosome Decoding & Antiparallel Anticodon Trace',
          languageLabel: 'Translation Trace',
          caption:
            'Tracing the first three translated residues from Slide 15 mRNA through A/P/E occupancy.',
          code: `mRNA (5′→3′):     5′ — [AUG] [CCU] [GAA] [UGA] — 3′
Anticodon (3′→5′):     3′-UAC  3′-GGA  3′-CUU  (Release Factor)
Ribosome Output:       N-Met — Pro  — Glu  — COOH (Released)`,
          output: `Initiation: Met-tRNA (3′-UAC-5′) enters P site directly at 5′-AUG-3′ (Kozak start).
Cycle 1: Pro-tRNA (3′-GGA-5′) enters A site -> peptide bond Met-Pro -> translocate 3 nt.
Cycle 2: Glu-tRNA (3′-CUU-5′) enters A site -> peptide bond Met-Pro-Glu -> translocate 3 nt.
Termination: Stop codon UGA enters A site -> release factor hydrolyzes peptidyl-tRNA -> subunits recycle.`,
          annotations: [
            'Only the initiator `Met-tRNA` bypasses the `A` site to bind directly inside the `P` site during Initiation.',
            'Each elongation cycle shifts the ribosome by exactly 3 nucleotides (`1 codon`), preserving the triplet reading frame until a stop codon enters the `A` site.'
          ]
        }
      ]
    },
    {
      id: 'tl-variants-pathology',
      title: '4. Coding Variants, Sickle Cell (HBB Glu6Val) & Knowledge Check',
      badge: 'Variant Classification',
      paragraphs: [
        'Small sequence changes inside a coding exon produce vastly different clinical phenotypes depending on whether they alter an amino acid chemistry, truncate translation prematurely, or break the triplet reading frame. Even `synonymous` variants—once labeled completely benign—can occasionally alter splice motifs or mRNA stability.',
        'At the bedside, `Sickle Cell Disease` illustrates how a single nucleotide substitution (`GAG → GUG` in `HBB`, swapping hydrophilic `Glutamic acid` for hydrophobic `Valine` at position 6, written `Glu6Val`) changes hemoglobin quaternary behavior under low oxygen.'
      ],
      tables: [
        {
          id: 'tl-variant-types-table',
          title: 'Coding & Regulatory Variant Classes (Lecture Slides 27–30)',
          headers: ['Variant Class', 'Molecular Change', 'Typical Polypeptide & Clinical Consequence'],
          rows: [
            [
              'Synonymous (Silent)',
              'Changes codon (often 3rd wobble base) to another codon encoding the SAME amino acid',
              'Amino acid sequence unchanged; usually benign unless overlapping a splice enhancer/donor site'
            ],
            [
              'Missense (`HBB Glu6Val`)',
              'Substitutes one base, changing a codon to encode a DIFFERENT amino acid',
              'Variable impact—in sickle cell disease, polar `Glu` becomes hydrophobic `Val`, causing deoxygenated `HbS` fibers to polymerize, deform RBCs into rigid sickles, and trigger `hemolysis` + `vaso-occlusion`'
            ],
            [
              'Nonsense',
              'Converts an amino acid codon into `UAA`, `UAG`, or `UGA` (`premature termination codon`)',
              'Truncated nonfunctional polypeptide and/or transcript destruction by nonsense-mediated decay'
            ],
            [
              'Frameshift (Non-multiple of 3)',
              'Insertion or deletion of `1, 2, 4, 5...` bases inside the coding region',
              'Scrambles every downstream codon and typically triggers an early premature stop codon'
            ],
            [
              'In-Frame Indel (Multiple of 3)',
              'Insertion or deletion of `3, 6, 9...` bases (`1+` intact codons)',
              'Adds or removes specific amino acids while keeping the downstream reading frame intact (e.g., `CFTR ΔF508` deletes one Phenylalanine)'
            ]
          ]
        }
      ],
      examples: [
        {
          id: 'tl-knowledge-check',
          title: 'Sickle Cell Variant Trace & Translation Knowledge Check',
          languageLabel: 'Variant Trace',
          caption:
            'Side-by-side comparison of normal HbA vs. mutant HbS codon 6 (`Glu6Val`) plus Lecture Knowledge Check review.',
          code: `Normal HBB mRNA (Codon 6):  5′ — ... G A A / G A G ... — 3′  →  Glutamic Acid (Hydrophilic, charged)
Mutant HbS mRNA (Codon 6):  5′ — ... G U A / G U G ... — 3′  →  Valine (Hydrophobic patch)

Q: Why does deleting 3 nucleotides cause a less severe shift than deleting 2 nucleotides?
Q: Which RNA carries the anticodon, and which catalytic RNA forms the peptide bond?`,
          output: `HbS Result: Hydrophobic Val6 exposed on deoxygenated HbS binds neighboring beta-globin pockets -> rigid polymer rods -> RBC sickling -> chronic hemolytic anemia & microvascular vaso-occlusion.
3-nt vs 2-nt Indel: Deleting 3 nucleotides removes 1 amino acid (in-frame) without scrambling downstream codons; deleting 2 nucleotides shifts the entire downstream reading frame (frameshift).
Ribosome & Adaptor: tRNA carries the anticodon; large-subunit rRNA (ribozyme) catalyzes peptide bond formation.`,
          annotations: [
            'In `HBB` codon 6 (`GAG → GUG`), a single A-to-T DNA coding substitution reverses surface polarity from negatively charged `Glu` to hydrophobic `Val`.',
            'Never confuse a `missense` mutation (1 amino acid swapped) with a `nonsense` mutation (early stop) or `frameshift` (reading frame broken).'
          ]
        }
      ],
      callouts: [
        {
          id: 'tl-trap-3nt',
          kind: 'trap',
          title: 'Exam Trap: Not Every Indel Is a Frameshift',
          body: 'Insertions or deletions cause a `frameshift` ONLY when the number of added/deleted bases is NOT a multiple of 3. A deletion of 3 or 6 nucleotides removes 1 or 2 amino acids cleanly without altering downstream reading frames.'
        }
      ]
    }
  ]
};
