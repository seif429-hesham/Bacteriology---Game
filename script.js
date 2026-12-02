// ==========================================
// 0. إعدادات الربط مع قاعدة البيانات (JSONBin.io)
// ==========================================
const JSONBIN_BIN_ID = "6b1091e175de94618d3ea77f";
const JSONBIN_API_KEY = "$2a$10$goe8oWEkaK2mUQ6d9z4hR.0xWw9nm2u4OBA79J3Mbf/qnpXPM7k.e";
const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`;

// ==========================================
// 1. قاعدة بيانات الأسئلة الشاملة (171 سؤالاً كاملاً)
// ==========================================
const STAGES_DATA = [
  {
    id: "stage1",
    title: "Stage 1: General Bacteriology & Growth",
    desc: "30 Core True/False & MCQ from Bacteriology Exam.pdf",
    questions: [
      { type: "T/F", q: "Taxonomy includes the classification, description, identification, and naming of organisms.", options: ["True", "False"], ans: 0, exp: "True: Taxonomy covers classification, description, identification, and naming." },
      { type: "T/F", q: "Carolus Linnaeus divided the natural world into animal, plant, and mineral kingdoms.", options: ["True", "False"], ans: 0, exp: "True: Linnaeus originally proposed Animal, Plant, and Mineral kingdoms." },
      { type: "T/F", q: "Carl Woese and George Fox proposed a genetics-based tree using rRNA comparisons.", options: ["True", "False"], ans: 0, exp: "True: Small-subunit rRNA comparisons established the Three Domain System." },
      { type: "T/F", q: "Archaea have cell walls containing peptidoglycan.", options: ["True", "False"], ans: 1, exp: "False: Archaeal cell walls lack peptidoglycan (some contain pseudopeptidoglycan)." },
      { type: "T/F", q: "Bacterial membranes have ester linkages.", options: ["True", "False"], ans: 0, exp: "True: Bacteria and Eukarya have unbranched fatty acids with ester linkages; Archaea have ether linkages." },
      { type: "T/F", q: "In binomial nomenclature, the genus name is capitalized and the species name is not.", options: ["True", "False"], ans: 0, exp: "True: Genus is capitalized, species is lowercase, and both are italicized." },
      { type: "T/F", q: "Bacterial cells usually divide by binary fission.", options: ["True", "False"], ans: 0, exp: "True: Binary fission is the standard asexual reproduction in bacteria." },
      { type: "T/F", q: "Streptococcus describes cocci arranged in pairs.", options: ["True", "False"], ans: 1, exp: "False: Streptococcus describes cocci in chains; pairs are diplococci." },
      { type: "T/F", q: "A capsule is a tightly bound glycocalyx attached to the cell wall.", options: ["True", "False"], ans: 0, exp: "True: Capsules are organized and tightly bound, unlike loose slime layers." },
      { type: "T/F", q: "Flagella are responsible for bacterial motility.", options: ["True", "False"], ans: 0, exp: "True: Helical flagella rotate to propel bacterial cells." },
      { type: "T/F", q: "Long conjugation pili help transfer DNA between bacteria by cell-to-cell contact.", options: ["True", "False"], ans: 0, exp: "True: Also known as F or sex pili." },
      { type: "T/F", q: "Gram-positive bacteria typically have a thick peptidoglycan layer and stain purple.", options: ["True", "False"], ans: 0, exp: "True: Thick peptidoglycan retains the crystal violet-iodine complex." },
      { type: "MCQ", q: "Which arrangement describes cocci in chains?", options: ["Diplococcus", "Streptococcus", "Tetrad", "Sarcina"], ans: 1, exp: "Streptococcus = chains of cocci." },
      { type: "MCQ", q: "Which flagellar arrangement means a single polar flagellum?", options: ["Atrichous", "Monotrichous", "Lophotrichous", "Peritrichous"], ans: 1, exp: "Monotrichous = single flagellum at one pole." },
      { type: "MCQ", q: "What is a major function of peptidoglycan?", options: ["Protein synthesis", "Preventing osmotic lysis", "DNA replication", "ATP storage"], ans: 1, exp: "Peptidoglycan provides structural strength and prevents osmotic lysis." },
      { type: "MCQ", q: "Which bacterial structure contains hereditary information and controls cell activities?", options: ["Capsule", "Nucleoid chromosome", "Ribosome", "Glycocalyx"], ans: 1, exp: "The nucleoid houses the circular bacterial chromosome." },
      { type: "MCQ", q: "Which ribosomal subunit contains 16S rRNA?", options: ["30S", "50S", "70S", "80S"], ans: 0, exp: "The 30S small subunit contains 16S rRNA and 21 proteins." },
      { type: "MCQ", q: "What is the primary function of bacterial ribosomes?", options: ["Motility", "Protein synthesis", "Nutrient storage", "Cell adhesion"], ans: 1, exp: "Ribosomes translate mRNA into proteins." },
      { type: "MCQ", q: "During which growth-curve phase do cells adapt to a new environment before division?", options: ["Lag", "Log", "Stationary", "Decline"], ans: 0, exp: "Lag phase is the adaptation and enzyme synthesis stage." },
      { type: "MCQ", q: "In which phase do cells divide exponentially and show uniform metabolic activity?", options: ["Lag", "Log", "Stationary", "Decline"], ans: 1, exp: "Log (exponential) phase features constant, rapid division." },
      { type: "MCQ", q: "When reproduction and death rates are approximately equal, which phase is occurring?", options: ["Lag", "Log", "Stationary", "Decline"], ans: 2, exp: "Stationary phase plateaus as new cells equal dying cells." },
      { type: "MCQ", q: "Which nutrient category includes elements needed in large amounts?", options: ["Micronutrients", "Growth factors", "Macroelements", "Trace elements"], ans: 2, exp: "Macroelements (C, O, H, N, S, P, K, Ca, Mg, Fe) are needed in large quantities." },
      { type: "MCQ", q: "Which organisms use CO2 as their carbon source?", options: ["Autotrophs", "Heterotrophs", "Psychrotrophs", "Neutrophiles"], ans: 0, exp: "Autotrophs fix inorganic CO2 as their carbon source." },
      { type: "MCQ", q: "What happens to water in a hypertonic environment?", options: ["It enters the cell", "It leaves the cell", "It moves equally in both directions", "It stops moving"], ans: 1, exp: "Higher external solute draws water out of the cell." },
      { type: "MCQ", q: "Which group has an optimal growth pH between 0 and 5.5?", options: ["Acidophiles", "Neutrophiles", "Alkalophiles", "Mesophiles"], ans: 0, exp: "Acidophiles thrive at pH 0–5.5." },
      { type: "MCQ", q: "Which group includes many human pathogens and grows optimally around 20°C to 40°C?", options: ["Psychrophiles", "Psychrotrophs", "Mesophiles", "Hyperthermophiles"], ans: 2, exp: "Mesophiles grow best at 20°C–40°C (body temperature ~37°C)." },
      { type: "MCQ", q: "Which bacteria require oxygen levels lower than normal atmospheric concentration?", options: ["Obligate aerobes", "Microaerophiles", "Aerotolerant anaerobes", "Obligate anaerobes"], ans: 1, exp: "Microaerophiles require ~1–10% O2 and are harmed by 20% O2." },
      { type: "MCQ", q: "Which organisms are killed by oxygen and grow at the bottom of a thioglycollate tube?", options: ["Obligate aerobes", "Facultative anaerobes", "Obligate anaerobes", "Microaerophiles"], ans: 2, exp: "Obligate anaerobes grow only in the anoxic bottom zone." },
      { type: "MCQ", q: "Which environment has equal water and solute concentrations inside and outside the cell?", options: ["Isotonic", "Hypertonic", "Hypotonic", "Acidic"], ans: 0, exp: "Isotonic solutions have equal osmotic concentrations." },
      { type: "MCQ", q: "Which statement about bacterial growth in a batch culture is correct?", options: ["Nutrients are continually added and waste is continually removed.", "The growth curve includes lag, logarithmic, stationary, and decline phases.", "Cell numbers decrease throughout the logarithmic phase.", "Sporulation occurs only during the lag phase."], ans: 1, exp: "Batch cultures are closed systems following lag, log, stationary, and decline phases." }
    ]
  },
  {
    id: "stage2",
    title: "Stage 2: Bacteria Applications & Biotech",
    desc: "30 Questions on Biotechnology, Medicine, Agriculture & Superbug",
    questions: [
      { type: "T/F", q: "Bacteria are used in fermentation, sewage treatment, and bioremediation.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bacteria are never used to study gene expression.", options: ["True", "False"], ans: 1, exp: "False: Bacteria are primary model organisms for studying gene expression." },
      { type: "T/F", q: "Some bacteria produce antibiotics and industrial enzymes.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bacterial bioremediation can help break down crude oil pollutants.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bioleaching uses bacteria to extract metals from ores.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Recombinant bacteria can be used to produce insulin.", options: ["True", "False"], ans: 0, exp: "True: Human insulin gene is inserted into bacterial plasmids." },
      { type: "T/F", q: "Probiotics can support gut health and digestion.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Rhizobium can help convert atmospheric nitrogen into plant-friendly forms.", options: ["True", "False"], ans: 0, exp: "True: Rhizobium fixes atmospheric N2 into ammonia in legumes." },
      { type: "T/F", q: "Bacteria used as biofertilizers always increase the need for chemical fertilizers.", options: ["True", "False"], ans: 1, exp: "False: Biofertilizers reduce dependence on chemical fertilizers." },
      { type: "T/F", q: "Some bacteria help decompose organic matter and recycle nutrients.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bacterial taxonomy may use morphology, physiology, biochemical tests, and genetic evidence.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Gram staining is one method used to help classify bacteria.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "A dichotomous key guides classification through paired choices.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bacteria are preferred in biotechnology because their processes are always slow and costly.", options: ["True", "False"], ans: 1, exp: "False: They have fast processing times, high yield, and low cost." },
      { type: "T/F", q: "The described Pseudomonas superbug can degrade several petroleum hydrocarbons.", options: ["True", "False"], ans: 0, exp: "True: It combines CAM, OCT, XYL, and NAH plasmids." },
      { type: "MCQ", q: "Which is a recognized use of bacteria in microbiology?", options: ["Studying gene expression", "Replacing all laboratory tests", "Preventing all mutations", "Producing sunlight"], ans: 0, exp: "Studying gene expression, metabolism, and replication." },
      { type: "MCQ", q: "Which application treats sewage by helping remove pollutants?", options: ["Wastewater treatment", "Gram staining", "DNA hybridization", "Nitrogen fixation"], ans: 0, exp: "Wastewater treatment relies on microbial decomposition." },
      { type: "MCQ", q: "Which product can bacteria produce for industrial use?", options: ["Enzymes", "Glass", "Plastic fossils", "Atmospheric oxygen alone"], ans: 0, exp: "Industrial enzymes for baking, juices, and detergents." },
      { type: "MCQ", q: "What does bacterial bioremediation target?", options: ["Environmental pollutants", "Cell shape only", "Protein profiles only", "Plant flowering times only"], ans: 0, exp: "Bioremediation degrades soil and water pollutants." },
      { type: "MCQ", q: "What is bioleaching used for?", options: ["Extracting metals from ores", "Producing vaccines from plants", "Classifying cocci", "Purifying drinking water by filtration alone"], ans: 0, exp: "Bioleaching extracts metals from mining ores." },
      { type: "MCQ", q: "Which recombinant product may bacteria produce?", options: ["Insulin", "Chlorophyll", "Cellulose furniture", "Natural sunlight"], ans: 0, exp: "Recombinant human insulin and growth hormones." },
      { type: "MCQ", q: "What is one role of probiotic bacteria?", options: ["Supporting gut health", "Causing all infections", "Removing plant roots", "Replacing vaccines"], ans: 0, exp: "Regulates gut microbiota and supports digestion/immunity." },
      { type: "MCQ", q: "Which bacterial genus is associated with nitrogen fixation in legumes?", options: ["Rhizobium", "Staphylococcus", "Vibrio", "Mycoplasma"], ans: 0, exp: "Rhizobium forms root nodules in legumes." },
      { type: "MCQ", q: "How can bacteria help in agriculture?", options: ["Improve nutrient availability", "Stop all nutrient cycles", "Eliminate every pest permanently", "Prevent plants from absorbing water"], ans: 0, exp: "Biofertilizers improve nutrient availability and soil fertility." },
      { type: "MCQ", q: "What can some biocontrol bacteria help manage?", options: ["Plant pests and diseases", "DNA base ratios", "Industrial oil refining only", "Ribosome sequencing"], ans: 0, exp: "Biocontrol agents like Bacillus thuringiensis control pests." },
      { type: "MCQ", q: "Which criterion describes bacterial cell shape and arrangement?", options: ["Morphology", "Bioremediation", "Fermentation", "Bioleaching"], ans: 0, exp: "Morphology covers size, shape, and arrangement." },
      { type: "MCQ", q: "Which method may provide genetic information for bacterial classification?", options: ["DNA hybridization", "Juice extraction", "Sewage screening only", "Soil tilling"], ans: 0, exp: "DNA hybridization measures genetic relatedness." },
      { type: "MCQ", q: "What does a dichotomous key use to guide classification?", options: ["A sequence of paired choices", "One unchanging answer", "Product labels", "Random guesses"], ans: 0, exp: "Successive paired alternative statements." },
      { type: "MCQ", q: "The described superbug strain is a type of which bacterium?", options: ["Pseudomonas", "Rhizobium", "Streptococcus", "Lactobacillus"], ans: 0, exp: "Engineered Pseudomonas strain." },
      { type: "MCQ", q: "Which is a stated advantage of bacteria in biotechnology?", options: ["High yield", "Always complex processes", "Difficult purification", "Long production time"], ans: 0, exp: "High yield, low cost, short processing time, and easy purification." }
    ]
  },
  {
    id: "stage3",
    title: "Stage 3: Bacterial Taxonomy Deep Dive",
    desc: "24 True/False & MCQ from Bacterial Taxonomy Examination.pdf",
    questions: [
      { type: "T/F", q: "Bacterial taxonomy uses several criteria to classify and compare bacteria.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Morphology may include cell size and shape, arrangements, flagella, pili, endospores, and capsules.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bacilli are spherical, whereas cocci are rod-shaped forms.", options: ["True", "False"], ans: 1, exp: "False: Bacilli are rod-shaped and cocci are spherical." },
      { type: "T/F", q: "Vibrios and spiral forms are examples of bacterial morphology.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Physiological criteria may include temperature, pH, salt concentration, motility, and oxygen tolerance.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Biochemical tests may include catalase, oxidase, urease, protease, lipase, and carbohydrate fermentation tests.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "DNA hybridization, G-C ratio, protein patterns, 16S rRNA, and PCR are genetic criteria or methods used in taxonomy.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Gram-positive, Gram-negative, and acid-fast are examples of staining criteria, which separate eubacteria into divisions.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Growth criteria include characteristics in liquid and solid cultures, colony morphology, and pigment development.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Nutrition may be described as autotrophic, heterotrophic, or fermentative and may involve energy, carbon, and nitrogen sources.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Serology can use slide agglutination and fluorescent-labeled antibodies to distinguish strains and some species.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Phage typing, rRNA sequencing, and protein profiles can provide information useful for identifying or distinguishing bacterial strains.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "MCQ", q: "Which item is primarily a morphological criterion?", options: ["Cell shape and arrangement", "G-C ratio", "Slide agglutination", "Carbohydrate fermentation"], ans: 0, exp: "Morphology examines observable form and arrangement." },
      { type: "MCQ", q: "Which group is listed as an example of staining criteria?", options: ["Autotrophic and heterotrophic", "Gram-positive, Gram-negative, and acid-fast", "Catalase and urease", "DNA hybridization and PCR"], ans: 1, exp: "Staining divides eubacteria into Gram+, Gram-, and acid-fast." },
      { type: "MCQ", q: "Which observation belongs to growth criteria?", options: ["Colony morphology and pigment development", "Nitrogen source only", "Protein pattern only", "Fluorescent-labeled antibodies"], ans: 0, exp: "Growth criteria cover liquid/solid culture behavior, colonies, and pigments." },
      { type: "MCQ", q: "Which set contains nutrition criteria?", options: ["Autotrophic, heterotrophic, and fermentative forms", "Bacilli, cocci, and vibrios", "Catalase, oxidase, and lipase", "Serology and phage typing"], ans: 0, exp: "Autotrophic, heterotrophic, and fermentative." },
      { type: "MCQ", q: "Which is a physiological criterion?", options: ["Oxygen requirement", "DNA hybridization", "Protein profile", "Slide agglutination"], ans: 0, exp: "Oxygen requirement, pH, temperature, and salt tolerance are physiological." },
      { type: "MCQ", q: "Which list contains only biochemical tests or enzyme-related criteria?", options: ["Catalase, oxidase, urease, protease, and lipase", "pH, salt, and temperature", "G-C ratio, PCR, and 16S rRNA", "Serology, phage typing, and rRNA sequencing"], ans: 0, exp: "All five are enzyme/biochemical tests." },
      { type: "MCQ", q: "What is the stated use of the genetics criterion in the full table?", options: ["Determine relatedness within genera and families", "Separate eubacteria into divisions", "Distinguish strains only", "Describe colony pigment"], ans: 0, exp: "Genetics determines relatedness within genera and families." },
      { type: "MCQ", q: "Which pair is associated with serology?", options: ["Slide agglutination and fluorescent-labeled antibodies", "Liquid cultures and solid cultures", "Catalase and oxidase", "G-C ratio and protein patterns"], ans: 0, exp: "Antibody-antigen reactions like slide agglutination and fluorescent antibodies." },
      { type: "MCQ", q: "What does phage typing examine?", options: ["Susceptibility to a group of bacteriophages", "Percentage of G and C bases", "Cell size and shape", "Carbohydrate sources"], ans: 0, exp: "Phage typing tests susceptibility to specific bacteriophages." },
      { type: "MCQ", q: "What is the listed example for the criterion 'sequence of bases in rRNA'?", options: ["rRNA sequencing", "Two-dimensional PAGE", "Slide agglutination", "Colony morphology"], ans: 0, exp: "rRNA sequencing determines relatedness across all living organisms." },
      { type: "MCQ", q: "What is the listed use of protein profiles?", options: ["Distinguish strains", "Separate eubacteria into divisions", "Determine salt tolerance", "Identify oxygen requirements"], ans: 0, exp: "2D-PAGE protein profiles distinguish bacterial strains." },
      { type: "MCQ", q: "What is the general purpose of a dichotomous key in bacterial classification?", options: ["Guide classification through successive alternative choices", "Measure only the G-C ratio", "Replace all biochemical tests", "Describe only protein profiles"], ans: 0, exp: "Guides classification step-by-step via paired choices." }
    ]
  },
  {
    id: "stage4",
    title: "Stage 4: Growth & Nutrition Requirements",
    desc: "20 Questions on Binary Fission, Growth Curve, pH, Temp & O2",
    questions: [
      { type: "T/F", q: "Bacterial growth is an increase in cellular constituents that results in an increase in population size.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Asexual reproduction maintains genetic constancy while increasing bacterial cell numbers via binary fission.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Binary fission occurs when bacteria are thriving under favorable environmental conditions.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The generation time of Escherichia coli is about 15 hours, whereas that of Mycobacterium tuberculosis is about 20 minutes.", options: ["True", "False"], ans: 1, exp: "False: E. coli is ~20 minutes; M. tuberculosis is ~15 hours!" },
      { type: "T/F", q: "In a closed or batch culture, nutrients are continuously added and most waste is continuously removed.", options: ["True", "False"], ans: 1, exp: "False: In a batch culture, NO nutrients are added and waste is NOT removed." },
      { type: "T/F", q: "During the lag phase, cells adapt, may die from transfer shock, increase in size, and synthesize essential enzymes.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Cells in the logarithmic phase have a constant growth rate and are most susceptible to antibiotics affecting cell-wall/protein synthesis.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "In the stationary phase, newly formed cells approximately equal dying cells, so culture density remains constant.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The decline phase begins when nutrients are exhausted and toxic waste accumulates; cell death exceeds division exponentially.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "In a hypertonic environment, water moves into the bacterial cell because solute concentration is higher inside.", options: ["True", "False"], ans: 1, exp: "False: Solute is higher OUTSIDE, so water leaves the cell (plasmolysis)." },
      { type: "MCQ", q: "Which generation-time pairing is correct?", options: ["E. coli—20 min; S. aureus—30 min; M. tuberculosis—15 hours", "E. coli—15 hours; S. aureus—20 min; M. tuberculosis—30 min", "All three organisms—20 minutes", "E. coli—30 min; S. aureus—15 hours; M. tuberculosis—20 min"], ans: 0, exp: "E. coli (20 min), S. aureus (30 min), M. tuberculosis (15 hrs)." },
      { type: "MCQ", q: "Why can a short bacterial generation time shorten the incubation period of an infectious disease?", options: ["It prevents all host immune responses", "It allows the pathogen population to increase rapidly", "It eliminates toxic waste", "It stops binary fission"], ans: 1, exp: "Rapid exponential doubling reaches infectious dose faster." },
      { type: "MCQ", q: "A culture begins with 10,000 cells and has a 2-hour generation time. According to the exam key, how many cells are present after 24 hours?", options: ["40,000", "4.1 × 10⁷", "1.7 × 10¹¹", "2.4 × 10⁴"], ans: 1, exp: "n = 24/2 = 12 generations; printed exam answer key states 4.1 × 10⁷." },
      { type: "MCQ", q: "Which sequence correctly orders the phases of growth in a batch culture?", options: ["Log, lag, decline, stationary", "Lag, log, stationary, decline", "Stationary, lag, log, decline", "Lag, stationary, decline, log"], ans: 1, exp: "Lag → Log → Stationary → Decline." },
      { type: "MCQ", q: "Which factor does NOT determine the duration of the lag phase?", options: ["Species and genetic makeup", "Composition of the culture medium", "Size of the original inoculum", "Color of the culture vessel"], ans: 3, exp: "Vessel color does not affect lag phase duration." },
      { type: "MCQ", q: "Which event is characteristic of the stationary phase?", options: ["Nutrients are abundant and all cells divide at max rate", "Secondary metabolites, including antibiotics, may be synthesized", "No waste products are present", "Cell density falls immediately to zero"], ans: 1, exp: "Sporulation and secondary metabolites (like antibiotics) occur in stationary phase." },
      { type: "MCQ", q: "Which nutritional type uses light for energy and carbon dioxide as its carbon source?", options: ["Photoautotroph", "Photoheterotroph", "Chemoautotroph", "Chemoheterotroph"], ans: 0, exp: "Photo (light) + Autotroph (CO2)." },
      { type: "MCQ", q: "Which statement about water activity (aw) is correct?", options: ["It increases whenever osmotic pressure increases", "It is the amount of water available to microorganisms and is inversely related to osmotic pressure", "It is unrelated to solute molecules", "It measures hydrogen-ion concentration"], ans: 1, exp: "Water activity is inversely proportional to osmotic pressure." },
      { type: "MCQ", q: "Which organism is classified as an alkalophile according to the stated pH ranges?", options: ["Optimum pH 0 to 5.5", "Growing between pH 5.5 and 8.0", "Preferring pH 8.5 to 11.5", "Fungus growing at pH 4 to 6"], ans: 2, exp: "Alkalophiles prefer pH 8.5–11.5." },
      { type: "MCQ", q: "Which thioglycollate-tube pattern represents a facultative anaerobe?", options: ["Growth only at the top", "Growth only at the bottom", "Heavy growth at the top with growth throughout the tube", "Equal growth throughout the tube with no preference for oxygen"], ans: 2, exp: "Facultative anaerobes grow everywhere, densest at the oxygen-rich top." }
    ]
  },
  {
    id: "stage5",
    title: "Stage 5: Classification of Microorganisms (Ch. 2)",
    desc: "20 Questions on Three Domains, Whittaker, Membranes & Bergey's Manual",
    questions: [
      { type: "T/F", q: "Taxonomy includes the classification, description, identification, and naming of living organisms.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Linnaeus divided the natural world into the animal, plant, and mineral kingdoms.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Robert Whittaker proposed a six-kingdom system by adding Fungi to the five kingdoms.", options: ["True", "False"], ans: 1, exp: "False: Whittaker proposed the FIVE-kingdom system by adding Fungi." },
      { type: "T/F", q: "The kingdom Monera includes Eubacteria, Cyanobacteria, and Archaeobacteria.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The Three Domain System includes Archaea, Bacteria, and Eukarya.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Because rRNA changes rapidly, rRNA comparisons are poor evidence of relationships among organisms.", options: ["True", "False"], ans: 1, exp: "False: rRNA changes VERY LITTLE over time, making it an ideal molecular clock." },
      { type: "T/F", q: "Archaeal membranes contain unbranched fatty-acid chains attached to glycerol by ester linkages.", options: ["True", "False"], ans: 1, exp: "False: Archaea have BRANCHED hydrocarbon chains with ETHER linkages." },
      { type: "T/F", q: "The cell walls of Bacteria contain no peptidoglycan.", options: ["True", "False"], ans: 1, exp: "False: Bacterial cell walls contain peptidoglycan." },
      { type: "T/F", q: "Eukarya are prokaryotic cells without a nucleus.", options: ["True", "False"], ans: 1, exp: "False: Eukarya have eukaryotic cells WITH a true membrane-bound nucleus." },
      { type: "T/F", q: "In binomial nomenclature, the genus name is written in lowercase and the species name begins with a capital letter.", options: ["True", "False"], ans: 1, exp: "False: Genus is Capitalized, species is lowercase." },
      { type: "MCQ", q: "Which statement best defines taxonomy?", options: ["The study of antibiotic sensitivity only", "The classification, description, identification, and naming of living organisms", "The measurement of microbial size only", "The study of cell membranes only"], ans: 1, exp: "Taxonomy covers all four pillars." },
      { type: "MCQ", q: "Who proposed adding Fungi to establish the five-kingdom system?", options: ["Carolus Linnaeus", "Ernst Haeckel", "Robert Whittaker", "Carl Woese"], ans: 2, exp: "Robert Whittaker in 1969." },
      { type: "MCQ", q: "Which group contains the three domains of life?", options: ["Plantae, Fungi, and Animalia", "Archaea, Bacteria, and Eukarya", "Monera, Protista, and Fungi", "Bacteria, Protozoa, and Algae"], ans: 1, exp: "Archaea, Bacteria, and Eukarya." },
      { type: "MCQ", q: "Why is comparison of rRNA useful in determining relationships among organisms?", options: ["rRNA molecules perform different functions in every organism", "rRNA sequences change very little because the molecules carry out the same function", "rRNA is found only in Bacteria", "rRNA determines the size of an organism"], ans: 1, exp: "Functional conservation keeps rRNA sequences highly stable." },
      { type: "MCQ", q: "Which linkage is characteristic of archaeal membrane lipids?", options: ["Peptide linkage", "Glycosidic linkage", "Ester linkage", "Ether linkage"], ans: 3, exp: "Ether linkages resist extreme heat and acidity." },
      { type: "MCQ", q: "Which substance is present in the cell walls of Bacteria?", options: ["Peptidoglycan", "Pseudopeptidoglycan only", "No structural material", "Ether-linked lipid"], ans: 0, exp: "Peptidoglycan (murein)." },
      { type: "MCQ", q: "Which list contains the four kingdoms into which Eukarya are subdivided?", options: ["Monera, Protista, Plantae, and Animalia", "Protista, Fungi, Plantae, and Animalia", "Bacteria, Fungi, Plantae, and Animalia", "Archaea, Bacteria, Protista, and Fungi"], ans: 1, exp: "Protista, Fungi, Plantae, and Animalia." },
      { type: "MCQ", q: "Which statement follows the rules of binomial nomenclature?", options: ["Both names begin with capital letters and are written separately", "The genus is lowercase and the species is capitalized", "The genus is capitalized, the species is lowercase, and both are italicized", "Only the species name may be used alone"], ans: 2, exp: "e.g., Escherichia coli." },
      { type: "MCQ", q: "What are Bergey's Manuals primarily used for?", options: ["Identifying and classifying prokaryotes", "Measuring the size of viruses only", "Naming the five eukaryotic kingdoms only", "Describing plant tissues only"], ans: 0, exp: "Standard reference manuals for prokaryote taxonomy." },
      { type: "MCQ", q: "Which list contains the five basic groups of microorganisms described in Chapter 2?", options: ["Bacteria, Fungi, Viruses, Protozoa, and Algae", "Archaea, Plants, Animals, Viruses, and Fungi", "Bacteria, Protista, Monera, Plantae, and Animalia", "Fungi, Animals, Plants, Minerals, and Viruses"], ans: 0, exp: "Bacteria, Fungi, Viruses, Protozoa, and Algae." }
    ]
  },
  {
    id: "stage6",
    title: "Stage 6: Boss Level — Cell Structure & Function",
    desc: "77 Comprehensive Questions (41 T/F + 36 MCQ) — The Ultimate Challenge!",
    questions: [
      { type: "T/F", q: "Microbiology includes the study of viruses, prions, viroids, Bacteria, Archaea, protozoa, fungi, algae, and slime molds.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bacteriology includes the study of bacterial morphology, ecology, genetics, biochemistry, identification, and classification.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "A bacterial cell has its DNA enclosed by a nuclear membrane and contains mitochondria, lysosomes, and a Golgi apparatus.", options: ["True", "False"], ans: 1, exp: "False: Bacteria are prokaryotic; no nuclear membrane or membrane-bound organelles." },
      { type: "T/F", q: "Bacterial cytoplasm is surrounded by a plasma membrane and is commonly enclosed by a peptidoglycan-containing cell wall.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bacterial DNA is usually not associated with histone proteins, and bacterial cells commonly divide by binary fission.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Cocci are generally 0.5–1.0 µm in diameter, bacilli are 0.5–1.0 µm wide and 1.0–4.0 µm long, and spirals may exceed 100 µm.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The three basic bacterial shapes are coccus, rod or bacillus, and spiral.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Division in one plane produces tetrads, division in two planes produces sarcinae, and division in random planes produces streptococci.", options: ["True", "False"], ans: 1, exp: "False: 2 planes = tetrads; 3 planes = sarcinae; random = staphylococci; 1 plane = diplococci/streptococci." },
      { type: "T/F", q: "Diplococci occur in pairs, streptococci in chains, tetrads contain four cells, sarcinae form cubes of eight, and staphylococci form clusters.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bacilli may occur as single bacilli, diplobacilli, streptobacilli, or coccobacilli.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Vibrios are curved or comma-shaped rods, spirilla are thick rigid spirals, and spirochetes are flexible spiral forms.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bacterial structure can be organized into structures outside the cell envelope, the cell envelope proper, and structures inside the cell envelope.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "A capsule is a tightly bound glycocalyx, whereas a slime layer is more loosely attached and unorganized.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The capsule described in the source is ~0.2 µm thick and consists of about 98% water and 2% polysaccharide/protein material.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Glycocalyx may protect bacteria from drying and chemicals, trap nutrients, reduce phagocytic engulfment, and promote adherence.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Flagella are hair-like helical structures; a run results from clockwise rotation and tumbling from counterclockwise rotation.", options: ["True", "False"], ans: 1, exp: "False: Counterclockwise (CCW) = Run; Clockwise (CW) = Tumble." },
      { type: "T/F", q: "During chemotaxis, the overall directional movement of a bacterium may be toward a higher concentration of an attractant.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Atrichous, monotrichous, lophotrichous, amphitrichous, and peritrichous describe different flagellar arrangements.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Fimbriae and pili are thin protein tubes; pili are typically longer and fewer than fimbriae.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Long conjugation pili, also called F or sex pili, can transfer DNA through cell-to-cell contact.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Christian Gram developed the Gram stain in 1884; Gram-positive cells stain purple and Gram-negative cells stain pink or red.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Gram-positive bacteria have a thin peptidoglycan layer and a thick outer membrane, whereas Gram-negative have a thick peptidoglycan wall.", options: ["True", "False"], ans: 1, exp: "False: It is the exact opposite!" },
      { type: "T/F", q: "Peptidoglycan helps prevent osmotic lysis.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "A peptidoglycan monomer contains N-acetylglucosamine (NAG), N-acetylmuramic acid (NAM), and a pentapeptide attached to NAM.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "In Gram-positive peptidoglycan, a five-glycine interbridge links L-lysine to D-alanine after terminal D-alanine is cleaved.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "In Gram-negative peptidoglycan, cross-linking involves meso-diaminopimelic acid (DAP) and D-alanine; layer is 2–3 nm thick (10–20% of wall).", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The bacterial cell membrane is approximately 7 nm thick and is composed of phospholipids and proteins arranged as a fluid bilayer.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The polar phosphate and glycerol portions of phospholipids are water-soluble, whereas the non-polar fatty-acid portions are water-insoluble.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The cytoplasm is about 80% water and contains nucleic acids, enzymes, amino acids, carbohydrates, lipids, and inorganic ions.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The nucleoid is surrounded by a nuclear membrane and contains several linear chromosomes associated with histones.", options: ["True", "False"], ans: 1, exp: "False: No nuclear membrane; usually one circular supercoiled chromosome." },
      { type: "T/F", q: "A bacterial chromosome is usually one long, double-stranded, helical, supercoiled DNA molecule that is often circular.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The bacterial chromosome may be ~1000 µm long (up to 3500 genes); an E. coli chromosome is approximately 1400 µm long.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Bacteria are haploid, reproduce asexually, and do not undergo meiosis.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Plasmids are essential for normal bacterial growth and cannot be lost without harming the cell.", options: ["True", "False"], ans: 1, exp: "False: Plasmids are extrachromosomal and non-essential for normal growth." },
      { type: "T/F", q: "Plasmids commonly contain 5–100 genes, replicate independently, and may carry antibiotic-resistance or toxin genes.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "An episome is a plasmid that can integrate into the host chromosome and then be regulated by chromosomal replication.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Prokaryotic ribosomes contain 16S, 23S, and 5S rRNA and are composed of 30S and 50S subunits forming a 70S ribosome.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "The 30S subunit contains 16S rRNA and 21 proteins, while the 50S subunit contains 5S and 23S rRNA and 31 proteins.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Endospores are metabolically active reproductive cells produced during the exponential phase by all bacteria.", options: ["True", "False"], ans: 1, exp: "False: Endospores are dormant, resistant survival structures formed by genera like Bacillus and Clostridium." },
      { type: "T/F", q: "Endospores may be produced by Bacillus and Clostridium and contain a dehydrated core with DNA, ribosomes, dipicolinic acid, and SASPs.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "T/F", q: "Inclusion bodies may store glycogen/starch, polymerized phosphate, sulfur, nitrogen, CO2-fixation enzymes, PHB, or magnetic iron.", options: ["True", "False"], ans: 0, exp: "True." },
      { type: "MCQ", q: "Which measurement best represents the usual diameter of a coccus?", options: ["0.05–0.10 µm", "0.5–1.0 µm", "5–10 µm", "50–100 µm"], ans: 1, exp: "0.5–1.0 µm." },
      { type: "MCQ", q: "Which size range best describes a typical bacillus?", options: ["0.5–1.0 µm wide and 1.0–4.0 µm long", "2–3 nm wide and 5–10 nm long", "10–20 µm wide and 100 µm long", "0.01–0.013 µm wide and 3–20 µm long"], ans: 0, exp: "0.5–1.0 µm wide × 1.0–4.0 µm long." },
      { type: "MCQ", q: "A coccus arrangement produced by division in three planes is a:", options: ["Tetrad", "Diplococcus", "Sarcina", "Streptococcus"], ans: 2, exp: "Sarcina forms cubical packets of 8 cells." },
      { type: "MCQ", q: "Which arrangement describes cocci in irregular, grape-like clusters?", options: ["Staphylococcus", "Streptococcus", "Diplococcus", "Tetrad"], ans: 0, exp: "Staphylococcus = grape-like clusters." },
      { type: "MCQ", q: "Which term describes an oval bacterial cell similar to a coccus but classified with the rod forms?", options: ["Spirillum", "Coccobacillus", "Vibrio", "Sarcina"], ans: 1, exp: "Coccobacillus is a short oval rod." },
      { type: "MCQ", q: "Which spiral form is comma-shaped?", options: ["Vibrio", "Spirillum", "Spirochete", "Diplobacillus"], ans: 0, exp: "Vibrio = curved/comma-shaped rod." },
      { type: "MCQ", q: "Which list correctly identifies the three organizational levels of bacterial structure?", options: ["Nucleus, cytosol, organelles", "Outside cell envelope, cell envelope proper, inside cell envelope", "Capsule, chromosome, plasmid", "Wall, membrane, ribosome"], ans: 1, exp: "Outside envelope, envelope proper, and inside envelope." },
      { type: "MCQ", q: "Which glycocalyx form is extensive, tightly bound, and gelatinous?", options: ["Slime layer", "Capsule", "Cortex", "Inclusion body"], ans: 1, exp: "Capsule is tightly bound and organized." },
      { type: "MCQ", q: "Which glycocalyx composition is given in the source?", options: ["98% protein and 2% water", "80% water and 20% lipid", "98% water and 2% polysaccharide or protein material", "50% water and 50% peptidoglycan"], ans: 2, exp: "98% water and 2% polysaccharide/glycoprotein/polypeptide." },
      { type: "MCQ", q: "Which flagellar rotation is associated with a run?", options: ["Counterclockwise", "Clockwise", "Alternating only", "No rotation"], ans: 0, exp: "Counterclockwise rotation bundles flagella for a smooth run." },
      { type: "MCQ", q: "A bacterium with a single polar flagellum is:", options: ["Atrichous", "Monotrichous", "Lophotrichous", "Peritrichous"], ans: 1, exp: "Monotrichous." },
      { type: "MCQ", q: "A bacterium with a tuft of flagella at one pole is:", options: ["Amphitrichous", "Monotrichous", "Lophotrichous", "Atrichous"], ans: 2, exp: "Lophotrichous." },
      { type: "MCQ", q: "Which arrangement has flagella distributed over the entire cell surface?", options: ["Peritrichous", "Amphitrichous", "Monotrichous", "Lophotrichous"], ans: 0, exp: "Peritrichous." },
      { type: "MCQ", q: "Which structure is usually longer and fewer in number than fimbriae?", options: ["Capsule", "Conjugation pilus", "Ribosome", "Inclusion body"], ans: 1, exp: "Conjugation pilus." },
      { type: "MCQ", q: "The major role of short attachment pili is to:", options: ["Synthesize ATP", "Form endospores", "Attach bacteria to surfaces or cells and resist flushing", "Digest peptidoglycan"], ans: 2, exp: "Attachment and colonization." },
      { type: "MCQ", q: "The Gram stain was developed by:", options: ["Louis Pasteur", "Christian Gram", "Robert Koch", "Antonie van Leeuwenhoek"], ans: 1, exp: "Christian Gram in 1884." },
      { type: "MCQ", q: "A Gram-positive cell wall is characterized by:", options: ["A broad, dense peptidoglycan wall 20–80 nm thick", "No peptidoglycan", "Only an outer membrane", "A 2–3 µm peptidoglycan layer"], ans: 0, exp: "20–80 nm thick peptidoglycan without an outer membrane." },
      { type: "MCQ", q: "Which pair forms the glycan portion of a peptidoglycan monomer?", options: ["NAG and NAM", "DNA and RNA", "ATP and ADP", "Gly and Ala"], ans: 0, exp: "N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM)." },
      { type: "MCQ", q: "The Gram-positive pentapeptide contains which amino-acid sequence?", options: ["L-alanine, D-glutamine, L-lysine, and two D-alanines", "L-alanine, D-glutamic acid, DAP, and two D-alanines", "Glycine only", "NAG, NAM, and lysine"], ans: 0, exp: "L-Ala, D-Gln, L-Lys, D-Ala, D-Ala." },
      { type: "MCQ", q: "The cross-link in Gram-positive peptidoglycan uses an interbridge of:", options: ["Two alanines", "Five glycines", "Five lysines", "Three glutamic acids"], ans: 1, exp: "Pentaglycine (5 glycines) interbridge." },
      { type: "MCQ", q: "The Gram-negative pentapeptide contains:", options: ["Meso-diaminopimelic acid", "A five-glycine interbridge only", "No D-alanine", "Only L-lysine"], ans: 0, exp: "Meso-diaminopimelic acid (DAP)." },
      { type: "MCQ", q: "The Gram-negative peptidoglycan layer generally represents approximately:", options: ["1–2% of the wall", "10–20% of the wall", "60–90% of the wall", "98% of the wall"], ans: 1, exp: "2–3 nm thick, about 10–20% of the wall." },
      { type: "MCQ", q: "Which is another name for the bacterial cell membrane?", options: ["Nuclear membrane", "Cytoplasmic or plasma membrane", "Capsule membrane", "Spore coat"], ans: 1, exp: "Cytoplasmic or plasma membrane." },
      { type: "MCQ", q: "Which part of a phospholipid is polar and water-soluble?", options: ["Fatty-acid portion", "Phosphate and glycerol portion", "Peptide bridge", "Hydrocarbon tail only"], ans: 1, exp: "Phosphate-glycerol head is hydrophilic/polar." },
      { type: "MCQ", q: "Which is a function of the bacterial cell membrane?", options: ["Storing hereditary information", "Regulating nutrient and waste transport", "Producing the capsule only", "Replacing the chromosome"], ans: 1, exp: "Selective permeability, transport, ATP capture, and wall synthesis." },
      { type: "MCQ", q: "The liquid component of bacterial cytoplasm is called the:", options: ["Cortex", "Cytosol", "Nucleoid", "Glycocalyx"], ans: 1, exp: "Cytosol." },
      { type: "MCQ", q: "Which statement about the bacterial chromosome is correct?", options: ["It is enclosed in a nucleolus", "It is usually one circular, double-stranded, supercoiled DNA molecule", "It is always linear and haploid only in eukaryotes", "It consists only of RNA"], ans: 1, exp: "Circular, double-stranded, supercoiled DNA in the nucleoid." },
      { type: "MCQ", q: "Which statement about plasmids is correct?", options: ["They are non-chromosomal DNA molecules that replicate independently", "They are 70S ribosomes", "They are essential cell-wall layers", "They cannot carry resistance genes"], ans: 0, exp: "Extrachromosomal circular DNA replicating independently." },
      { type: "MCQ", q: "The term 'S' in 30S and 50S refers to the:", options: ["Shape of the ribosome", "Svedberg unit of density", "Number of genes", "Size of the chromosome"], ans: 1, exp: "Svedberg sedimentation unit." },
      { type: "MCQ", q: "The complete prokaryotic ribosome is described as:", options: ["50S", "60S", "70S", "80S"], ans: 2, exp: "70S (30S + 50S)." },
      { type: "MCQ", q: "Sporulation usually occurs during:", options: ["Early log phase only", "Late log phase or early stationary phase", "Germination only", "Binary fission only"], ans: 1, exp: "Triggered by nutrient depletion in late log / early stationary phase." },
      { type: "MCQ", q: "Which endospore layer provides much of the chemical and enzymatic resistance?", options: ["Coat", "Cytosol", "Nucleoid membrane", "Flagellum"], ans: 0, exp: "Spore coat." },
      { type: "MCQ", q: "Which endospore structure is highly dehydrated and contains DNA, ribosomes, dipicolinic acid, and SASPs?", options: ["Cortex", "Core", "Germ cell wall", "Outer membrane"], ans: 1, exp: "Endospore core." },
      { type: "MCQ", q: "Which inclusion stores polymerized inorganic phosphate?", options: ["Volutin granule", "Magnetosome", "Carboxysome", "Cyanophycin granule"], ans: 0, exp: "Volutin (metachromatic) granules store polyphosphate." },
      { type: "MCQ", q: "Which inclusion contains an enzyme used for carbon-dioxide fixation?", options: ["Sulfur granule", "Carboxysome", "Glycogen granule", "PHB granule"], ans: 1, exp: "Carboxysomes contain RuBisCO for CO2 fixation." },
      { type: "MCQ", q: "Magnetosomes are associated with:", options: ["Magnetic iron oxide or iron sulfide surrounded by lipid", "Ribosomal RNA", "Five-glycine bridges", "Water storage only"], ans: 0, exp: "Magnetite/greigite crystals for magnetotaxis." }
    ]
  }
];

// ==========================================
// 2. خزنة الإجابات النموذجية (التعريفات والمقارنات والأسئلة المقالية)
// ==========================================
const MODEL_VAULT = [
  { title: "Superbug Plasmid Construction (Strains A–G)", content: "Strain A (CAM plasmid) + Strain B (OCT plasmid) → Strain E (CAM-OCT). Strain C (XYL plasmid) + Strain D (NAH plasmid) → Strain F (XYL + NAH). Combining E & F produces Strain G (Pseudomonas Superbug) capable of degrading multiple petroleum hydrocarbons." },
  { title: "Recombinant Human Insulin Production", content: "Human insulin-producing gene is combined with bacterial plasmid DNA → introduced into a bacterium → multiplied in a fermentation tank to synthesize insulin → extracted and purified." },
  { title: "Enzyme Production Stages", content: "Culture plate → Shake-flask culture → Seed tank → Large fermenter (submerged or solid-state) → Cell removal → Concentration → Purification → Liquid or powder product." },
  { title: "Binary Fission (4 Steps)", content: "(1) DNA replication starts at origin & strands separate. (2) Cell grows and two circular DNA molecules attach to different plasma membrane sites. (3) Cell elongates, central transverse septum forms, chromosomes separate. (4) Parent splits into two identical daughter cells." },
  { title: "Growth Equation & Calculation Example", content: "Formula: X = 2ⁿ X₀. With X₀ = 10⁴ cells and 2-hour generation time: at 4h (n=2) → 4×10⁴; at 24h (n=12) → 4.1×10⁷ (exam key value); at 48h (n=24) → 1.7×10¹¹ cells." },
  { title: "Thioglycollate Broth Tubes (A–E)", content: "Tube A: Top only (Obligate aerobes). Tube B: Bottom only (Obligate anaerobes). Tube C: Heavy top + throughout (Facultative anaerobes). Tube D: Evenly throughout (Aerotolerant anaerobes). Tube E: Band just below surface (Microaerophiles, 1–10% O₂)." },
  { title: "Temperature Groups & Optima", content: "Psychrophiles: 0°C, opt ≤15°C, max ~20°C. Psychrotrophs: 0–7°C, opt 20–30°C (food spoilage). Mesophiles: opt 20–40°C (human pathogens). Thermophiles: opt 55–65°C. Hyperthermophiles: opt 80–113°C (saturated lipids, high G-C)." },
  { title: "Nutritional Types (Energy & Carbon)", content: "Photoautotrophs: Light + CO₂ (Cyanobacteria). Photoheterotrophs: Light + Organic C. Chemoautotrophs (Lithoautotrophs): Inorganic chemicals (H₂, NH₃, H₂S) + CO₂. Chemoheterotrophs: Organic compounds for both energy & carbon." },
  { title: "Three Domains of Life Comparison", content: "Archaea: Prokaryotic, branched hydrocarbons + ether links (monolayer), NO peptidoglycan. Bacteria: Prokaryotic, unbranched fatty acids + ester links (bilayer), HAS peptidoglycan. Eukarya: Eukaryotic with nucleus, ester-linked bilayer, NO peptidoglycan." },
  { title: "Gram-Positive vs. Gram-Negative Cell Walls", content: "Gram+: Stains purple, thick peptidoglycan (20–80 nm), no outer membrane, L-lysine + 5-glycine interbridge. Gram-: Stains pink/red, thin peptidoglycan (2–3 nm, 10–20%), has outer membrane, direct DAP to D-alanine cross-link." },
  { title: "Endospore Layers & Sporulation (6 Stages)", content: "Layers (outside-in): Coat (chemical resistance), Cortex (dehydration), Germ cell wall, Inner membrane, Core (DNA, ribosomes, dipicolinic acid, SASPs). Stages: (1) DNA replication & axial filament, (2) Asymmetric septum, (3) Engulfment, (4) Cortex/germ wall, (5) Coat & dehydration, (6) Mother cell lysis & release." },
  { title: "Inclusion Bodies & Stored Materials", content: "Glycogen/Starch: Carbon & energy. Volutin: Polymerized inorganic phosphate. Sulfur granules: Sulfur. Cyanophycin: Nitrogen. Carboxysomes: CO₂-fixation enzymes. PHB: Carbon/energy polymer. Magnetosomes: Magnetic iron oxide/sulfide for geomagnetic orientation." }
];

// ==========================================
// 3. نظام الدخول + تحويل العربي للإنجليزي + الترتيب + ربط JSONBin.io
// ==========================================
const LEADERBOARD_STORAGE_KEY = "bacteriology_quest_leaderboard_v1";

const PINNED_FIRST_PLACE = {
  id: "pinned-seif-hesham",
  username: "Seif Hesham",
  collegeId: "20250001",
  score: 100,
  isPinnedFirst: true
};

const ARABIC_TO_ENGLISH_MAP = {
  "ا": "a", "أ": "a", "إ": "i", "آ": "aa", "ب": "b", "ت": "t", "ث": "th",
  "ج": "g", "ح": "h", "خ": "kh", "د": "d", "ذ": "dh", "ر": "r", "ز": "z",
  "س": "s", "ش": "sh", "ص": "s", "ض": "d", "ط": "t", "ظ": "z", "ع": "a",
  "غ": "gh", "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n",
  "ه": "h", "ة": "a", "و": "w", "ؤ": "w", "ي": "y", "ى": "a", "ئ": "y",
  "ء": "", "ﻻ": "la", "لا": "la"
};

let cloudEntriesCache = [];

function isJsonBinConfigured() {
  return (
    JSONBIN_BIN_ID &&
    !JSONBIN_BIN_ID.includes("YOUR_BIN_ID") &&
    JSONBIN_API_KEY &&
    !JSONBIN_API_KEY.includes("YOUR_MASTER_OR_ACCESS_KEY")
  );
}

function transliterateToEnglish(input) {
  let converted = "";
  for (const ch of input) {
    if (ARABIC_TO_ENGLISH_MAP[ch] !== undefined) {
      converted += ARABIC_TO_ENGLISH_MAP[ch];
    } else {
      converted += ch;
    }
  }
  const cleaned = converted.replace(/\s+/g, " ").trim();
  return cleaned
    .split(" ")
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(entry => !entry.isPinnedFirst) : [];
  } catch {
    return [];
  }
}

function saveLeaderboard(entries) {
  localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(entries));
}

function extractPlayersFromRecord(record) {
  if (Array.isArray(record)) {
    return record.filter(entry => entry && !entry.isPinnedFirst && entry.collegeId);
  }
  if (record && typeof record === "object" && Array.isArray(record.players)) {
    return record.players.filter(entry => entry && !entry.isPinnedFirst && entry.collegeId);
  }
  return [];
}

async function fetchCloudLeaderboard() {
  if (!isJsonBinConfigured()) {
    return loadLeaderboard();
  }
  try {
    const res = await fetch(`${JSONBIN_URL}/latest`, {
      headers: {
        "X-Master-Key": JSONBIN_API_KEY
      }
    });
    if (!res.ok) return loadLeaderboard();
    const data = await res.json();
    const list = extractPlayersFromRecord(data && data.record);
    cloudEntriesCache = list;
    saveLeaderboard(list);
    return list;
  } catch {
    return cloudEntriesCache.length ? cloudEntriesCache : loadLeaderboard();
  }
}

async function upsertCloudPlayer(playerEntry) {
  const localList = loadLeaderboard();
  const idx = localList.findIndex(p => p.collegeId === playerEntry.collegeId);
  if (idx !== -1) {
    localList[idx].username = playerEntry.username;
    if (typeof playerEntry.score === "number" && playerEntry.score > localList[idx].score) {
      localList[idx].score = playerEntry.score;
    }
  } else {
    localList.push({
      id: playerEntry.collegeId,
      username: playerEntry.username,
      collegeId: playerEntry.collegeId,
      score: typeof playerEntry.score === "number" ? playerEntry.score : 0
    });
  }
  saveLeaderboard(localList);

  if (!isJsonBinConfigured()) {
    return;
  }

  try {
    const currentCloud = await fetchCloudLeaderboard();
    const existingIdx = currentCloud.findIndex(p => p.collegeId === playerEntry.collegeId);

    if (existingIdx !== -1) {
      currentCloud[existingIdx].username = playerEntry.username;
      if (typeof playerEntry.score === "number") {
        currentCloud[existingIdx].score = Math.max(
          Number(currentCloud[existingIdx].score) || 0,
          playerEntry.score
        );
      }
      currentCloud[existingIdx].updatedAt = Date.now();
    } else {
      currentCloud.push({
        id: playerEntry.collegeId,
        username: playerEntry.username,
        collegeId: playerEntry.collegeId,
        score: typeof playerEntry.score === "number" ? playerEntry.score : 0,
        updatedAt: Date.now()
      });
    }

    cloudEntriesCache = currentCloud;
    saveLeaderboard(currentCloud);

    await fetch(JSONBIN_URL, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": JSONBIN_API_KEY
      },
      body: JSON.stringify({ players: currentCloud })
    });
  } catch {
    // يحتفظ بالنسخة المحلية في حال انقطاع الاتصال
  }
}

function getSortedLeaderboard() {
  const others = cloudEntriesCache.length ? [...cloudEntriesCache] : loadLeaderboard();
  others.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.username.localeCompare(b.username, "en", { sensitivity: "base" });
  });
  return [PINNED_FIRST_PLACE, ...others];
}

function renderLeaderboard() {
  const tbody = document.getElementById("leaderboard-body");
  if (!tbody) return;
  const rows = getSortedLeaderboard();
  tbody.innerHTML = "";

  rows.forEach((item, index) => {
    const tr = document.createElement("tr");
    if (index === 0) tr.classList.add("top-one");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.username}</td>
      <td>${item.collegeId}</td>
      <td>${item.score}%</td>
    `;
    tbody.appendChild(tr);
  });
}

async function recordPlayerScore(finalPercent) {
  if (!currentPlayer) return;
  await upsertCloudPlayer({
    username: currentPlayer.username,
    collegeId: currentPlayer.collegeId,
    score: finalPercent
  });
  await fetchCloudLeaderboard();
  renderLeaderboard();
}

// ==========================================
// 4. منطق اللعبة والتفاعل
// ==========================================
let currentPlayer = null;
let currentStage = null;
let currentQIndex = 0;
let score = 0;
let answeredCount = 0;
let bacteriaEnergy = 1;

const loginScreen = document.getElementById("login-screen");
const menuScreen = document.getElementById("menu-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const vaultScreen = document.getElementById("vault-screen");

const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

window.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("username-input").value = "";
  document.getElementById("college-id-input").value = "";
  await fetchCloudLeaderboard();
  renderLeaderboard();
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const rawName = document.getElementById("username-input").value.trim();
  const rawId = document.getElementById("college-id-input").value.trim();
  const idRegex = /^2025\d{4}$/;

  if (!rawName) {
    loginError.textContent = "Login Error: Please enter a valid username.";
    loginError.classList.remove("hidden");
    return;
  }

  if (!idRegex.test(rawId)) {
    loginError.textContent = "Login Error: College ID must start with 2025 followed by exactly 4 digits.";
    loginError.classList.remove("hidden");
    return;
  }

  loginError.classList.add("hidden");
  const englishUsername = transliterateToEnglish(rawName);
  currentPlayer = { username: englishUsername, collegeId: rawId };
  document.getElementById("player-hud").textContent = englishUsername;

  await upsertCloudPlayer({
    username: englishUsername,
    collegeId: rawId
  });
  await fetchCloudLeaderboard();
  renderLeaderboard();

  loginScreen.classList.add("hidden");
  menuScreen.classList.remove("hidden");
});

document.getElementById("switch-user-btn").addEventListener("click", () => {
  currentPlayer = null;
  document.getElementById("player-hud").textContent = "Guest";
  document.getElementById("username-input").value = "";
  document.getElementById("college-id-input").value = "";
  loginError.classList.add("hidden");
  menuScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  vaultScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
});

function initStages() {
  const grid = document.getElementById("stages-grid");
  grid.innerHTML = "";

  const allQuestions = STAGES_DATA.flatMap(s => s.questions);
  const fullExamStage = {
    id: "boss_all",
    title: "🔥 ULTIMATE MARATHON (All 171 Qs)",
    desc: "Every single T/F and MCQ across all PDFs combined!",
    questions: allQuestions
  };

  [...STAGES_DATA, fullExamStage].forEach(stage => {
    const card = document.createElement("div");
    card.className = "stage-card";
    card.innerHTML = `
      <h3>${stage.title}</h3>
      <p>${stage.desc}</p>
      <span class="stage-badge">${stage.questions.length} Questions • 85% Goal</span>
    `;
    card.onclick = () => startStage(stage);
    grid.appendChild(card);
  });
}

function startStage(stage) {
  currentStage = stage;
  currentQIndex = 0;
  score = 0;
  answeredCount = 0;
  bacteriaEnergy = 1;

  updateHUD();

  menuScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  vaultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  loadQuestion();
}

function loadQuestion() {
  const qObj = currentStage.questions[currentQIndex];
  document.getElementById("q-counter").textContent = `Question ${currentQIndex + 1} of ${currentStage.questions.length}`;
  document.getElementById("q-type").textContent = qObj.type === "T/F" ? "TRUE / FALSE" : "MULTIPLE CHOICE";
  document.getElementById("question-text").textContent = qObj.q;

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";
  document.getElementById("feedback-box").classList.add("hidden");

  qObj.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = qObj.type === "MCQ" ? `${String.fromCharCode(65 + idx)}. ${opt}` : opt;
    btn.onclick = () => handleAnswer(idx, btn);
    optionsContainer.appendChild(btn);
  });
}

function handleAnswer(selectedIdx, selectedBtn) {
  const qObj = currentStage.questions[currentQIndex];
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach(b => b.disabled = true);

  answeredCount++;
  const feedbackBox = document.getElementById("feedback-box");
  const feedbackText = document.getElementById("feedback-text");

  if (selectedIdx === qObj.ans) {
    score++;
    bacteriaEnergy = Math.min(bacteriaEnergy + 0.15, 3.8);
    selectedBtn.classList.add("correct");
    feedbackBox.style.borderLeftColor = "var(--neon-green)";
    feedbackText.innerHTML = `<strong style="color:var(--neon-green)">✔ Correct!</strong> ${qObj.exp}`;
  } else {
    selectedBtn.classList.add("wrong");
    allBtns[qObj.ans].classList.add("correct");
    feedbackBox.style.borderLeftColor = "var(--neon-red)";
    feedbackText.innerHTML = `<strong style="color:var(--neon-red)">✖ Wrong!</strong> ${qObj.exp}`;
  }

  updateHUD();
  feedbackBox.classList.remove("hidden");
}

function updateHUD() {
  const total = currentStage ? currentStage.questions.length : 0;
  const accuracy = answeredCount === 0 ? 0 : Math.round((score / answeredCount) * 100);
  const progressPercent = total === 0 ? 0 : Math.round((score / total) * 100);

  document.getElementById("score-display").textContent = `${score} / ${total}`;
  document.getElementById("accuracy-display").textContent = `${accuracy}%`;
  document.getElementById("progress-fill").style.width = `${progressPercent}%`;
}

document.getElementById("next-btn").onclick = () => {
  currentQIndex++;
  if (currentQIndex < currentStage.questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
};

async function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = currentStage.questions.length;
  const wrong = total - score;
  const percent = Math.round((score / total) * 100);
  const won = percent >= 85;

  await recordPlayerScore(percent);

  document.getElementById("final-correct").textContent = score;
  document.getElementById("final-wrong").textContent = wrong;
  document.getElementById("final-percent").textContent = `${percent}%`;

  const icon = document.getElementById("result-icon");
  const title = document.getElementById("result-title");
  const sub = document.getElementById("result-subtitle");

  if (won) {
    icon.textContent = "🏆";
    title.textContent = "VICTORY! LAB MASTERED";
    title.style.color = "var(--neon-green)";
    sub.textContent = `Awesome! You scored ${percent}% (Target: 85%). The bacterial culture is fully stabilized!`;
  } else {
    icon.textContent = "☣️";
    title.textContent = "CONTAINMENT BREACH (TRY AGAIN)";
    title.style.color = "var(--neon-red)";
    sub.textContent = `You scored ${percent}%. You need at least 85% to win this stage.`;
  }
}

document.getElementById("retry-btn").onclick = () => startStage(currentStage);
document.getElementById("home-btn").onclick = async () => {
  resultScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  menuScreen.classList.remove("hidden");
  document.getElementById("progress-fill").style.width = "0%";
  await fetchCloudLeaderboard();
  renderLeaderboard();
};

// ==========================================
// 5. خزنة الإجابات النموذجية
// ==========================================
function renderVault(filter = "") {
  const container = document.getElementById("vault-content");
  container.innerHTML = "";
  MODEL_VAULT.filter(item =>
    item.title.toLowerCase().includes(filter.toLowerCase()) ||
    item.content.toLowerCase().includes(filter.toLowerCase())
  ).forEach(item => {
    const div = document.createElement("div");
    div.className = "vault-item";
    div.innerHTML = `<h4>${item.title}</h4><p>${item.content}</p>`;
    container.appendChild(div);
  });
}

document.getElementById("open-vault-btn").onclick = () => {
  menuScreen.classList.add("hidden");
  vaultScreen.classList.remove("hidden");
  renderVault();
};

document.getElementById("close-vault-btn").onclick = () => {
  vaultScreen.classList.add("hidden");
  menuScreen.classList.remove("hidden");
};

document.getElementById("vault-search").oninput = (e) => renderVault(e.target.value);

// ==========================================
// 6. خلفية المختبر المتحركة (Live Microscope Lab Animation)
// ==========================================
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
const microbes = [];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function drawCapsuleShape(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(x + r, y + h);
  ctx.arc(x + r, y + r, r, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.closePath();
}

class Microbe {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 1.4;
    this.vy = (Math.random() - 0.5) * 1.4;
    this.length = 26 + Math.random() * 28;
    this.radius = 6 + Math.random() * 5;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = (Math.random() - 0.5) * 0.025;
    this.phase = Math.random() * Math.PI * 2;
    this.isCyan = Math.random() > 0.45;
  }

  update() {
    this.x += this.vx * bacteriaEnergy;
    this.y += this.vy * bacteriaEnergy;
    this.angle += this.spin * bacteriaEnergy;

    if (this.x < -60) this.x = width + 60;
    if (this.x > width + 60) this.x = -60;
    if (this.y < -60) this.y = height + 60;
    if (this.y > height + 60) this.y = -60;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    const strokeCol = this.isCyan ? "rgba(0, 243, 255, 0.32)" : "rgba(0, 255, 136, 0.28)";
    const fillCol = this.isCyan ? "rgba(0, 243, 255, 0.12)" : "rgba(0, 255, 136, 0.11)";

    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 1.8;
    const wave = Math.sin(Date.now() * 0.006 + this.phase) * 9;
    ctx.beginPath();
    ctx.moveTo(-this.length / 2, 0);
    ctx.quadraticCurveTo(-this.length / 2 - 16, wave, -this.length / 2 - 32, -wave * 0.5);
    ctx.stroke();

    ctx.fillStyle = fillCol;
    ctx.strokeStyle = strokeCol;
    drawCapsuleShape(ctx, -this.length / 2, -this.radius, this.length, this.radius * 2, this.radius);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = strokeCol;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 0.42, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

for (let i = 0; i < 35; i++) {
  microbes.push(new Microbe());
}

function drawLabGrid() {
  const step = 60;
  ctx.strokeStyle = "rgba(0, 243, 255, 0.045)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x < width; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let y = 0; y < height; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();
}

function animateLab() {
  ctx.clearRect(0, 0, width, height);
  drawLabGrid();
  for (let i = 0; i < microbes.length; i++) {
    microbes[i].update();
    microbes[i].draw();
  }
  requestAnimationFrame(animateLab);
}

initStages();
renderLeaderboard();
animateLab();