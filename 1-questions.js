/* PART 1: ELEMENTS & POWDER IDENTIFICATION */
const elementsQuizData = [
 {
  "q": "In a glycerin mount, which powder shows compound starch with a central cleft hilum and large clusters of calcium oxalate?",
  "image": null,
  "opts": [
   "Rhubarb rhizome",
   "Ginger rhizome",
   "Liquorice root and stolons",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Rhubarb: compound starch with a central cleft hilum and large clusters of Ca oxalate."
 },
 {
  "q": "This element is present in the powder of:",
  "image": "img/el_rhubarb_cluster.png",
  "opts": [
   "Rhubarb rhizome",
   "Ginger rhizome",
   "Liquorice root and stolons",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Large clusters of calcium oxalate are characteristic of rhubarb."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_liq_sheath.png",
  "opts": [
   "Crystal sheath",
   "Septate pericyclic fibre",
   "Oleoresin cell",
   "Sclereid"
  ],
  "correct": 0,
  "hint": "Liquorice (KOH mount): fibres surrounded by prism crystals of Ca oxalate form the crystal sheath."
 },
 {
  "q": "This element is characteristic of the powder of:",
  "image": "img/el_ginger_fiber.png",
  "opts": [
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Liquorice root and stolons",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Septate pericyclic fibre, KOH mount of ginger."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_ginger_starch.png",
  "opts": [
   "Sac-shaped starch granules",
   "Compound starch granules with a central cleft hilum",
   "Simple starch granules with a slit-shaped hilum",
   "Large clusters of calcium oxalate"
  ],
  "correct": 0,
  "hint": "Ginger powder (glycerin mount): sac-shaped starch, mostly simple, with a small point hilum at the narrower end."
 },
 {
  "q": "This element is present in the powder of:",
  "image": "img/el_xylem_reticulate.png",
  "opts": [
   "Ginger and rhubarb rhizomes",
   "Liquorice root and stolons only",
   "Ginger and liquorice",
   "Rhubarb and liquorice"
  ],
  "correct": 0,
  "hint": "Non-lignified reticulated xylem vessels appear in both ginger and rhubarb (KOH mount). Liquorice has lignified bordered pitted vessels instead."
 },
 {
  "q": "Element number 3 is:",
  "image": "img/el_rauwolfia.png",
  "opts": [
   "Lignified cork",
   "Non-lignified balloon-shaped pericyclic fibre",
   "Conglomerate calcium oxalate",
   "Oleoresin cells"
  ],
  "correct": 0,
  "hint": "Element 3 of Rauwolfia is lignified cork."
 },
 {
  "q": "This element is present in the powder of:",
  "image": "img/el_liq_cork.png",
  "opts": [
   "Liquorice root and stolons",
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Cork cells, lignified bordered pitted vessels and crystal sheath are the KOH-mount elements of liquorice."
 },
 {
  "q": "Element number 2 is:",
  "image": "img/el_rauwolfia.png",
  "opts": [
   "Non-lignified balloon-shaped pericyclic fibre",
   "Lignified cork",
   "Conglomerate calcium oxalate",
   "Septate pericyclic fibre of ginger"
  ],
  "correct": 0,
  "hint": "Element 2 of Rauwolfia is a non-lignified balloon-shaped pericyclic fibre."
 },
 {
  "q": "In a glycerin mount, which powder shows sac-shaped starch with no calcium oxalate and no sclereids?",
  "image": null,
  "opts": [
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Liquorice root and stolons",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Ginger: calcium oxalate and sclereids are absent. Starch is sac-shaped (staminaceous)."
 },
 {
  "q": "In Borntrager's test, a positive result appears as:",
  "image": null,
  "opts": [
   "Rose red colour in the aqueous alkaline layer",
   "Red colour in the organic layer",
   "Permanent froth",
   "Orange colour"
  ],
  "correct": 0,
  "hint": "Borntrager's test: rose red colour in the aqueous alkaline layer."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_liq_cork.png",
  "opts": [
   "Cork cells",
   "Oleoresin cells",
   "Sclereids",
   "Crystal sheath"
  ],
  "correct": 0,
  "hint": "Cork cells are seen in the KOH mount of liquorice powder."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_liq_prism.png",
  "opts": [
   "Prism crystals of calcium oxalate",
   "Large clusters of calcium oxalate",
   "Conglomerate calcium oxalate",
   "Sclereids"
  ],
  "correct": 0,
  "hint": "Liquorice (glycerin mount): prism crystals of Ca oxalate, no sclereids."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_ginger_fiber.png",
  "opts": [
   "Septate pericyclic fibre",
   "Phloem fibre with a crystal sheath",
   "Sclereid",
   "Oleoresin cell"
  ],
  "correct": 0,
  "hint": "Septate pericyclic fibres are seen in the KOH mount of ginger."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_rhubarb_starch.png",
  "opts": [
   "Compound starch granules with a distinct central cleft hilum",
   "Sac-shaped simple starch granules",
   "Simple starch granules with a slit-shaped hilum",
   "Large clusters of calcium oxalate"
  ],
  "correct": 0,
  "hint": "Rhubarb: starch granules are mainly compound, with a distinct central hilum in the form of a cleft."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_rhubarb_cluster.png",
  "opts": [
   "Large cluster of calcium oxalate",
   "Prism crystals of calcium oxalate",
   "Crystal sheath",
   "Sac-shaped starch granules"
  ],
  "correct": 0,
  "hint": "Rhubarb: large clusters of Ca oxalate, seen in both glycerin and KOH mounts."
 },
 {
  "q": "Which powder gives a red colour with Sudan III because of its volatile oil?",
  "image": null,
  "opts": [
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Liquorice root and stolons",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Ginger: volatile oil + Sudan III = red colour."
 },
 {
  "q": "Element number 1 is:",
  "image": "img/el_rauwolfia.png",
  "opts": [
   "Conglomerate calcium oxalate",
   "Lignified cork",
   "Non-lignified balloon-shaped pericyclic fibre",
   "Large cluster of calcium oxalate"
  ],
  "correct": 0,
  "hint": "Element 1 of Rauwolfia is conglomerate calcium oxalate."
 },
 {
  "q": "Rhubarb powder gives a red colour with:",
  "image": null,
  "opts": [
   "KOH",
   "Sudan III",
   "80% H2SO4",
   "Froth test"
  ],
  "correct": 0,
  "hint": "Rhubarb chemical test: powder + KOH = red colour."
 },
 {
  "q": "This element is present in the powder of:",
  "image": "img/el_liq_starch.png",
  "opts": [
   "Liquorice root and stolons",
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Mainly simple starch with a slit-shaped hilum is characteristic of liquorice."
 },
 {
  "q": "The hilum of these starch granules is:",
  "image": "img/el_ginger_starch.png",
  "opts": [
   "Small and point-like, at the narrower end",
   "Distinct, central, in the form of a cleft",
   "Slit-shaped",
   "Absent, the granules are all compound"
  ],
  "correct": 0,
  "hint": "Ginger starch: mostly simple, small point hilum situated at the narrower end."
 },
 {
  "q": "This element is present in the powder of:",
  "image": "img/el_ginger_starch.png",
  "opts": [
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Liquorice root and stolons",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Sac-shaped (staminaceous) starch is the characteristic starch of ginger. Calcium oxalate and sclereids are absent."
 },
 {
  "q": "Adding conc. HNO3 to the T.S. of Rauwolfia gives:",
  "image": null,
  "opts": [
   "Red coloration in the medullary rays",
   "Orange colour in the cork",
   "Permanent froth",
   "Red colour in the pith only"
  ],
  "correct": 0,
  "hint": "Rauwolfia: conc. HNO3 on the T.S. gives red coloration in medullary rays."
 },
 {
  "q": "This element is present in the powder of:",
  "image": "img/el_liq_prism.png",
  "opts": [
   "Liquorice root and stolons",
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Prism crystals of Ca oxalate with no sclereids: liquorice."
 },
 {
  "q": "Liquorice powder gives an orange colour with:",
  "image": null,
  "opts": [
   "80% w/v sulphuric acid",
   "Sudan III",
   "KOH",
   "Conc. HNO3"
  ],
  "correct": 0,
  "hint": "Liquorice chemical test: powder + 80% H2SO4 = orange colour."
 },
 {
  "q": "This element is present in the powder of:",
  "image": "img/el_rhubarb_starch.png",
  "opts": [
   "Rhubarb rhizome",
   "Ginger rhizome",
   "Liquorice root and stolons",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Mainly compound starch with a central cleft hilum is characteristic of rhubarb."
 },
 {
  "q": "The elements 1, 2 and 3 are characteristic of:",
  "image": "img/el_rauwolfia.png",
  "opts": [
   "Rauwolfia root and rhizome",
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Liquorice root and stolons"
  ],
  "correct": 0,
  "hint": "Rauwolfia: 1 conglomerate Ca oxalate, 2 non-lignified balloon-shaped pericyclic fibre, 3 lignified cork."
 },
 {
  "q": "A violet red colour appears when reserpine is treated with:",
  "image": null,
  "opts": [
   "Vanillin solution in acetic acid",
   "Sudan III",
   "80% sulphuric acid",
   "Ammonia solution"
  ],
  "correct": 0,
  "hint": "Rauwolfia: reserpine + vanillin in acetic acid = violet red colour."
 },
 {
  "q": "The type of calcium oxalate in this powder is:",
  "image": "img/el_rhubarb_cluster.png",
  "opts": [
   "Large clusters",
   "Prisms",
   "Needle-shaped raphides",
   "Microsphenoidal sand"
  ],
  "correct": 0,
  "hint": "Rhubarb: large clusters of Ca oxalate."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_liq_starch.png",
  "opts": [
   "Simple starch granules with a slit-shaped hilum",
   "Compound starch granules with a central cleft hilum",
   "Sac-shaped starch granules",
   "Starch granules with a point hilum at the narrower end"
  ],
  "correct": 0,
  "hint": "Liquorice starch granules are mainly simple with a slit-shaped hilum."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_ginger_oleo.png",
  "opts": [
   "Oleoresin cell",
   "Cork cell",
   "Crystal sheath",
   "Sclereid"
  ],
  "correct": 0,
  "hint": "Oleoresin cells are seen in the KOH mount of ginger powder."
 },
 {
  "q": "The volatile oil in this element gives a red colour with:",
  "image": "img/el_ginger_oleo.png",
  "opts": [
   "Sudan III",
   "80% H2SO4",
   "KOH",
   "Conc. HNO3"
  ],
  "correct": 0,
  "hint": "Ginger chemical test: volatile oil + Sudan III = red colour."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_liq_xylem.png",
  "opts": [
   "Lignified bordered pitted xylem vessel",
   "Non-lignified reticulated xylem vessel",
   "Septate pericyclic fibre",
   "Cork cells"
  ],
  "correct": 0,
  "hint": "Liquorice (KOH mount): lignified bordered pitted xylem vessel."
 },
 {
  "q": "The characteristic cork of Rauwolfia is:",
  "image": "img/el_rauwolfia.png",
  "opts": [
   "Lignified",
   "Non-lignified",
   "Absent",
   "Replaced by a crystal sheath"
  ],
  "correct": 0,
  "hint": "Element 3 is lignified cork. The pericyclic fibre (2) is non-lignified and balloon-shaped."
 },
 {
  "q": "The crystal sheath is formed of fibres accompanied by:",
  "image": "img/el_liq_sheath.png",
  "opts": [
   "Prism crystals of calcium oxalate",
   "Large clusters of calcium oxalate",
   "Oleoresin cells",
   "Starch granules"
  ],
  "correct": 0,
  "hint": "In liquorice, phloem fibres are surrounded by prism crystals of Ca oxalate, which is why it is called the crystal sheath."
 },
 {
  "q": "In a glycerin mount, which powder shows no sclereids, prism crystals of calcium oxalate and simple starch with a slit-shaped hilum?",
  "image": null,
  "opts": [
   "Liquorice root and stolons",
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Liquorice: no sclereids, prisms of Ca oxalate, simple starch with a slit hilum."
 },
 {
  "q": "Borntrager's test is used to detect:",
  "image": null,
  "opts": [
   "Free anthraquinones",
   "Volatile oil",
   "Saponins",
   "Reserpine"
  ],
  "correct": 0,
  "hint": "Borntrager's test: free anthraquinones. Extract the powder with an organic solvent (DCM), filter, shake with NH4OH or KOH."
 },
 {
  "q": "This element is present in the powder of:",
  "image": "img/el_liq_xylem.png",
  "opts": [
   "Liquorice root and stolons",
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "Lignified bordered pitted xylem vessels are seen in the KOH mount of liquorice."
 },
 {
  "q": "Shaking liquorice powder with water gives:",
  "image": null,
  "opts": [
   "Permanent froth",
   "Red colour",
   "Orange colour",
   "Violet colour"
  ],
  "correct": 0,
  "hint": "Froth test: powder shaken with water gives a permanent froth (saponins)."
 },
 {
  "q": "The element shown is:",
  "image": "img/el_xylem_reticulate.png",
  "opts": [
   "Non-lignified reticulated xylem vessels",
   "Lignified bordered pitted xylem vessels",
   "Septate pericyclic fibre",
   "Cork cells"
  ],
  "correct": 0,
  "hint": "Non-lignified reticulated xylem vessels are seen in the KOH mount of ginger and rhubarb."
 }
];

/* PART 2: T.S */
const tsQuizData = [
 {
  "q": "This T.S. is of:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Liquorice stolon",
   "Liquorice root",
   "Ginger rhizome",
   "Rhubarb rhizome"
  ],
  "correct": 0,
  "hint": "Detailed T.S. in liquorice stolon: pericyclic fibres and a pith are present."
 },
 {
  "q": "This T.S. is of:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Rhubarb rhizome",
   "Ginger rhizome",
   "Liquorice root and stolons",
   "Rauwolfia root and rhizome"
  ],
  "correct": 0,
  "hint": "T.S. of rhubarb rhizome: star spots in the periphery of the pith."
 },
 {
  "q": "This T.S. is of:",
  "image": "img/ts_ginger_whole.png",
  "opts": [
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Liquorice stolon",
   "Rauwolfia rhizome"
  ],
  "correct": 0,
  "hint": "T.S. of ginger rhizome: monocot, with oleoresin cells in the cortex."
 },
 {
  "q": "The type of calcium oxalate in this T.S. is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Prisms",
   "Large clusters",
   "Conglomerate",
   "Raphides"
  ],
  "correct": 0,
  "hint": "Liquorice has prism crystals of Ca oxalate."
 },
 {
  "q": "The yellow content in the medullary rays gives ......... with alkali.",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Red colour",
   "Orange colour",
   "Violet colour",
   "Permanent froth"
  ],
  "correct": 0,
  "hint": "Rhubarb: yellow content (anthraquinones) + KOH = red colour."
 },
 {
  "q": "Stolons are characterized by the presence of ......... and ........., while they are absent in roots.",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Pericycle and pith",
   "Phloem and cambium",
   "Cork and phelloderm",
   "Xylem vessels and medullary rays"
  ],
  "correct": 0,
  "hint": "Stolons have pericycle and pith, absent in liquorice roots."
 },
 {
  "q": "Structure number 2 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Phelloderm",
   "Phloem fibres",
   "Ca oxalate crystals",
   "Pith"
  ],
  "correct": 0,
  "hint": "2 is phelloderm (the layer just inside the cork)."
 },
 {
  "q": "Structure number 3 is:",
  "image": "img/ts_ginger_diagram.png",
  "opts": [
   "Endodermis",
   "Stele",
   "Cortex",
   "Oleoresin cell"
  ],
  "correct": 0,
  "hint": "3 is the endodermis with a ring of small vascular bundles."
 },
 {
  "q": "Structure number 1 is:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Phloem",
   "Cambium",
   "Xylem vessels",
   "Yellow contents"
  ],
  "correct": 0,
  "hint": "1 is the phloem."
 },
 {
  "q": "Structure number 4 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Ca oxalate crystals",
   "Phloem fibres",
   "Xylem fibres",
   "Pericyclic fibres"
  ],
  "correct": 0,
  "hint": "4 is ca oxalate crystals (prism crystals of Ca oxalate)."
 },
 {
  "q": "Structure number 4 is:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Yellow contents in the medullary rays",
   "Xylem vessels",
   "Phloem",
   "Cambium"
  ],
  "correct": 0,
  "hint": "4 is the yellow content in the medullary rays."
 },
 {
  "q": "Structure number 1 is:",
  "image": "img/ts_ginger_diagram.png",
  "opts": [
   "Cortex",
   "Stele",
   "Endodermis",
   "Pith"
  ],
  "correct": 0,
  "hint": "1 marks the cortex, outside the endodermis."
 },
 {
  "q": "Structure number 7 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Xylem fibres",
   "Medullary rays",
   "Ca oxalate crystals",
   "Cork"
  ],
  "correct": 0,
  "hint": "7 is xylem fibres."
 },
 {
  "q": "Structure number 1 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Cork",
   "Xylem vessels",
   "Pith",
   "Ca oxalate crystals"
  ],
  "correct": 0,
  "hint": "1 is cork (the outermost layer of the stolon)."
 },
 {
  "q": "The vascular bundle type in the star spots is:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Amphivasal",
   "Collateral",
   "Amphicribal",
   "Radial"
  ],
  "correct": 0,
  "hint": "Per the sheet: amphivasal vascular bundle, central phloem surrounded by xylem."
 },
 {
  "q": "Is this plant monocot or dicot?",
  "image": "img/ts_ginger_whole.png",
  "opts": [
   "Monocot",
   "Dicot",
   "Gymnosperm",
   "Both"
  ],
  "correct": 0,
  "hint": "Ginger rhizome is a monocot: scattered vascular bundles, no cambium."
 },
 {
  "q": "Structure number 8 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Xylem vessels",
   "Pith",
   "Pericyclic fibres",
   "Medullary rays"
  ],
  "correct": 0,
  "hint": "8 is xylem vessels."
 },
 {
  "q": "Structure number 9 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Pith",
   "Ca oxalate crystals",
   "Cork",
   "Medullary rays"
  ],
  "correct": 0,
  "hint": "9 is the pith (the central part, present in stolons but absent in roots)."
 },
 {
  "q": "Structure number 5 is:",
  "image": "img/ts_ginger_diagram.png",
  "opts": [
   "Vascular bundle",
   "Oleoresin cell",
   "Endodermis",
   "Cortex"
  ],
  "correct": 0,
  "hint": "5 is a vascular bundle in the stele."
 },
 {
  "q": "This T.S. diagram is of:",
  "image": "img/ts_ginger_diagram.png",
  "opts": [
   "Ginger rhizome",
   "Rhubarb rhizome",
   "Liquorice root",
   "Rauwolfia root"
  ],
  "correct": 0,
  "hint": "T.S. diagram of ginger rhizome (monocot)."
 },
 {
  "q": "Structure number 1 is:",
  "image": "img/ts_ginger_whole.png",
  "opts": [
   "Oleoresin cell",
   "Vascular bundle",
   "Endodermis",
   "Cork"
  ],
  "correct": 0,
  "hint": "1 is an oleoresin cell (o.c.)."
 },
 {
  "q": "Structure number 2 is:",
  "image": "img/ts_ginger_diagram.png",
  "opts": [
   "Oleoresin cells",
   "Vascular bundles",
   "Endodermis",
   "Cork cells"
  ],
  "correct": 0,
  "hint": "2 points to the oleoresin cells in the cortex."
 },
 {
  "q": "Structure number 3 is:",
  "image": "img/ts_ginger_whole.png",
  "opts": [
   "Endodermis",
   "Vascular bundle",
   "Oleoresin cell",
   "Cork"
  ],
  "correct": 0,
  "hint": "3 is the endodermis (endo.)."
 },
 {
  "q": "Structure number 6 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Medullary rays",
   "Phelloderm",
   "Xylem fibres",
   "Ca oxalate crystals"
  ],
  "correct": 0,
  "hint": "6 is medullary rays."
 },
 {
  "q": "The characteristic feature in the pith of this organ is:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Star spots in the periphery of the pith",
   "Oleoresin cells",
   "Crystal sheath",
   "Ring of small vascular bundles"
  ],
  "correct": 0,
  "hint": "Rhubarb rhizome shows star spots in the periphery of the pith."
 },
 {
  "q": "What is the secretory structure in this T.S.?",
  "image": "img/ts_ginger_whole.png",
  "opts": [
   "Oleoresin cells",
   "Schizogenous oil canals",
   "Latex tubes",
   "Glandular hairs"
  ],
  "correct": 0,
  "hint": "Ginger has oleoresin cells in the cortex and stele."
 },
 {
  "q": "Structure number 3 is:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Xylem vessels",
   "Phloem",
   "Cambium",
   "Yellow contents"
  ],
  "correct": 0,
  "hint": "3 is the xylem vessels."
 },
 {
  "q": "Structure number 2 is:",
  "image": "img/ts_ginger_whole.png",
  "opts": [
   "Vascular bundle",
   "Oleoresin cell",
   "Endodermis",
   "Pith"
  ],
  "correct": 0,
  "hint": "2 is a vascular bundle (v.b.)."
 },
 {
  "q": "Structure number 4 is:",
  "image": "img/ts_ginger_diagram.png",
  "opts": [
   "Stele",
   "Cortex",
   "Endodermis",
   "Cork"
  ],
  "correct": 0,
  "hint": "4 is the stele, inside the endodermis."
 },
 {
  "q": "This organ is a:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Rhizome",
   "Root",
   "Stolon",
   "Leaf"
  ],
  "correct": 0,
  "hint": "Rhubarb is a rhizome."
 },
 {
  "q": "Structure number 5 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Phloem fibres",
   "Medullary rays",
   "Pericyclic fibres",
   "Ca oxalate crystals"
  ],
  "correct": 0,
  "hint": "5 is phloem fibres (crystal sheath)."
 },
 {
  "q": "This organ is a:",
  "image": "img/ts_ginger_whole.png",
  "opts": [
   "Rhizome",
   "Root",
   "Stolon",
   "Leaf"
  ],
  "correct": 0,
  "hint": "Ginger is a rhizome."
 },
 {
  "q": "The type of calcium oxalate in this organ is:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Large clusters",
   "Prisms",
   "Conglomerate",
   "Raphides"
  ],
  "correct": 0,
  "hint": "Rhubarb has large clusters of calcium oxalate."
 },
 {
  "q": "This organ is a:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Stolon",
   "Root",
   "Rhizome",
   "Leaf"
  ],
  "correct": 0,
  "hint": "Stolons have pericycle and pith. Roots do not."
 },
 {
  "q": "Structure number 2 is:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Cambium",
   "Phloem",
   "Xylem vessels",
   "Yellow contents"
  ],
  "correct": 0,
  "hint": "2 is the cambium."
 },
 {
  "q": "Structure number 3 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Pericyclic fibres",
   "Pith",
   "Medullary rays",
   "Ca oxalate crystals"
  ],
  "correct": 0,
  "hint": "3 is pericyclic fibres."
 },
 {
  "q": "The chemical test for this plant is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "80% H2SO4 gives an orange colour",
   "KOH gives a red colour",
   "Sudan III gives a red colour",
   "Conc. HNO3 gives red medullary rays"
  ],
  "correct": 0,
  "hint": "Liquorice: 80% w/v H2SO4 gives an orange colour. Froth test gives a permanent froth."
 }
];

/* =========================================================================
   PART 3: QUESTION CHAINS
   A chain is one drawing followed by the questions the doctor asks on it,
   in her order: what the element is -> which plant's powder -> its chemical
   test; or what the T.S. is -> each numbered place -> its chemical test.
   ========================================================================= */
function _el(i) { return JSON.parse(JSON.stringify(elementsQuizData[i])); }
function _ts(i) { return JSON.parse(JSON.stringify(tsQuizData[i])); }

const elementsChains = [
 {
  "id": "rhubarb_cluster",
  "name": "Rhubarb - calcium oxalate clusters",
  "image": "img/el_rhubarb_cluster.png",
  "steps": [
   _el(15)  /* The element shown is: */,
   _el(28)  /* The type of calcium oxalate in this powder is: */,
   _el(1)  /* This element is present in the powder of: */,
   _el(18)  /* Rhubarb powder gives a red colour with: */
  ]
 },
 {
  "id": "rhubarb_starch",
  "name": "Rhubarb - compound starch",
  "image": "img/el_rhubarb_starch.png",
  "steps": [
   _el(14)  /* The element shown is: */,
   _el(25)  /* This element is present in the powder of: */,
   _el(18)  /* Rhubarb powder gives a red colour with: */
  ]
 },
 {
  "id": "liq_sheath",
  "name": "Liquorice - crystal sheath",
  "image": "img/el_liq_sheath.png",
  "steps": [
   _el(2)  /* The element shown is: */,
   _el(34)  /* The crystal sheath is formed of fibres accompanied by: */,
   {
    "q": "This element is present in the powder of:",
    "image": null,
    "opts": [
     "Liquorice root and stolons",
     "Ginger rhizome",
     "Rhubarb rhizome",
     "Rauwolfia root and rhizome"
    ],
    "correct": 0,
    "hint": "Liquorice (KOH mount): fibres surrounded by prism crystals of Ca oxalate form the crystal sheath."
   },
   _el(24)  /* Liquorice powder gives an orange colour with: */
  ]
 },
 {
  "id": "liq_prism",
  "name": "Liquorice - prism crystals",
  "image": "img/el_liq_prism.png",
  "steps": [
   _el(12)  /* The element shown is: */,
   _el(23)  /* This element is present in the powder of: */,
   _el(24)  /* Liquorice powder gives an orange colour with: */
  ]
 },
 {
  "id": "liq_cork",
  "name": "Liquorice - cork cells",
  "image": "img/el_liq_cork.png",
  "steps": [
   _el(11)  /* The element shown is: */,
   _el(7)  /* This element is present in the powder of: */,
   _el(24)  /* Liquorice powder gives an orange colour with: */
  ]
 },
 {
  "id": "liq_starch",
  "name": "Liquorice - simple starch",
  "image": "img/el_liq_starch.png",
  "steps": [
   _el(29)  /* The element shown is: */,
   _el(19)  /* This element is present in the powder of: */,
   _el(24)  /* Liquorice powder gives an orange colour with: */
  ]
 },
 {
  "id": "liq_xylem",
  "name": "Liquorice - bordered pitted vessel",
  "image": "img/el_liq_xylem.png",
  "steps": [
   _el(32)  /* The element shown is: */,
   _el(37)  /* This element is present in the powder of: */,
   _el(24)  /* Liquorice powder gives an orange colour with: */
  ]
 },
 {
  "id": "ginger_starch",
  "name": "Ginger - sac-shaped starch",
  "image": "img/el_ginger_starch.png",
  "steps": [
   _el(4)  /* The element shown is: */,
   _el(20)  /* The hilum of these starch granules is: */,
   _el(21)  /* This element is present in the powder of: */,
   {
    "q": "Ginger powder gives a red colour with:",
    "image": null,
    "opts": [
     "Sudan III",
     "KOH",
     "80% w/v sulphuric acid",
     "Conc. HNO3"
    ],
    "correct": 0,
    "hint": "Ginger chemical test: volatile oil + Sudan III = red colour."
   }
  ]
 },
 {
  "id": "ginger_fiber",
  "name": "Ginger - septate pericyclic fibre",
  "image": "img/el_ginger_fiber.png",
  "steps": [
   _el(13)  /* The element shown is: */,
   _el(3)  /* This element is characteristic of the powder of: */,
   {
    "q": "Ginger powder gives a red colour with:",
    "image": null,
    "opts": [
     "Sudan III",
     "KOH",
     "80% w/v sulphuric acid",
     "Conc. HNO3"
    ],
    "correct": 0,
    "hint": "Ginger chemical test: volatile oil + Sudan III = red colour."
   }
  ]
 },
 {
  "id": "ginger_oleo",
  "name": "Ginger - oleoresin cell",
  "image": "img/el_ginger_oleo.png",
  "steps": [
   _el(30)  /* The element shown is: */,
   {
    "q": "This element is present in the powder of:",
    "image": null,
    "opts": [
     "Ginger rhizome",
     "Rhubarb rhizome",
     "Liquorice root and stolons",
     "Rauwolfia root and rhizome"
    ],
    "correct": 0,
    "hint": "Oleoresin cells are seen in the KOH mount of ginger powder."
   },
   _el(31)  /* The volatile oil in this element gives a red colour with: */
  ]
 },
 {
  "id": "xylem_reticulate",
  "name": "Reticulated xylem vessels - ginger and rhubarb",
  "image": "img/el_xylem_reticulate.png",
  "steps": [
   _el(39)  /* The element shown is: */,
   _el(5)  /* This element is present in the powder of: */
  ]
 },
 {
  "id": "rauwolfia",
  "name": "Rauwolfia - elements 1, 2 and 3",
  "image": "img/el_rauwolfia.png",
  "steps": [
   _el(17)  /* Element number 1 is: */,
   _el(8)  /* Element number 2 is: */,
   _el(6)  /* Element number 3 is: */,
   _el(33)  /* The characteristic cork of Rauwolfia is: */,
   _el(26)  /* The elements 1, 2 and 3 are characteristic of: */,
   _el(27)  /* A violet red colour appears when reserpine is treated with: */,
   _el(22)  /* Adding conc. HNO3 to the T.S. of Rauwolfia gives: */
  ]
 },
 {
  "id": "spot_diagnosis",
  "name": "Identify the powder from its elements",
  "image": null,
  "steps": [
   _el(0)  /* In a glycerin mount, which powder shows compound starch with a central cleft hilum and large clusters of calcium oxalate? */,
   _el(9)  /* In a glycerin mount, which powder shows sac-shaped starch with no calcium oxalate and no sclereids? */,
   _el(35)  /* In a glycerin mount, which powder shows no sclereids, prism crystals of calcium oxalate and simple starch with a slit-shaped hilum? */
  ]
 },
 {
  "id": "colour_tests",
  "name": "Colour tests",
  "image": null,
  "steps": [
   _el(16)  /* Which powder gives a red colour with Sudan III because of its volatile oil? */,
   _el(38)  /* Shaking liquorice powder with water gives: */,
   _el(10)  /* In Borntrager's test, a positive result appears as: */,
   _el(36)  /* Borntrager's test is used to detect: */
  ]
 },
];

const tsChains = [
 {
  "id": "liq_stolon",
  "name": "Liquorice stolon - T.S.",
  "image": "img/ts_liq_stolon.png",
  "steps": [
   _ts(0)  /* This T.S. is of: */,
   _ts(33)  /* This organ is a: */,
   _ts(5)  /* Stolons are characterized by the presence of ......... and ........., while they are absent in roots. */,
   _ts(13)  /* Structure number 1 is: */,
   _ts(6)  /* Structure number 2 is: */,
   _ts(35)  /* Structure number 3 is: */,
   _ts(9)  /* Structure number 4 is: */,
   _ts(30)  /* Structure number 5 is: */,
   _ts(23)  /* Structure number 6 is: */,
   _ts(12)  /* Structure number 7 is: */,
   _ts(16)  /* Structure number 8 is: */,
   _ts(17)  /* Structure number 9 is: */,
   _ts(3)  /* The type of calcium oxalate in this T.S. is: */,
   _ts(36)  /* The chemical test for this plant is: */
  ]
 },
 {
  "id": "rhubarb",
  "name": "Rhubarb rhizome - T.S.",
  "image": "img/ts_rhubarb.png",
  "steps": [
   _ts(1)  /* This T.S. is of: */,
   _ts(29)  /* This organ is a: */,
   _ts(24)  /* The characteristic feature in the pith of this organ is: */,
   _ts(14)  /* The vascular bundle type in the star spots is: */,
   _ts(8)  /* Structure number 1 is: */,
   _ts(34)  /* Structure number 2 is: */,
   _ts(26)  /* Structure number 3 is: */,
   _ts(10)  /* Structure number 4 is: */,
   _ts(32)  /* The type of calcium oxalate in this organ is: */,
   _ts(4)  /* The yellow content in the medullary rays gives ......... with alkali. */,
   _el(18)  /* Rhubarb powder gives a red colour with: */
  ]
 },
 {
  "id": "ginger_whole",
  "name": "Ginger rhizome - whole T.S.",
  "image": "img/ts_ginger_whole.png",
  "steps": [
   _ts(2)  /* This T.S. is of: */,
   _ts(31)  /* This organ is a: */,
   _ts(15)  /* Is this plant monocot or dicot? */,
   _ts(25)  /* What is the secretory structure in this T.S.? */,
   _ts(20)  /* Structure number 1 is: */,
   _ts(27)  /* Structure number 2 is: */,
   _ts(22)  /* Structure number 3 is: */,
   {
    "q": "Ginger powder gives a red colour with:",
    "image": null,
    "opts": [
     "Sudan III",
     "KOH",
     "80% w/v sulphuric acid",
     "Conc. HNO3"
    ],
    "correct": 0,
    "hint": "Ginger chemical test: volatile oil + Sudan III = red colour."
   }
  ]
 },
 {
  "id": "ginger_diagram",
  "name": "Ginger rhizome - T.S. diagram",
  "image": "img/ts_ginger_diagram.png",
  "steps": [
   _ts(19)  /* This T.S. diagram is of: */,
   _ts(11)  /* Structure number 1 is: */,
   _ts(21)  /* Structure number 2 is: */,
   _ts(7)  /* Structure number 3 is: */,
   _ts(28)  /* Structure number 4 is: */,
   _ts(18)  /* Structure number 5 is: */,
   {
    "q": "Ginger powder gives a red colour with:",
    "image": null,
    "opts": [
     "Sudan III",
     "KOH",
     "80% w/v sulphuric acid",
     "Conc. HNO3"
    ],
    "correct": 0,
    "hint": "Ginger chemical test: volatile oil + Sudan III = red colour."
   }
  ]
 },
];
