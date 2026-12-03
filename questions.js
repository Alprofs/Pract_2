/* PART 1: ELEMENTS & POWDER IDENTIFICATION */
const elementsQuizData = [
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
  "q": "The element shown is:",
  "image": "img/el_ginger_starch.png",
  "opts": [
   "Sac-shaped (staminaceous) starch granules",
   "Compound starch granules with a central cleft hilum",
   "Simple starch granules with a slit-shaped hilum",
   "Large clusters of calcium oxalate"
  ],
  "correct": 0,
  "hint": "Ginger powder (glycerin mount): sac-shaped starch, mostly simple, with a small point hilum at the narrower end."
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
  "image": "img/el_rhubarb_starch.png",
  "opts": [
   "Compound starch granules with a distinct central cleft hilum",
   "Sac-shaped simple starch granules",
   "Simple starch granules with a slit-shaped hilum",
   "Large clusters of calcium oxalate"
  ],
  "correct": 0,
  "hint": "Rhubarb: starch granules are mainly compound, with a distinct central hilum in the form of a cleft."
 }
];

/* PART 2: T.S */
const tsQuizData = [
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
  "q": "The vascular bundle type in the star spots is:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "Amphivasal (central phloem surrounded by xylem)",
   "Collateral",
   "Amphicribal (central xylem surrounded by phloem)",
   "Radial"
  ],
  "correct": 0,
  "hint": "Per the sheet: amphivasal vascular bundle, central phloem surrounded by xylem."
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
   "Phloem fibres (crystal sheath)",
   "Pericyclic fibres",
   "Medullary rays"
  ],
  "correct": 0,
  "hint": "7 is xylem fibres."
 },
 {
  "q": "Structures 1, 2, 3 and 4 are:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "1 Cork, 2 Phelloderm, 3 Pericyclic fibres, 4 Ca oxalate crystals",
   "1 Phelloderm, 2 Cork, 3 Pericyclic fibres, 4 Ca oxalate crystals",
   "1 Pericyclic fibres, 2 Ca oxalate crystals, 3 Cork, 4 Phelloderm",
   "1 Cork, 2 Phelloderm, 3 Ca oxalate crystals, 4 Pericyclic fibres"
  ],
  "correct": 0,
  "hint": "Liquorice stolon, outer region: cork, phelloderm, pericyclic fibres, Ca oxalate crystals."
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
  "q": "Structures 5, 6, 7, 8 and 9 are:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "5 Phloem fibres (crystal sheath), 6 Medullary rays, 7 Xylem fibres, 8 Xylem vessels, 9 Pith",
   "5 Phloem fibres (crystal sheath), 6 Xylem fibres, 7 Pith, 8 Xylem vessels, 9 Medullary rays",
   "5 Xylem fibres, 6 Medullary rays, 7 Phloem fibres (crystal sheath), 8 Xylem vessels, 9 Pith",
   "5 Pith, 6 Medullary rays, 7 Xylem vessels, 8 Xylem fibres, 9 Phloem fibres (crystal sheath)"
  ],
  "correct": 0,
  "hint": "Liquorice stolon, inner region: phloem fibres (crystal sheath), medullary rays, xylem fibres, xylem vessels, pith."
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
  "q": "Structure number 2 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Phelloderm",
   "Cork",
   "Phloem fibres (crystal sheath)",
   "Pith"
  ],
  "correct": 0,
  "hint": "2 is phelloderm (the layer just inside the cork)."
 },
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
  "q": "Structure number 3 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Pericyclic fibres",
   "Xylem fibres",
   "Ca oxalate crystals",
   "Phelloderm"
  ],
  "correct": 0,
  "hint": "3 is pericyclic fibres."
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
  "q": "Structure number 1 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Cork",
   "Xylem fibres",
   "Phelloderm",
   "Medullary rays"
  ],
  "correct": 0,
  "hint": "1 is cork (the outermost layer of the stolon)."
 },
 {
  "q": "Structure number 3 is:",
  "image": "img/ts_ginger_diagram.png",
  "opts": [
   "Endodermis, a ring of small vascular bundles",
   "Stele",
   "Cortex",
   "Oleoresin cell"
  ],
  "correct": 0,
  "hint": "3 is the endodermis with a ring of small vascular bundles."
 },
 {
  "q": "Structures 1, 2, 3 and 4 are:",
  "image": "img/ts_rhubarb.png",
  "opts": [
   "1 Phloem, 2 Cambium, 3 Xylem vessels, 4 Yellow contents",
   "1 Xylem vessels, 2 Cambium, 3 Phloem, 4 Yellow contents",
   "1 Cambium, 2 Xylem vessels, 3 Phloem, 4 Yellow contents",
   "1 Phloem, 2 Cambium, 3 Yellow contents, 4 Xylem vessels"
  ],
  "correct": 0,
  "hint": "Rhubarb: phloem, cambium, xylem vessels, and yellow contents in the medullary rays."
 },
 {
  "q": "Structure number 5 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Phloem fibres (crystal sheath)",
   "Pith",
   "Xylem vessels",
   "Medullary rays"
  ],
  "correct": 0,
  "hint": "5 is phloem fibres (crystal sheath)."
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
  "q": "Structures 1, 2 and 3 are:",
  "image": "img/ts_ginger_whole.png",
  "opts": [
   "1 Oleoresin cell, 2 Vascular bundle, 3 Endodermis",
   "1 Vascular bundle, 2 Oleoresin cell, 3 Endodermis",
   "1 Endodermis, 2 Vascular bundle, 3 Oleoresin cell",
   "1 Oleoresin cell, 2 Endodermis, 3 Vascular bundle"
  ],
  "correct": 0,
  "hint": "In the whole T.S. of ginger rhizome the endodermis separates the cortex from the stele."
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
  "q": "Structure number 9 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Pith",
   "Xylem fibres",
   "Pericyclic fibres",
   "Cork"
  ],
  "correct": 0,
  "hint": "9 is the pith (the central part, present in stolons but absent in roots)."
 },
 {
  "q": "Structure number 4 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Ca oxalate crystals",
   "Xylem vessels",
   "Medullary rays",
   "Pith"
  ],
  "correct": 0,
  "hint": "4 is ca oxalate crystals (prism crystals of Ca oxalate)."
 },
 {
  "q": "Structures 1, 2, 3, 4 and 5 are:",
  "image": "img/ts_ginger_diagram.png",
  "opts": [
   "1 Cortex, 2 Oleoresin cells, 3 Endodermis, 4 Stele, 5 Vascular bundle",
   "1 Vascular bundle, 2 Oleoresin cells, 3 Endodermis, 4 Cortex, 5 Stele",
   "1 Oleoresin cells, 2 Cortex, 3 Endodermis, 4 Stele, 5 Vascular bundle",
   "1 Stele, 2 Oleoresin cells, 3 Endodermis, 4 Cortex, 5 Vascular bundle"
  ],
  "correct": 0,
  "hint": "Ginger diagram: cortex, oleoresin cells, endodermis (ring of small vascular bundles), stele, vascular bundle."
 },
 {
  "q": "Structure number 6 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Medullary rays",
   "Ca oxalate crystals",
   "Xylem vessels",
   "Phloem fibres (crystal sheath)"
  ],
  "correct": 0,
  "hint": "6 is medullary rays."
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
  "q": "Structure number 8 is:",
  "image": "img/ts_liq_stolon.png",
  "opts": [
   "Xylem vessels",
   "Cork",
   "Xylem fibres",
   "Medullary rays"
  ],
  "correct": 0,
  "hint": "8 is xylem vessels."
 }
];
