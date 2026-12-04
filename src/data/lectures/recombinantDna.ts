import { TopicLecture } from '../../types/quiz';

export const RECOMBINANT_DNA_LECTURE: TopicLecture = {
  topicId: 'recombinant-dna',
  subtitle:
    'Genetic engineering vs. recombinant DNA, restriction endonucleases (sticky vs. blunt ends), DNA ligase, plasmids vs. vectors, transformation & selection, the 5/6-step workflow, recombinant human insulin, biomanufacturing QC, and biosafety limits.',
  sourceRefs: [
    'Advance Reading Material (Sec. V, pp. 7–8; Sec. VIII & XI, pp. 12–13)',
    'Student Reading Material: Genetic Disorders & Recombinant DNA (Part II, Sec. 12–18, pp. 4–6)',
    'Pyeritz, Korf & Grody (2019)'
  ],
  learningOutcomes: [
    'Contrast `genetic engineering` (the broader discipline) with `recombinant DNA` (the physical hybrid molecule joining DNA from different sources).',
    'Describe all five molecular toolkit components: `restriction enzymes` (sticky vs. blunt ends), `DNA ligase`, `plasmids` (`ori`, selectable marker, insertion site), `vectors`, and `host cells`.',
    'Trace every stage from gene identification and compatible restriction digestion through ligation, `transformation`, host cloning (`host cell multiplication`), selection, and protein expression.',
    'Walk through the production of `recombinant human insulin`, `hGH`, blood-clotting factors, and recombinant vaccines—including recovery, purification, and mandatory QC (`identity`, `purity`, `potency`, `safety`).',
    'Explain technical limitations (`insertion/expression/folding failures`), laboratory containment requirements, and ethical considerations.'
  ],
  sections: [
    {
      id: 'rd-ge-vs-rdna',
      title: '1. Genetic Engineering vs. Recombinant DNA',
      badge: 'Conceptual Scope',
      paragraphs: [
        'Although frequently paired in textbooks, **genetic engineering** and **recombinant DNA (`rDNA`)** refer to distinct concepts. Genetic engineering is the broad applied discipline encompassing intentional laboratory modification of an organism’s genetic makeup (`gene editing`, `transgenics`, `cloning`, and `gene therapy`).',
        'Recombinant DNA specifically refers to a hybrid DNA molecule constructed artificially by joining DNA fragments from two or more distinct sources (for example, splicing a human hormone sequence into a bacterial plasmid backbone).'
      ],
      tables: [
        {
          id: 'rd-ge-vs-rdna-table',
          title: 'Genetic Engineering vs. Recombinant DNA (Advance Reading & Student Reading Sec. 12)',
          headers: ['Feature', 'Genetic Engineering', 'Recombinant DNA (rDNA)'],
          rows: [
            [
              'Core Definition',
              'Broad set of techniques used to intentionally alter, add, edit, or regulate genetic material in cells or organisms',
              'Specific laboratory-constructed DNA molecule formed by joining DNA sequences from different biological sources'
            ],
            [
              'Scope & Hierarchy',
              'Umbrella discipline spanning cloning, `CRISPR` genome editing, transgenic organisms, and `rDNA` applications',
              'A core molecular method and physical DNA construct used inside many genetic engineering workflows'
            ],
            [
              'Primary Question Asked',
              '"How do we modify biological traits or manufacture desired biomolecules in living systems?"',
              '"How do we join donor gene DNA into a compatible vector backbone for replication and expression?"'
            ],
            [
              'Canonical Example',
              'Engineering bacteria to produce `human insulin`, or editing hematopoietic stem cells for `sickle cell disease`',
              'Human `INS` coding DNA ligated into an `E. coli` expression plasmid (`pBR322`-style vector)'
            ]
          ]
        }
      ]
    },
    {
      id: 'rd-toolkit',
      title: '2. The Molecular Toolkit (Enzymes, Plasmids, Vectors & Hosts)',
      badge: 'Essential Tools',
      paragraphs: [
        'Assembling functional recombinant DNA relies on precision molecular tools rather than brute-force chemical synthesis. Type II `restriction endonucleases` recognize short palindromic DNA sequences and cleave sugar-phosphate backbones reproducibly, while `DNA ligase` seals remaining breaks covalently.',
        'Carefully distinguish `plasmids` from `vectors`: a **plasmid** is a small circular extrachromosomal bacterial DNA molecule used as one common type of vector, whereas **vector** is the general carrier term (`plasmids`, bacteriophages, viral vectors, cosmids, or artificial chromosomes). Therefore, every cloning plasmid is a vector, **but not all vectors are plasmids**.'
      ],
      rules: [
        {
          term: 'Restriction Enzymes — Sticky vs. Blunt Ends',
          detail:
            'Recognize specific target sequences ("molecular scissors"). Staggered cuts leave single-stranded overhangs called `sticky ends` (`cohesive ends`, e.g., `EcoRI`: `5′-G↓AATTC-3′`) whose complementary hydrogen bonds promote directional annealing; straight cuts across both strands leave flush `blunt ends` with no overhangs.'
        },
        {
          term: 'DNA Ligase ("Molecular Glue")',
          detail:
            'Catalyzes ATP-dependent formation of covalent `phosphodiester bonds` between adjacent `3′-OH` and `5′-PO4` ends once insert DNA and cut vector align—sealing nicks permanently into one intact `rDNA` molecule.'
        },
        {
          term: 'Three Mandatory Plasmid Elements',
          detail:
            '(1) `Origin of replication (ori)` so host polymerases copy the plasmid each division; (2) `Selectable marker` (such as an antibiotic resistance gene) to identify successful transformants; and (3) `Insertion / multiple cloning site` containing unique restriction sites to accept foreign DNA without breaking essential plasmid genes.'
        },
        {
          term: 'Vector vs. Plasmid Rule',
          detail:
            'A `vector` is any DNA vehicle delivering foreign sequence into a host (`plasmid`, phage, `AAV`, `lentivirus`). Plasmids are the workhorse bacterial vectors, whereas viral vectors dominate human `gene therapy`.'
        },
        {
          term: 'Host Cells',
          detail:
            'Living cells (`E. coli`, yeast such as `Saccharomyces cerevisiae`, or mammalian cell lines) that uptake the recombinant construct, replicate it during growth, and transcribe/translate the encoded product.'
        }
      ],
      callouts: [
        {
          id: 'rd-trap-plasmid-vector',
          kind: 'trap',
          title: 'Exam Trap: Plasmid vs. Vector & Sticky-End Ligase Role',
          body: 'Two classic traps: (1) Saying all vectors are plasmids is false (`AAV` and lentiviruses are viral vectors, not plasmids). (2) `Restriction enzymes` cut DNA into complementary `sticky ends`, NOT `DNA ligase`—hydrogen bonds pair the overhangs temporarily, and `DNA ligase` then forms the permanent covalent `phosphodiester` bonds.'
        }
      ]
    },
    {
      id: 'rd-workflow',
      title: '3. Step-by-Step Recombinant DNA Cloning & Selection Workflow',
      badge: 'Pipeline Steps',
      paragraphs: [
        'Producing a recombinant protein follows a sequential laboratory pipeline across five core phases (six when explicitly separating host cloning multiplication before selection, as shown in the Advance Reading schematic): `1. Gene identification → 2. DNA cutting → 3. DNA joining → 4. Transformation → 5. Host cell multiplication (cloning) → 6. Selection & expression`.',
        'To ensure the donor gene inserts in the correct orientation and preserves the `reading frame`, both the donor fragment and the plasmid vector are cut with **compatible restriction enzymes** (or two distinct sticky-end enzymes for directional cloning). When purifying eukaryotic genes for bacterial hosts lacking spliceosomes, scientists insert intron-free `cDNA` (`complementary DNA` reverse-transcribed from mature `mRNA`).'
      ],
      examples: [
        {
          id: 'rd-sticky-ligation-trace',
          title: 'Compatible Sticky-End Digestion & Ligation Trace (EcoRI Model)',
          languageLabel: 'Cloning Trace',
          caption:
            'Step-by-step demonstration of staggered restriction cutting, hydrogen-bond annealing, and covalent DNA ligase sealing.',
          code: `1. Cut Plasmid & Donor cDNA with EcoRI (5′-G|AATTC-3′ / 3′-CTTAA|G-5′):
   Vector Left End:   5′-G        +   Donor Insert:  5′-AATT C...G-3′
                      3′-CTTAA-5′                     3′-G...CTTAA-5′

2. Complementary Overhangs Anneal via Hydrogen Bonds (Transient):
   5′-G | AATT C ... G | AATTC-3′
   3′-CTTAA | G ... C TTAA | G-5′

3. Add DNA Ligase (+ ATP) → Seals Phosphodiester Nicks → Transform → Select on Antibiotic Plate.`,
          output: `Result: Intact recombinant plasmid carrying insert in continuous phosphodiester backbone.
Next Pipeline Steps:
• Transformation: Heat-shock/electroporation introduces recombinant plasmid into competent E. coli.
• Multiplication (Cloning): Transformed host bacteria divide rapidly, amplifying identical plasmid copies.
• Selection & Expression: Antibiotic plate kills untransformed bacteria (no selectable marker); surviving colonies transcribe & translate target product.`,
          annotations: [
            'Line 1 cuts both donor and vector with the SAME enzyme (`EcoRI`) so single-stranded `5′-AATT` overhangs match perfectly.',
            'Line 2 relies on reversible `A=T` hydrogen bonding—without `DNA ligase`, thermal motion would pull the ends apart.',
            'Line 3 emphasizes why bacteria need intron-free `cDNA` for human genes: prokaryotes lack nuclear `spliceosomes` to excise human introns.'
          ]
        }
      ]
    },
    {
      id: 'rd-insulin-applications',
      title: '4. Worked Clinical Example: Recombinant Human Insulin & Medical Products',
      badge: 'Clinical Biologics',
      paragraphs: [
        'Before recombinant DNA technology, patients with insulin-dependent diabetes relied on insulin extracted from pig or cow pancreases—a costly process limited by animal supply that sometimes triggered allergic immune reactions because animal sequences differed slightly from human insulin.',
        'By inserting the exact **human insulin** coding sequence into engineered `E. coli` or yeast expression plasmids, biotechnology labs shifted to harvesting authentic, scalable human protein from controlled fermentation tanks. Downstream manufacturing then follows mandatory bioprocess steps: **cell disruption/recovery → multi-step purification → analytical testing for identity, biological activity (`potency`), and clinical safety**.'
      ],
      rules: [
        {
          term: 'Recombinant Human Insulin (Worked Benchmark)',
          detail:
            'Identical amino acid sequence to endogenous human insulin; produced via engineered `E. coli` (separate A and B chains or proinsulin precursor) or yeast, then folded, disulfide-bonded, purified, and QC-verified.'
        },
        {
          term: 'Recombinant Human Growth Hormone (hGH)',
          detail:
            'Replaced cadaveric pituitary extracts (which carried infectious prion risk like Creutzfeldt–Jakob disease) with pure, consistent `rDNA`-derived hormone.'
        },
        {
          term: 'Blood-Clotting Factors & Therapeutic Proteins',
          detail:
            'Recombinant `Factor VIII` (`hemophilia A`) and `Factor IX`, monoclonal antibodies, and erythropoietin—eliminating blood-borne pathogen transmission (`HIV`, hepatitis) seen in older pooled plasma concentrates.'
        },
        {
          term: 'Recombinant Subunit Vaccines',
          detail:
            'Express harmless viral surface antigens (such as `Hepatitis B surface antigen` in yeast) without any live infectious pathogen capable of replicating or causing disease.'
        }
      ]
    },
    {
      id: 'rd-qc-biosafety-checklist',
      title: '5. Limitations, Biomanufacturing QC, Biosafety & 11-Concept Checklist',
      badge: 'Quality & Safety',
      paragraphs: [
        'Successfully ligating a gene into a plasmid does **not** automatically guarantee usable clinical medicine. Three biological bottlenecks routinely fail in early experiments: (1) failed insertion into the vector, (2) poor or silent gene `expression` due to promoter incompatibility or codon bias, and (3) improper `3D protein folding` or missing eukaryotic glycosylation inside bacterial hosts (`inclusion bodies`).',
        'Consequently, every clinical recombinant product undergoes rigorous validation testing for four non-negotiable attributes—**identity, purity, potency, and safety**—paired with laboratory **physical containment, validated standard operating procedures (SOPs), biological risk assessment**, and ethical evaluation covering equitable patient access, informed consent, and preventing environmental release.'
      ],
      rules: [
        {
          term: 'Three Biological Failure Modes',
          detail:
            '(1) Low ligation/insertion efficiency or backwards insert orientation; (2) promoter/codon failure yielding no protein; (3) misfolding or missing post-translational modifications rendering the protein inactive or immunogenic.'
        },
        {
          term: 'Four Non-Negotiable QC Release Criteria',
          detail:
            '`Identity` (right amino acid sequence/structure), `Purity` (free of host-cell proteins, endotoxins, and residual DNA), `Potency` (verified functional activity), and `Safety` (sterile and non-toxic).'
        },
        {
          term: 'Part II Mastery Checklist (11 Key Concepts — Student Reading Sec. 18)',
          detail:
            '(1) GE vs `rDNA` distinction; (2) `restriction enzymes` sticky vs blunt; (3) `DNA ligase` covalent sealing; (4) plasmid anatomy (`ori`, selectable marker, insertion site); (5) `plasmid` is one type of `vector`; (6) `transformation` uptake; (7) `selection` removes non-transformants; (8) `expression` yields functional protein; (9) `recombinant human insulin` workflow & downstream purification; (10) `identity/purity/potency/safety` limits; (11) containment, validated SOPs, risk assessment & ethical stewardship.'
        }
      ],
      callouts: [
        {
          id: 'rd-rule-qc',
          kind: 'rule',
          title: 'Key Rule of Thumb: Plasmid ≠ Clinical Drug',
          body: 'Obtaining a transformed bacterial colony is only the midpoint. Without verifying open reading frame orientation, functional `3D` folding, removal of bacterial endotoxins, and testing `identity, purity, potency, and safety`, no recombinant protein can enter clinical care.'
        }
      ]
    }
  ]
};
