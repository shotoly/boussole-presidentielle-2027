Base de données programmatique de l'élection présidentielle française de 2027 : corpus sourcé des 12 candidats déclarés (au 13 décembre 2026)
Cette base documentaire recense les prises de position publiques des douze personnalités politiques retenues au 13 décembre 2026, conformément au protocole méthodologique interne (`docs/protocole-methodologique.md`). Chaque position est évaluée sur une échelle ordinale à cinq modalités (-2 : tout à fait opposé ; -1 : plutôt opposé ; 0 : position nuancée, conditionnelle, intermédiaire ou rejet symétrique ; +1 : plutôt favorable ; +2 : tout à fait favorable), complétée par la valeur `null` (NON DOCUMENTÉ) lorsqu'aucune prise de position vérifiable n'établit l'engagement du candidat dans la fenêtre temporelle retenue (`≥ 2022-01`). Dans le corpus structuré V3.1 (`src/data/questions.json` et `src/data/positions.json`), la matrice complète porte sur **100 questions atomiques × 12 candidats = 1 200 paires**, dont **927 positions documentées** (**79,8 %**) et **273 positions non documentées (`null`)**.
Le corpus mobilise des programmes officiels de campagne, livrets thématiques, propositions parlementaires, comptes rendus institutionnels et médias parlementaires de référence (*Public Sénat*, *LCP – Assemblée nationale*), à l'exclusion stricte de tout comparateur électoral tiers, quiz en ligne, antenne fédérale locale (`fedeXX.*`) ou pétition militante isolée (`/petition/`). L'état des données intègre les séquences politiques structurantes de l'automne 2026 : la ratification de l'accord de coalition entre La France insoumise et Les Écologistes autour de Jean-Luc Mélenchon début décembre 20261, l'entrée en campagne de Dominique de Villepin le 20 novembre 2026 autour de 258 propositions2, la présentation des chiffrages budgétaires et retraites de Marine Le Pen en octobre et novembre 20264, ainsi que la compétition programmatique au sein du bloc central et de la droite entre Gabriel Attal, Édouard Philippe, David Lisnard et Bruno Retailleau6.
Sur le plan analytique, le codage atomique met en évidence quatre lignes de fracture majeures qui redessinent l'espace politique français fin 2026. Premièrement, l'introduction d'un pilier de retraite par capitalisation devient majoritaire dans l'offre électorale (7 candidats sur 12 à +2), ralliant non seulement le centre et la droite libérale mais aussi Dominique de Villepin, Marine Le Pen et Éric Zemmour, face au front du refus composé de la gauche et de Nicolas Dupont-Aignan4. Deuxièmement, la relance nucléaire (EPR2/SMR) réunit neuf candidats à +2 (incluant Fabien Roussel), isolant le pôle antinucléaire porté par la coalition LFI–Les Écologistes (-2), tandis que Raphaël Glucksmann réserve encore son arbitrage sur de nouveaux réacteurs (0)12. Troisièmement, le rejet des Zones à Faibles Émissions (ZFE) agrège une coalition transversale atypique allant de Lutte ouvrière, LFI et du PCF jusqu'à Nouvelle Énergie, LR, DLF, le RN et Reconquête15. Quatrièmement, la question euro-atlantique et ukrainienne fracture profondément tant la gauche — opposant le fédéralisme pro-ukrainien de Raphaël Glucksmann au non-alignement de Jean-Luc Mélenchon et Fabien Roussel — que les droites, entre l'atlantisme assumé d'Édouard Philippe, Gabriel Attal ou Bruno Retailleau, l'équilibrisme de Marine Le Pen et la rupture prônée par Nicolas Dupont-Aignan19.
  

Note méthodologique sur les règles de codage
L'application rigoureuse du protocole de codage documenté appelle trois précisions d'interprétation pour les axes comportant plusieurs composantes (les 100 questions du corpus V3 étant scindées en énoncés strictement atomiques). Lorsqu'un candidat adhère pleinement à la mesure, il reçoit le score maximal (+2). Lorsqu'il valide l'objectif directeur tout en formulant une réserve ou un périmètre conditionnel explicite, il est codé +1 (ou -1 en sens inverse). Enfin, lorsqu'un candidat adopte une position d'équilibre ou un rejet symétrique hors-système des deux pôles (à l'image de Nathalie Arthaud sur les propositions 2 et 3 relatives à l'ISF et à la taxe Zucman, où son rejet par dépassement révolutionnaire vers l'expropriation du grand capital26 est codé +2 en type `radical_supersede`, tandis que les arbitrages transversaux ou délégations locales sans direction axiale conservent le score 0 en type `conditional_or_local`). Aucun vote ancien antérieur à 2022 ou position d'allié n'est extrapolé sans réaffirmation récente (`null` / NON DOCUMENTÉ).
Axe 1 : Salaires, fiscalité et finances publiques (Propositions 1 à 4)
Proposition 1 : Porter le SMIC à au moins 1 600 € nets par mois.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	+2
	Exige dans sa brochure de campagne de mai 2026 et en meeting à Nîmes en novembre 2026 un salaire minimum d'au moins 2 200 € nets par mois indexé sur la hausse réelle des prix28.
	Brochure de campagne Lutte ouvrière (mai 2026) — https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	Propose dans L'Avenir en commun actualisé et son Plan pauvreté de novembre 2026 d'augmenter immédiatement le SMIC à 1 700 € nets mensuels avec indexation généralisée sur l'inflation30.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2/
	Fabien Roussel (PCF)
	+2
	Propose de porter le SMIC à 2 200 € bruts par mois (soit une hausse d'environ 333 € par rapport aux 1 867 € bruts en vigueur depuis le 1er juin 2026, portant mécaniquement le salaire net au-dessus de 1 700 €) et de rétablir l'échelle mobile des salaires33.
	Site officiel Fabien Roussel 2027 — https://www.fabienroussel2027.fr/pages/7HZjytpL7f7QxpXnHWl7xL/smic-a-2-200-eur-brut-par-mois
	Raphaël Glucksmann (Place publique)
	+2
	Propose de porter le salaire minimum à 1 700 € nets mensuels avant impôt dès le 1er septembre 2027 en combinant une hausse du SMIC brut (à 2 040,65 €) et une baisse dégressive de la CSG35.
	Simulateur officiel Glucksmann 2027 — https://monsalaire.glucks2027.fr/
	Dominique de Villepin (La France humaniste)
	-1
	Écarte les hausses discrétionnaires du SMIC (jugées responsables de l'aplatissement de l'échelle des salaires) au profit d'une bascule des cotisations vers une CSG universelle procurant +100 € nets au niveau du SMIC et du transfert de sa revalorisation aux partenaires sociaux37.
	Projet économique La France humaniste — https://lafrancehumaniste.fr/programme/economie.html
	Gabriel Attal (Renaissance)
	-1
	Refuse un relèvement administratif du coût du SMIC (qualifié de « piège » devenu un « plafond ») et propose un « droit au brut » réduisant les cotisations salariales (+250 € nets au salaire médian) sans surcoût pour l'employeur afin d'aider les salariés à sortir du SMIC41.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/mesures/droit-au-brut
	Édouard Philippe (Horizons)
	-2
	Juge « illusoire de répondre aux difficultés sociales par une hausse du Smic » dans un contexte de faible croissance et propose plutôt de permettre le passage par accord d'entreprise à 37 heures défiscalisées (+1 000 € nets par an au SMIC)44.
	Site officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/actualites/au-20-heures-de-tf1-edouard-philippe-defend-le-travail-la-responsabilite-et-l
	David Lisnard (Nouvelle Énergie)
	-1
	Refuse d'alourdir le coût du travail par décret et propose d'augmenter les salaires nets (« cotiser moins pour gagner plus », +250 € nets au revenu médian) par une baisse massive des charges financée par 200 milliards d'euros d'économies publiques47.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/comment-david-lisnard-veut-il-augmenter-les-salaires-sans-augmenter-le-cout-du-travail/
	Bruno Retailleau (LR)
	-2
	Dénonce la « smicardisation de la société française » et écarte toute hausse administrative du SMIC au profit d'une baisse des cotisations associée à 30 minutes de travail supplémentaire par jour49.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/il-y-a-une-smicardisation-de-la-societe-francaise-alerte-bruno-retailleau
	Nicolas Dupont-Aignan (DLF)
	-1
	Privilégie une hausse de 8 % du salaire net (équivalent d'un 13e mois) jusqu'à 3 SMIC financée par la baisse des charges sociales salariales et patronales, sans relèvement administratif du SMIC brut afin de ne pas peser sur le coût du travail51.
	Chiffrage officiel Debout la France — https://www.debout-la-france.fr/wp-content/uploads/2022/07/Le-chiffrage-du-projet_VFIN.pdf
	Marine Le Pen (RN)
	null
	NON DOCUMENTÉ — Bien que Marine Le Pen formule des propositions sur le pouvoir d'achat et les salaires jusqu'à 3 SMIC53, aucune déclaration primaire vérifiable au 13 décembre 2026 ne documente une position explicite sur le relèvement du SMIC à 1 600 € nets.
	NON DOCUMENTÉ
	Éric Zemmour (Reconquête)
	-1
	Écarte une hausse du SMIC brut pesant sur les entreprises et propose d'accorder l'équivalent d'un 13e mois aux travailleurs modestes par la suppression de la CSG sur les revenus d'activité, financée par la fin des aides sociales aux étrangers55.
	Site officiel Reconquête (13 décembre 2026) — https://www.parti-reconquete.fr/
	Proposition 2 : Instaurer un impôt sur les très hauts patrimoines (type ISF ou taxe > 100 M€) — hors droits de succession.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	0
	Rejette la logique réformiste de l'ISF ou de la taxe Zucman sur les patrimoines supérieurs à 100 M€ — jugée illusoire et bien en deçà des plus de 200 milliards de subventions versées au grand capital —, préconisant non de taxer la grande bourgeoisie mais de l'exproprier sans indemnité ni rachat26.
	Revue Lutte de classe / Portail Lutte ouvrière — https://www.lutte-ouvriere.org/mensuel/article/isf-taxe-zucman-lutte-contre-grand-capital-faux-semblants-188025.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	Propose le rétablissement et le renforcement de l'ISF incluant un volet climatique ainsi que l'introduction d'une garantie d'impôt de 2 % sur le patrimoine des centimillionnaires (> 100 M€, dite taxe Zucman)30.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2/
	Fabien Roussel (PCF)
	+2
	Propose le rétablissement et l'accentuation de l'Impôt de Solidarité sur la Fortune (ISF) pour exiger une juste contribution des grandes fortunes au financement des services publics54.
	Lettre ouverte de campagne de Fabien Roussel (décembre 2026) — https://www.fabienroussel2027.fr/document/5LP5YG4kr2A5zyd9e3JQtm/lettre-rn-fabienroussel-bat.pdf
	Raphaël Glucksmann (Place publique)
	+2
	Propose dans Acte 1 un « effort fiscal nouveau » ciblé directement sur les très hauts patrimoines et un rééquilibrage de la fiscalité entre travail et capital afin de lutter contre l'optimisation fiscale des plus fortunés20.
	Projet Place publique – Acte 1 — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
	Dominique de Villepin (La France humaniste)
	+2
	Propose dans sa réforme fiscale (« Neuf impôts ») la création d'un « impôt unique sur le patrimoine des 1 % » les plus fortunés, applicable dès le seuil de 2,2 millions d'euros2.
	Projet économique La France humaniste — https://lafrancehumaniste.fr/programme/economie.html
	Gabriel Attal (Renaissance)
	-2
	S'engage à n'augmenter ni créer aucun impôt pendant cinq ans via une loi de stabilité fiscale décennale garantissant également le maintien du pacte Dutreil62.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/mesures/aucune-hausse-impots
	Édouard Philippe (Horizons)
	-2
	Fixe comme engagement cardinal de son programme financier de « ne créer aucun nouvel impôt pendant cinq ans » et de redresser les comptes exclusivement par la maîtrise des dépenses64.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/comptes-publics
	David Lisnard (Nouvelle Énergie)
	-2
	Rejette catégoriquement l'ISF et la taxe Zucman — qualifiée d'« habits neufs du vieux collectivisme » — en soutenant que l'ISF détruisait davantage de capital et de recettes fiscales qu'il n'en rapportait65.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/taxe-zucman-ou-les-habits-neufs-du-vieux-collectivisme/
	Bruno Retailleau (LR)
	-2
	Dénonce la « folie fiscale » et la « chasse à ceux qui réussissent », rejetant toute hausse d'impôt ou taxation accrue des hauts patrimoines comme inacceptable pour l'économie française66.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/budget-il-faut-que-letat-puisse-se-serrer-la-ceinture-avant-meme-de-faire-la-poche-des-francais-tacle-bruno-retailleau
	Nicolas Dupont-Aignan (DLF)
	+1
	Dénonce la suppression sans contrepartie de l'ISF sur les actifs financiers (« cadeau de 25 milliards € aux plus fortunés ») et propose de conditionner toute déduction ou exonération d'ISF à des investissements productifs dans les PME françaises69.
	Projet Made in France – Debout la France — https://www.debout-la-france.fr/sites/default/files/nda-mif.pdf
	Marine Le Pen (RN)
	+1
	Qualifie le 16 septembre 2025 de « sottise » le fait de taxer l'immobilier sans taxer la fortune financière et propose de remplacer l'IFI par un Impôt sur la Fortune Financière (IFF), tout en rejetant l'ISF immobilier et les taxations confiscatoires de LFI61.
	Public Sénat — https://www.publicsenat.fr/actualites/economie/limpot-sur-la-fortune-financiere-propose-par-le-rn-une-mesure-pour-faire-plaisir-aux-proprietaires
	Éric Zemmour (Reconquête)
	null
	NON DOCUMENTÉ — Aucune publication primaire officielle de Reconquête ni déclaration vérifiable d'Éric Zemmour dans le corpus au 13 décembre 2026 ne documente une position explicite sur le rétablissement de l'ISF ou d'une taxe sur les patrimoines supérieurs à 100 M€.
	NON DOCUMENTÉ
	Proposition 3 : Réduire la dépense publique d'au moins 100 milliards d'euros sur le quinquennat en baissant le nombre de fonctionnaires.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	S'oppose à toute coupe dans les budgets sociaux et réclame l'embauche immédiate de centaines de milliers d'agents publics dans les hôpitaux, les Ehpad, l'Éducation nationale et les transports28.
	Brochure de campagne Lutte ouvrière (mai 2026) — https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-2
	Rejette les cures d'austérité et propose une expansion massive de l'emploi public (+100 000 soignants hospitaliers, +300 000 dans le médico-social) assortie d'une hausse immédiate de 10 % du point d'indice des fonctionnaires31.
	Programme officiel Mélenchon 2027 – Plan Santé — https://melenchon2027.fr/communiques/plan-sante/
	Fabien Roussel (PCF)
	-2
	Combat les plans d'économies budgétaires (dénonçant notamment les 140 Md€ du RN) et propose un choc d'investissement public incluant le recrutement de 100 000 personnels de santé et de 90 000 enseignants34.
	Site officiel Fabien Roussel 2027 — https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions
	Raphaël Glucksmann (Place publique)
	-2
	Dénonce la politique de rigueur budgétaire imposée aux collectivités et services publics, et propose un plan d'investissement écologique de 200 Md€ sur cinq ans ainsi que la revalorisation indiciaire durable des fonctionnaires20.
	Projet Place publique – Acte 1 — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
	Dominique de Villepin (La France humaniste)
	0
	Vise un retour du déficit public sous 3 % du PIB en 2031 via une loi de finances quinquennale et des économies structurelles (« sans renier nos principes »), mais sans plan de suppression massive de fonctionnaires, plaidant pour le renforcement des services publics de première ligne37.
	Projet économique La France humaniste — https://lafrancehumaniste.fr/programme/economie.html
	Gabriel Attal (Renaissance)
	+2
	Présente un plan de 150 milliards d'euros d'économies sur le quinquennat passant par la suppression de 100 000 postes publics dans l'État et les collectivités (départs volontaires et non-remplacements) et la suppression d'un échelon territorial82.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/thematiques/finances-publiques
	Édouard Philippe (Horizons)
	+2
	Propose près de 150 milliards d'euros d'économies pour ramener le déficit sous 2,5 % du PIB, incluant la réduction de 250 000 postes de fonctionnaires sur le quinquennat (non-remplacement d'un départ à la retraite sur trois dans les fonctions de bureau)64.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/comptes-publics
	David Lisnard (Nouvelle Énergie)
	+2
	Propose 200 milliards d'euros d'économies documentées sur les dépenses publiques (dont 80 Md€ dès la première année), avec baisse de la masse salariale publique (« moins d'agents mieux payés ») et bascule de 450 000 fonctionnaires des bureaux vers le terrain48.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reduire-le-nombre-de-fonctionnaires/
	Bruno Retailleau (LR)
	+2
	S'engage le 12 octobre 2026 sur un plan de 197 milliards d'euros d'économies sur le quinquennat reposant au premier chef sur le non-remplacement à la retraite de 400 000 agents publics et la suppression d'agences d'État6.
	Public Sénat (12 octobre 2026) — https://www.publicsenat.fr/actualites/economie/presidentielle-2027-bruno-retailleau-sengage-sur-un-plan-deconomies-de-pres-de-200-milliards-deuros-sil-est-elu
	Nicolas Dupont-Aignan (DLF)
	0
	Propose des économies ciblées sur les « gaspillages » (fin des subventions aux associations clientélistes pour 10 Md€, éclatement des ARS), mais refuse la « destruction de la fonction publique » nationale et défend le pouvoir d'achat des agents51.
	Projet économique Debout la France — https://www.debout-la-france.fr/projet/economie-travail/
	Marine Le Pen (RN)
	+1
	Présente le 6 octobre 2026 une trajectoire de 140 milliards d'euros d'économies d'ici 2032 ciblant l'immigration, la contribution à l'UE (-9 Md€), les agences d'État (-3,4 Md€) et les collectivités (-8,2 Md€), sans toutefois ériger la baisse massive des effectifs de fonctionnaires en levier central5.
	Public Sénat (6 octobre 2026) — https://www.publicsenat.fr/actualites/politique/140-milliards-deuros-deconomies-dici-2032-leffort-radical-propose-par-marine-le-pen-pour-redresser-les-f
	Éric Zemmour (Reconquête)
	+1
	Vise d'importantes économies budgétaires (65 Md€ annoncés en 2022, couplant la fin des aides aux étrangers et un audit de la Cour des comptes pour supprimer les structures bureaucratiques comme les ARS et leurs 8 000 emplois), tout en recrutant massivement dans le régalien57.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme
	Proposition 4 : Supprimer ou réduire massivement les impôts de production des entreprises (CVAE, C3S, CFE).


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	Condamne tout allègement fiscal patronal, exige la suppression des 270 milliards d'euros d'aides et d'exonérations annuelles aux entreprises et réclame l'alourdissement de l'imposition des grands groupes28.
	Brochure de campagne Lutte ouvrière (mai 2026) — https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-2
	Refuse la suppression des impôts de production et propose de remplacer la CVAE par un nouvel impôt progressif sur les entreprises calculé selon le chiffre d'affaires et l'empreinte écologique globale30.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2/
	Fabien Roussel (PCF)
	-1
	Critique les politiques libérales de baisse des impôts de production et propose au contraire d'accroître la contribution fiscale et sociale des multinationales et des revenus financiers des entreprises34.
	Site officiel Fabien Roussel 2027 — https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions
	Raphaël Glucksmann (Place publique)
	null
	NON DOCUMENTÉ — Bien que le projet de Place publique prévoie une taxation automatique des superprofits des multinationales et la suppression des niches polluantes20, il ne formule aucune position explicite sur la CVAE, la C3S ou la CFE.
	NON DOCUMENTÉ
	Dominique de Villepin (La France humaniste)
	+2
	Inscrit explicitement « l'abolition des impôts de production » dans la Proposition 2 (« L'esprit d'entreprise fortifié ») de son projet économique afin de réindustrialiser la France37.
	Projet économique La France humaniste — https://lafrancehumaniste.fr/programme/economie.html
	Gabriel Attal (Renaissance)
	+2
	S'engage dans sa loi de stabilité fiscale à « mener enfin à terme la suppression de la CVAE, un impôt de production qui pénalise les entreprises françaises face à leurs concurrentes allemandes »62.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/mesures/loi-de-stabilite-fiscale
	Édouard Philippe (Horizons)
	+2
	Propose un « pacte fiscal massif » réduisant de 50 milliards d'euros les impôts de production des entreprises en contrepartie d'une diminution équivalente de 50 milliards d'euros des subventions aux entreprises44.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/entreprises
	David Lisnard (Nouvelle Énergie)
	+2
	Consacre 40 milliards d'euros de ses économies budgétaires à diminuer de moitié les impôts de production, en supprimant prioritairement la C3S et la CVAE ainsi que les impôts de production agricoles48.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-baisser-les-impots/
	Bruno Retailleau (LR)
	+2
	Dénonce dans le livret Produire plus les 95 milliards d'euros d'impôts de production (3,2 % du PIB) comme une anomalie pénalisante et engage 30 milliards d'euros d'allègements fiscaux pour les entreprises6.
	Livret thématique LR Produire plus (février 2026) — https://republicains.fr/wp-content/uploads/2026/02/LR_Produire_Plus_LIVRET.pdf
	Nicolas Dupont-Aignan (DLF)
	+2
	Propose dans ses dix mesures Produire en France de baisser massivement les impôts de production (qu'il souligne être quatre fois supérieurs au niveau allemand) et de créer un crédit d'impôt production pour les bénéfices réinvestis sur le sol national51.
	Projet officiel Debout la France — https://www.debout-la-france.fr/projet/produire-en-france/
	Marine Le Pen (RN)
	+2
	Fixe pour objectif dans son Livret Entreprise et son chiffrage économique de « ramener les impôts de production au niveau moyen européen, dès le premier quinquennat »4.
	Rassemblement National – Livret Entreprise — https://rassemblementnational.fr/documents/WEB-GRN-LIVRET-ENTREPRISE.pdf
	Éric Zemmour (Reconquête)
	+2
	Annonce le 13 décembre 2026 : « Je supprimerai aussi les impôts de production et la CSG sur les revenus d'activité » afin de restaurer la compétitivité productive française55.
	Site officiel Reconquête (13 décembre 2026) — https://www.parti-reconquete.fr/
	Axe 2 : Retraites, solidarités et système de santé (Propositions 5 à 9)
Proposition 5 : Abroger la réforme des retraites de 2023 pour revenir à un départ à 60 ou 62 ans.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	+2
	Refuse tout recul de l'âge de départ et revendique le retour à la retraite à 60 ans à taux plein avec 37,5 annuités de cotisation afin que les travailleurs partent avant d'être usés par l'exploitation28.
	Portail Lutte ouvrière (novembre 2026) — https://www.lutte-ouvriere.org/portail/revue-de-presse/candidate-hors-categorie-nathalie-arthaud-lo-meeting-perpignan-presenter-programme-lutte-210283.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	Maintient comme engagement central de L'Avenir en commun l'abrogation de la retraite à 64 ans et le rétablissement du droit à la retraite à 60 ans à taux plein108.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/synthese-des-contributions/
	Fabien Roussel (PCF)
	+2
	Exige l'abrogation totale de la réforme de 2023 et le retour de la retraite à 60 ans à taux plein, financé par la hausse des salaires et la soumission des revenus financiers des entreprises à cotisation34.
	Site officiel Fabien Roussel 2027 — https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions
	Raphaël Glucksmann (Place publique)
	0
	Salue la suspension de la réforme de 2023 mais écarte un âge légal uniforme à 60 ou 62 ans (« On ne peut pas donner une réponse universelle »), proposant un départ à 60 ans pour les métiers pénibles tandis que les cadres en bonne santé « devront partir plus tard »20.
	Projet Place publique – Acte 1 — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
	Dominique de Villepin (La France humaniste)
	0
	Ne propose ni retour unilatéral à 60/62 ans ni maintien en l'état de la loi de 2023, mais ouvre dès mai 2027 une négociation nationale (commission d'experts et conférence sociale) soumise à référendum avant juin 2028 autour d'un système par points intégrant la pénibilité10.
	Programme La France humaniste — https://lafrancehumaniste.fr/programme/mesures.html
	Gabriel Attal (Renaissance)
	-1
	Refuse un retour aux anciens âges légaux de 60 ou 62 ans et propose de supprimer la notion d'âge légal de départ au profit de la seule durée de cotisation dans une logique d'incitation à travailler davantage112.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/thematiques/travail
	Édouard Philippe (Horizons)
	-2
	Propose de reprendre le calendrier de la réforme de 2023 puis d'amplifier le relèvement pour porter progressivement l'âge légal à 65 ans et la durée de cotisation à 45 ans en moins de dix ans (avec départs anticipés maintenus pour un tiers des assurés)112.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/retraites
	David Lisnard (Nouvelle Énergie)
	-2
	Critique la suspension de la réforme de 2023 et érige le relèvement rapide de l'âge légal de départ à 65 ans en « impératif national urgent » préalable à l'introduction d'une retraite mixte118.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/que-pense-david-lisnard-du-systeme-de-retraite-par-repartition/
	Bruno Retailleau (LR)
	-2
	Qualifie la suspension de la réforme de 2023 de « catastrophique » et de « hold-up social » contre les générations futures, la majorité sénatoriale LR votant le rétablissement de la trajectoire vers 64 ans en novembre 202688.
	Site officiel Les Républicains — https://republicains.fr/actualites/2025/11/24/bruno-retailleau-ce-budget-cest-le-hold-up-du-siecle/
	Nicolas Dupont-Aignan (DLF)
	0
	Après avoir défendu les paramètres de 2010 (62 ans), acte dans son projet économique actualisé pour 2027 une stabilisation intermédiaire : « L'âge de départ à la retraite restera au niveau actuel de 62 ans et 9 mois » issu du gel de la réforme de 202390.
	Projet officiel Debout la France – Économie et Travail — https://www.debout-la-france.fr/projet/economie-travail/
	Marine Le Pen (RN)
	+2
	Présente le 17 novembre 2026 sa réforme programmant l'abrogation de la réforme Borne au 1er janvier 2028 afin de ramener l'âge de départ à 62 ans (et à 60 ans pour les carrières longues)4.
	Public Sénat (17 novembre 2026) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen
	Éric Zemmour (Reconquête)
	-2
	S'oppose à tout abaissement de l'âge légal vers 60 ou 62 ans, ayant soutenu dès 2022 le passage à 64 ans tout en dénonçant l'insoutenabilité structurelle du système par répartition57.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme
	Proposition 6 : Introduire un pilier obligatoire ou incitatif de retraite par capitalisation.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	Rejette toute ouverture à la capitalisation (dénonçant vivement en novembre 2026 le ralliement du RN à la « capitalisation obligatoire ») au nom d'un système solidaire intégralement financé par prélèvement sur les profits capitalistes28.
	Journal Lutte ouvrière (novembre 2026) — https://www.lutte-ouvriere.org/journal/article/rn-retraites-precaires-chomeurs-vises-209964.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-2
	Défend exclusivement la retraite solidaire par répartition financée par la hausse des cotisations sur les hauts salaires et les dividendes, et interdit même au Fonds de réserve pour les retraites d'investir dans les secteurs polluants127.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1/
	Fabien Roussel (PCF)
	-2
	Condamne sans réserve la retraite par capitalisation : « C'est laisser la finance gagner de l'argent sur le dos des retraités et de leurs cotisations »9.
	Discours de Fabien Roussel à l'Université d'été du PCF — https://www.pcf.fr/ue_26_discours_fr
	Raphaël Glucksmann (Place publique)
	-1
	Réaffirme lors du débat du 17 novembre 2026 vouloir « sauver la répartition », revaloriser les petites pensions et mieux couvrir les carrières hachées sous l'égide d'un Haut Conseil du Pilotage des Retraites, sans introduire de pilier de capitalisation dans son projet20.
	Public Sénat (17 novembre 2026) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-pauvrete-pouvoir-dachat-logement-le-pen-melenchon-glucksmann-retailleau-attal-confrontent-leurs-visions-de-la-solidarite-aux-restos
	Dominique de Villepin (La France humaniste)
	+2
	Propose d'instaurer un étage obligatoire de retraite par capitalisation publique à rendement garanti (adossé au « Fonds France » et à un livret universel dès la naissance) investi dans les projets de souveraineté nationale10.
	Programme La France humaniste – Chapitre 16 — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-16.html
	Gabriel Attal (Renaissance)
	+2
	Propose d'élargir la retraite par capitalisation à tous les salariés (en fléchant notamment la moitié de l'intéressement vers l'épargne retraite et l'innovation) et d'ouvrir à chaque nouveau-né un plan d'épargne retraite doté de 1 000 € par l'État131.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/mesures/capitalisation-startups
	Édouard Philippe (Horizons)
	+2
	Propose de compléter la répartition par un fonds collectif obligatoire de capitalisation pour tous les salariés (neutre sur le coût du travail) et un plan d'épargne retraite individuel abondé de 500 € par l'État dès le premier emploi112.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/retraites
	David Lisnard (Nouvelle Énergie)
	+2
	Propose d'instaurer un étage obligatoire de retraite par capitalisation (3 points de cotisation contre 24 en répartition, visant à terme environ 40 % des pensions capitalisées) venant compléter un socle minimal par répartition119.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/david-lisnard-est-il-favorable-a-la-retraite-par-capitalisation/
	Bruno Retailleau (LR)
	+2
	Inscrit explicitement dans le livret Produire plus des Républicains la proposition de « créer un étage de retraite par capitalisation pour tous » en complément du système par répartition103.
	Livret thématique LR Produire plus (février 2026) — https://republicains.fr/wp-content/uploads/2026/02/LR_Produire_Plus_LIVRET.pdf
	Nicolas Dupont-Aignan (DLF)
	-2
	S'oppose au passage à une retraite par capitalisation « pour l'intérêt bien compris des fonds financiers privés » et défend la pérennisation intégrale du régime par répartition grâce à la relance démographique et industrielle11.
	Projet officiel Debout la France – Retraites — https://www.debout-la-france.fr/sites/default/files/resolution-retraites.pdf
	Marine Le Pen (RN)
	+2
	Présente le 17 novembre 2026 la création d'un pilier obligatoire de retraite par capitalisation visant un encours de 900 milliards d'euros en complément du régime par répartition4.
	Public Sénat (17 novembre 2026) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen
	Éric Zemmour (Reconquête)
	+2
	Plaide en campagne avec Sarah Knafo pour l'instauration de la retraite par capitalisation face à un système par répartition qualifié de « catastrophe nationale »125.
	Reconquête — [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
	Proposition 7 : Conditionner le versement du RSA à des heures d'activité obligatoire.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	Dénonce le « travail gratuit » imposé aux allocataires du RSA (« travail des bénéficiaires du RSA pour 7 euros de l'heure ») et exige une augmentation massive et inconditionnelle des allocations indexées sur les prix ainsi que le partage du travail salarié28.
	Portail Lutte ouvrière — https://www.lutte-ouvriere.org/portail/editoriaux/votez-nathalie-arthaud-votez-pour-le-camp-des-travailleurs-249529.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-2
	S'engage à abroger l'obligation des 15 heures d'activité hebdomadaire du RSA, à remplacer le RSA par une « garantie d'autonomie » à 1 337 € par mois et à proposer une garantie d'emploi exclusivement sur la base du volontariat31.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/plans-thematiques/pauvrete/
	Fabien Roussel (PCF)
	-2
	Condamne l'obligation de 15 heures d'activité hebdomadaire comme une traque aux précaires et revendique un accompagnement vers un véritable emploi salarié soutenu par le passage à la semaine de 32 heures138.
	Parti communiste français — https://www.pcf.fr/discours_de_fabien_roussel_journ_e_d_t_du_pcf_malo_les_bains
	Raphaël Glucksmann (Place publique)
	null
	NON DOCUMENTÉ — Bien que Raphaël Glucksmann propose une conférence sociale pour créer un « minimum social unique » ouvert dès 18 ans20, aucune source primaire disponible au 13 décembre 2026 ne documente sa position précise sur le maintien ou l'abrogation des heures d'activité obligatoires.
	NON DOCUMENTÉ
	Dominique de Villepin (La France humaniste)
	null
	NON DOCUMENTÉ — Son programme prévoit une loi-cadre contre la pauvreté et une garantie d'emploi ou de formation pour les jeunes2, sans prise de position primaire documentée sur le conditionnement du RSA à des heures d'activité obligatoires.
	NON DOCUMENTÉ
	Gabriel Attal (Renaissance)
	null
	NON DOCUMENTÉ — Si son programme 2027 entend inscrire une « préférence travail » dans la Constitution et réaliser des économies sur les dépenses sociales141, les extraits primaires publiés ne détaillent pas de disposition spécifique sur les heures d'activité du RSA.
	NON DOCUMENTÉ
	Édouard Philippe (Horizons)
	+1
	Vise une baisse de 30 % du nombre d'allocataires du RSA « en intensifiant le suivi individuel, en améliorant l'insertion dans les métiers en tension et en luttant contre les abus », tout en suspendant automatiquement le RSA des délinquants condamnés64.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/comptes-publics
	David Lisnard (Nouvelle Énergie)
	+1
	Soutient le renforcement des obligations et incitations au retour à l'emploi des allocataires du RSA (son relais sénatorial s'alignant sur l'amendement Retailleau sur le RSA) et propose une allocation sociale unique plafonnée sous le SMIC avec accompagnement local144.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-regrouper-les-aides-sociales-en-une-allocation-unique/
	Bruno Retailleau (LR)
	+2
	Défend le durcissement des conditions d'incitation au travail du RSA (portant un amendement dédié au Sénat accompagné d'une coupe budgétaire de 220 M€ sur le RSA) ainsi que la création d'un compte social unique plafonné à 70 % du SMIC144.
	Public Sénat — https://www.publicsenat.fr/actualites/parlementaire/le-senat-reduit-le-budget-du-rsa-de-220-millions-pour-sadapter-a-une-reforme-finalement-rejetee
	Nicolas Dupont-Aignan (DLF)
	+2
	Propose de longue date de conditionner le versement du RSA à la volonté d'insertion et à l'accomplissement d'heures de service d'intérêt général149.
	Public Sénat — https://www.publicsenat.fr/actualites/emploi/ce-que-lon-sait-de-la-reforme-du-rsa-qui-arrivera-au-parlement-en-juin
	Marine Le Pen (RN)
	null
	NON DOCUMENTÉ — Bien que le groupe sénatorial RN-UDR ait voté contre l'amendement LR sur le RSA au Sénat144, aucune source primaire disponible ne documente la position officielle de Marine Le Pen pour 2027 sur les heures d'activité obligatoires.
	NON DOCUMENTÉ
	Éric Zemmour (Reconquête)
	+2
	Salue explicitement la mise en œuvre par les départements du versement du RSA sous conditions d'activité et propose de plafonner le cumul des aides sociales à 80 % du SMIC56.
	Reconquête — [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
	Proposition 8 : Réguler l'installation des médecins pour lutter contre les déserts médicaux.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	+2
	Souligne que les médecins étant formés grâce à l'argent public, leur installation doit être organisée en fonction des besoins réels des populations et non selon le profit personnel dans les zones favorisées, en parallèle de formations massives152.
	Réponse officielle de Nathalie Arthaud à l'ACCDM — https://www.lutte-ouvriere.org/medias/presentation/fichiers/2022/03/Deserts-medicaux.pdf
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	Inscrit explicitement « la régulation de l'installation des médecins » et le déploiement d'un maillage de centres de santé publics à exercice salarié dans L'Avenir en commun et dans l'accord de coalition avec Les Écologistes59.
	Programme officiel Mélenchon 2027 – Accords de coalition — https://melenchon2027.fr/programme/les-accords-de-coalition/
	Fabien Roussel (PCF)
	null
	NON DOCUMENTÉ — Bien que Fabien Roussel propose un plan de recrutement de 100 000 soignants et d'implantation de médecins dans les territoires sous-dotés155, les extraits primaires disponibles ne précisent pas s'il impose un conventionnement sélectif coercitif aux médecins libéraux.
	NON DOCUMENTÉ
	Raphaël Glucksmann (Place publique)
	null
	NON DOCUMENTÉ — Le document Acte 1 de Place publique annonce un chantier sur la garantie des droits à la santé et déplore la raréfaction des médecins dans les territoires20, sans trancher explicitement la régulation coercitive de l'installation libérale.
	NON DOCUMENTÉ
	Dominique de Villepin (La France humaniste)
	+1
	Prend acte positivement de l'adoption législative récente d'une régulation de l'installation des médecins et propose de garantir l'accès universel aux soins par la création d'équipes territoriales de mission dans le cadre d'un chantier présidentiel2.
	La France humaniste — https://lafrancehumaniste.fr/articles/sante-et-environnement.html
	Gabriel Attal (Renaissance)
	null
	NON DOCUMENTÉ — Gabriel Attal propose de rattacher chaque citoyen selon son lieu de vie à une équipe territoriale de premier recours visant une réponse médicale sous 48 heures159, mais ne documente pas de mesure coercitive sur la liberté d'installation des médecins.
	NON DOCUMENTÉ
	Édouard Philippe (Horizons)
	+1
	Propose de négocier la répartition territoriale avec les médecins (incluant une semaine par an de déploiement de chaque praticien) et, en cas d'échec de la concertation, de conditionner toute nouvelle installation en zone bien dotée au départ d'un confrère21.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/sante
	David Lisnard (Nouvelle Énergie)
	-2
	Rejette toute régulation coercitive (« Réguler la pénurie ne changera rien. Toute mesure coercitive supprime des vocations ») et défend la liberté d'installation assortie d'incitations fiscales et d'un conventionnement tarifaire différencié favorisant les zones sous-denses161.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/le-chef-de-letat-doit-prendre-acte-de-son-echec/
	Bruno Retailleau (LR)
	0
	Soutient via la proposition de loi sénatoriale LR d'avril 2025 le maintien de la liberté d'installation tout en jugeant qu'elle n'est plus « absolue », conditionnant l'installation en zone dense à un exercice à temps partiel dans les déserts médicaux avec tarifs majorés165.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/deserts-medicaux-une-proposition-de-loi-lr-pour-renforcer-loffre-de-soins-dans-les-territoires
	Nicolas Dupont-Aignan (DLF)
	-1
	Écarte la coercition généralisée au profit d'incitations financières (baisse des cotisations Urssaf en zone délaissée, formation de 12 000 médecins par an et bourse d'études volontaire contre cinq ans d'exercice en zone sous-dotée)51.
	Chiffrage et Projet Santé Debout la France — https://www.debout-la-france.fr/projet/sante/
	Marine Le Pen (RN)
	null
	NON DOCUMENTÉ — Si Marine Le Pen inscrit la lutte contre les déserts médicaux dans ses priorités sanitaires168, aucune source primaire disponible au 13 décembre 2026 ne précise sa position actualisée pour ou contre la régulation coercitive de l'installation des médecins.
	NON DOCUMENTÉ
	Éric Zemmour (Reconquête)
	-1
	Attribue les déserts médicaux au numerus clausus et à la bureaucratie plutôt qu'à la liberté d'installation, proposant de supprimer le numerus clausus et les ARS tout en incitant fiscalement au cumul emploi-retraite des médecins retraités55.
	Site officiel Reconquête (13 décembre 2026) — https://www.parti-reconquete.fr/
	Proposition 9 : Augmenter massivement les moyens de l'hôpital public et sortir de la tarification à l'activité (T2A).


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	+2
	Réclame l'application du « quoi qu'il en coûte » pour embaucher des centaines de milliers de soignants à l'hôpital public et condamne dans Lutte ouvrière la T2A qui soumet les soins hospitaliers à la course à la rentabilité28.
	Brochure de campagne Lutte ouvrière (mai 2026) — https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	Propose dans son Plan Santé (novembre 2026) de supprimer l'ONDAM, de recruter 100 000 soignants hospitaliers (+10 % sur le point d'indice) et de « sortir du tout T2A » au profit d'une dotation globale pour le traitement des maladies générales75.
	Plan Santé Mélenchon 2027 (novembre 2026) — https://melenchon2027.fr/wp-content/uploads/2026/11/plan_SANTE_lowres.pdf
	Fabien Roussel (PCF)
	+1
	Propose un vaste plan de développement de l'hôpital public comprenant le recrutement de 100 000 personnels de santé, l'arrêt des fermetures de lits et le remboursement des soins à 100 %, sans toutefois détailler la réforme technique de la T2A dans la synthèse de campagne34.
	Site officiel Fabien Roussel 2027 — https://www.fabienroussel2027.fr/pages/4GXIWJ1tKQath0yOFZVBtj/recrutement-de-100-000-personnels-de-sante
	Raphaël Glucksmann (Place publique)
	+2
	S'engage explicitement dans Acte 1 à réinvestir massivement dans l'hôpital public et à « en finir avec la tarification à l'acte à l'hôpital » au profit d'un financement global, territorial et pluriannuel20.
	Projet Place publique – Acte 1 — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
	Dominique de Villepin (La France humaniste)
	+1
	Propose de « redonner à l'hôpital public son rôle de bouclier sanitaire territorial » et de le débureaucratiser en rendant le pouvoir aux équipes médicales, sans mentionner explicitement l'abrogation de la T2A dans les extraits publiés38.
	Programme La France humaniste — https://lafrancehumaniste.fr/programme/justice-sociale.html
	Gabriel Attal (Renaissance)
	null
	NON DOCUMENTÉ — Ses propositions santé publiées mettent l'accent sur l'assistant médical IA et les équipes de premier recours sous 48 heures dans un cadre global de maîtrise budgétaire84, sans position primaire documentée sur le budget hospitalier ou la T2A.
	NON DOCUMENTÉ
	Édouard Philippe (Horizons)
	0
	Propose d'investir dans la modernisation des hôpitaux tout en rétablissant l'équilibre de l'Assurance maladie sans nouvel impôt (« dépenser mieux »), et lie un tiers du financement des hôpitaux et cliniques à des indicateurs publics de qualité sans supprimer l'ensemble de la T2A160.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/sante
	David Lisnard (Nouvelle Énergie)
	-1
	Estime que la santé absorbe déjà 14 % du PIB mais souffre d'une dérive bureaucratique (un tiers de personnel non soignant à l'hôpital), privilégiant la débureaucratisation, la prévention et la médecine de ville plutôt qu'une hausse massive des crédits hospitaliers161.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-une-reforme-de-l-hopital-public/
	Bruno Retailleau (LR)
	-1
	Soutient que « dépenser toujours plus sur la santé [...] ça ne marche pas » et privilégie l'assainissement des comptes sociaux (4 Md€ d'économies sur les arrêts maladie, réduction de la bureaucratie) tout en défendant conjointement médecine libérale et hôpital6.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/il-y-a-une-smicardisation-de-la-societe-francaise-alerte-bruno-retailleau
	Nicolas Dupont-Aignan (DLF)
	+1
	Dénonce la suppression de 76 000 lits d'hospitalisation complète depuis 2003 et propose d'éclater les ARS et de redéployer les crédits contre les gaspillages pour rouvrir lits et maternités de proximité, sans documenter explicitement la sortie de la T2A51.
	Projet officiel Debout la France – Santé — https://www.debout-la-france.fr/projet/sante/
	Marine Le Pen (RN)
	+1
	Érige la santé publique en priorité régalienne et s'engage à augmenter les effectifs de soignants titulaires et leurs rémunérations tout en remettant à plat la gouvernance hospitalière, sans engagement explicite documenté sur la T2A en 2026181.
	Rassemblement National — https://rassemblementnational.fr/discours/sante-protegeons-les-francais-discours-de-marine-le-pen
	Éric Zemmour (Reconquête)
	0
	Dénonce les fermetures de lits en régions mais impute la crise hospitalière à l'administration plutôt qu'à une insuffisance globale des dépenses publiques, proposant de supprimer les ARS (800 M€ de frais de gestion) pour réallouer les ressources au soin96.
	Reconquête — [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
	Axe 3 : École et politiques éducatives (Propositions 10 et 11)
Proposition 10 : Rendre l'uniforme obligatoire dans les écoles et collèges publics.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	Tourne en dérision le port de l'uniforme (« Uniforme scolaire : cachez ces inégalités que je ne saurais voir », « n'est pas Harry Potter qui veut »), dénonçant un écran de fumée qui masque les inégalités sociales et la pénurie de postes dans l'école publique184.
	Journal Lutte ouvrière (27 mai 2026) — https://www.lutte-ouvriere.org/journal/article/uniforme-lecole-nest-harry-potter-veut-194611.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-2
	Inscrit explicitement dans L'Avenir en commun la mesure visant à « mettre fin à l'expérimentation de l'uniforme » dans les établissements scolaires publics187.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre2/
	Fabien Roussel (PCF)
	-1
	Critique à travers les publications éducatives du PCF la focalisation de la droite et du RN sur un uniforme « qui invisibiliserait les différences » sans efficacité pédagogique, lui opposant le recrutement de 90 000 enseignants pour réduire la taille des classes34.
	Réseau École du PCF (Carnets Rouges) — https://www.pcf.fr/
	Raphaël Glucksmann (Place publique)
	null
	NON DOCUMENTÉ — Son « plan de sauvetage de l'école » cible la revalorisation des enseignants et la mixité sociale20, sans prise de position primaire documentée sur le port obligatoire de l'uniforme scolaire.
	NON DOCUMENTÉ
	Dominique de Villepin (La France humaniste)
	null
	NON DOCUMENTÉ — Ses travaux sur la refondation de l'école mettent l'accent sur les savoirs fondamentaux et les personnels de première ligne191, sans position primaire documentée sur l'uniforme scolaire obligatoire.
	NON DOCUMENTÉ
	Gabriel Attal (Renaissance)
	+1
	Retient sur sa plateforme officielle de campagne la proposition du Pacte pour la jeunesse visant à « étendre l'uniforme au collège et au lycée pour réduire les inégalités sociales et renforcer la cohésion »193.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/mesures/uniforme-college-et-lycee
	Édouard Philippe (Horizons)
	0
	Refuse une obligation nationale imposée depuis Paris (« L'école de la République est unitaire, elle ne doit pas être uniforme ») et confie à chaque établissement autonome la liberté d'adopter l'uniforme localement avec les équipes et les parents195.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/ecole
	David Lisnard (Nouvelle Énergie)
	null
	NON DOCUMENTÉ — Son programme Éducation prône l'autonomie des établissements, l'autorité des maîtres et la fin de la sectorisation197, mais ne formule pas d'obligation nationale documentée de port de l'uniforme dans le corpus primaire.
	NON DOCUMENTÉ
	Bruno Retailleau (LR)
	+2
	Défend l'instauration obligatoire d'une tenue vestimentaire unique à l'école, au collège et au lycée, après avoir cosigné la proposition de loi sénatoriale LR dédiée et inscrit l'uniforme dans le livret École des Républicains de septembre 2026199.
	Livret thématique LR École (septembre 2026) — https://republicains.fr/wp-content/uploads/2026/09/LR_Ecole_vF.pdf
	Nicolas Dupont-Aignan (DLF)
	+2
	Place en tête de son programme pour l'instruction publique la mesure « Uniforme obligatoire, niveau de langage minimum et vouvoiement »202.
	Projet officiel Debout la France – Instruction publique — https://www.debout-la-france.fr/projet/instruction-publique/
	Marine Le Pen (RN)
	+2
	Prône de longue date l'uniforme obligatoire dans les écoles et collèges publics afin d'empêcher tout signe religieux ostentatoire, d'effacer la course aux marques vestimentaires et de sécuriser les établissements168.
	Rassemblement National — https://rassemblementnational.fr/communiques/tenue-uniforme-a-lecole-une-mesure-republicaine
	Éric Zemmour (Reconquête)
	+2
	Revendique l'instauration obligatoire de l'uniforme (ainsi que le retour de la blouse à l'école primaire) comme mesure d'ordre, d'assimilation et d'autorité scolaire portée par Reconquête dès 2022205.
	Reconquête — [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
	Proposition 11 : Supprimer la carte scolaire ou instaurer un chèque-éducation.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	S'oppose à toute délégation marchande ou mise en concurrence scolaire et dénonce l'assouplissement de la carte scolaire comme un mécanisme aggravant la ségrégation sociale entre établissements207.
	Journal Lutte ouvrière — [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-2
	Propose à l'inverse de combattre la ségrégation scolaire en réduisant le financement public de l'enseignement privé sous contrat et en modulant les dotations de tous les établissements (publics et privés) selon des objectifs de mixité sociale59.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/synthese-des-contributions/
	Fabien Roussel (PCF)
	-1
	Privilégie le renforcement massif de l'école publique (+90 000 enseignants) et soutient au Parlement le conditionnement des financements publics du privé sous contrat aux règles de mixité et de carte scolaire, à rebours de tout chèque-éducation34.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/ecole-le-senateur-pierre-ouzoulias-souhaite-conditionner-les-financements-du
	Raphaël Glucksmann (Place publique)
	-2
	Propose au contraire d'étendre la sectorisation en intégrant « les établissements privés sous contrat à la carte scolaire pour garantir une répartition équitable » des élèves20.
	Projet Place publique – Acte 1 — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
	Dominique de Villepin (La France humaniste)
	null
	NON DOCUMENTÉ — Aucune proposition publiée sur le site officiel de La France humaniste au 13 décembre 2026 ne documente une suppression de la carte scolaire ou la création d'un chèque-éducation.
	NON DOCUMENTÉ
	Gabriel Attal (Renaissance)
	null
	NON DOCUMENTÉ — Ses propositions éducatives (groupes de niveaux, revalorisation des enseignants de 200 à 500 € nets)141 ne comportent pas d'engagement primaire documenté sur la suppression de la carte scolaire ou un chèque-éducation.
	NON DOCUMENTÉ
	Édouard Philippe (Horizons)
	null
	NON DOCUMENTÉ — S'il propose un nouveau statut d'« école publique autonome » élargissant les libertés pédagogiques et managériales des directeurs21, aucun document primaire disponible ne mentionne l'abrogation de la carte scolaire ni un chèque-éducation.
	NON DOCUMENTÉ
	David Lisnard (Nouvelle Énergie)
	+2
	Propose d'abroger la carte scolaire sur trois ans et d'instaurer un « crédit scolarité » (allocation publique suivant l'élève vers l'établissement public ou privé sous contrat librement choisi par ses parents)197.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-la-carte-scolaire/
	Bruno Retailleau (LR)
	null
	NON DOCUMENTÉ — Bien que le livret École des Républicains de septembre 2026 évoque une évolution de la carte scolaire du primaire201, l'extrait primaire accessible est tronqué et ne permet pas d'établir sans extrapolation s'il s'agit d'une suppression ou d'un chèque-éducation.
	NON DOCUMENTÉ
	Nicolas Dupont-Aignan (DLF)
	-2
	Affirme explicitement : « Nous proposons pour notre part le maintien de la carte scolaire et refusons sa remise en cause par une approche libérale dont les méfaits sont visibles »214.
	Site officiel Debout la France — https://www.debout-la-france.fr/actualite/ne-jouons-pas-lavenir-de-nos-enfants-avec-la-carte-scolaire/
	Marine Le Pen (RN)
	null
	NON DOCUMENTÉ — Aucune source primaire disponible au 13 décembre 2026 ne documente une proposition de Marine Le Pen visant à supprimer la carte scolaire (sectorisation des élèves) ou à instaurer un chèque-éducation.
	NON DOCUMENTÉ
	Éric Zemmour (Reconquête)
	+2
	Propose d'instaurer le « chèque scolaire qui offre aux parents, premiers éducateurs, le pouvoir de faire participer financièrement l'État à l'établissement scolaire qu'ils choisissent »215.
	Reconquête — [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
	Axe 4 : Énergie, agriculture et transition écologique (Propositions 12 à 15)
Proposition 12 : Construire de nouveaux réacteurs nucléaires (EPR2 / SMR) pour assurer l'avenir énergétique.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	0
	Juge que trancher « pour ou contre » le nucléaire sous le capitalisme est « une impasse » car c'est la recherche du profit (sous-traitance, économies sur la sûreté) qui rend l'atome dangereux, subordonnant tout choix énergétique futur à l'expropriation des groupes privés et à une planification mondiale216.
	Réponse officielle de Nathalie Arthaud au Réseau Sortir du nucléaire — https://www.lutte-ouvriere.org/medias/presentation/fichiers/2022/03/Reseau-sortir-du-nucleaire.pdf
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-2
	Affirme dans L'Avenir en commun que « le nucléaire n'est pas non plus une solution d'avenir », écarte toute construction de nouveaux réacteurs ainsi que la prolongation systématique au-delà de 60 ans et vise un mix 100 % renouvelable12.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3/
	Fabien Roussel (PCF)
	+2
	Fait du nucléaire public un pilier du doublement de l'électricité décarbonée en programmant la construction de 20 réacteurs EPR2 et de 12 petits réacteurs modulaires (SMR) d'ici 2050 au sein d'un pôle public de l'énergie13.
	Site officiel Fabien Roussel 2027 — https://www.fabienroussel2027.fr/pages/3TcFZTwh09md7Y2CNQEMj2/doublement-de-la-production-d-electricite-decarbonee-d-ici-2050
	Raphaël Glucksmann (Place publique)
	0
	Défend la « pérennisation de l'énergie nucléaire » existante aux côtés de l'essor des renouvelables, mais précise le 25 août 2026 avec Yannick Jadot qu'ils travaillent encore à des scénarios avant de trancher « sur le besoin ou pas de nouveaux réacteurs »14.
	LCP – Assemblée nationale (25 août 2026) — https://lcp.fr/actualites/presidentielle-2027-s-il-gagne-raphael-glucksmann-engagera-les-100-jours-de-la
	Dominique de Villepin (La France humaniste)
	+2
	Inscrit la relance du « nouveau nucléaire » et la construction de « 6 EPR2 » dans la Proposition 16 de son projet économique « écogaulliste » placé sous l'autorité d'un Plan présidentiel37.
	Projet économique La France humaniste — https://lafrancehumaniste.fr/programme/economie.html
	Gabriel Attal (Renaissance)
	+2
	Présente un « plan Messmer II » prévoyant la construction de 14 nouveaux réacteurs EPR ainsi qu'un programme européen sur la fusion nucléaire afin de sortir totalement des énergies fossiles en 2050221.
	Site officiel Gabriel Attal 2027 — https://attalpresident.fr/actualites/gabriel-attal-manche-made-in-france-souverainete
	Édouard Philippe (Horizons)
	+2
	Place la relance industrielle du nucléaire et l'implantation de nouveaux réacteurs EPR au cœur de sa stratégie d'électrification massive et de baisse des prix de l'électricité industrielle21.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/energie
	David Lisnard (Nouvelle Énergie)
	+2
	Érige le nucléaire en priorité stratégique en programmant la prolongation du parc à 60 ans, la construction d'EPR de nouvelle génération et le déploiement de mini-réacteurs modulaires (SMR)212.
	Programme officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/notre-programme/generer-un-renouveau-civique/
	Bruno Retailleau (LR)
	+2
	Présente un plan énergétique visant à « rebâtir un parc nucléaire » de long terme et à adosser des contrats industriels aux coûts réels de l'atome tout en stoppant tout financement public des renouvelables intermittents18.
	Livret thématique LR Électricité (juin 2026) — https://republicains.fr/wp-content/uploads/2026/05/LR_Electricite_vFF070626.pdf
	Nicolas Dupont-Aignan (DLF)
	+2
	Soutient le développement massif de nouveaux projets nucléaires (incluant ITER), le rétablissement du monopole d'EDF et la sortie du marché européen de l'électricité pour garantir un tarif national à 110 €/MWh104.
	Projet officiel Debout la France — https://www.debout-la-france.fr/projet/produire-en-france/
	Marine Le Pen (RN)
	+2
	Fait de la consolidation et du développement de la filière nucléaire française une « priorité nationale absolue » et défend au Parlement une programmation énergétique garantissant la prépondérance de l'atome231.
	Rassemblement National — https://rassemblementnational.fr/tribunes-libres/la-consolidation-de-lindustrie-nucleaire-francaise-est-une-priorite-nationale-absolue
	Éric Zemmour (Reconquête)
	+2
	Qualifie le nucléaire de « voie du salut énergétique », exclut toute fermeture de réacteur existant et propose la construction de 14 nouveaux réacteurs EPR57.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme
	Proposition 13 : Fixer un objectif de sortie progressive du nucléaire au profit d'un mix 100 % renouvelable.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	0
	Refuse le mot d'ordre de sortie du nucléaire vers le 100 % renouvelable dans l'économie actuelle, estimant que les énergies renouvelables n'y sont qu'« une source inépuisable de profit » et de subventions aux groupes capitalistes216.
	Réponse officielle de Nathalie Arthaud au Réseau Sortir du nucléaire — https://www.lutte-ouvriere.org/medias/presentation/fichiers/2022/03/Reseau-sortir-du-nucleaire.pdf
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	Assume la sortie planifiée du nucléaire comme « un choix politique et industriel » afin d'atteindre un mix composé à 100 % d'énergies renouvelables à l'horizon 2050 couplé à la sobriété énergétique12.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/actualites/reponse-aux-mensonges-de-terra-nova-sur-notre-programme-energie/
	Fabien Roussel (PCF)
	-2
	Rejette catégoriquement la sortie du nucléaire (qualifiant les antinucléaires d'« écologistes du passé ») et défend un mix électrique associant renouvelables et construction de 20 EPR2 et 12 SMR34.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/direct-elections-europeennes-2024-suivez-le-grand-debat-entre-les-tetes-de-liste
	Raphaël Glucksmann (Place publique)
	-1
	Écarte l'objectif d'une sortie du nucléaire vers un mix 100 % renouvelable en affirmant dans son livret écologique que le mix français « s'appuiera sur un déploiement massif des énergies renouvelables et la pérennisation de l'énergie nucléaire »157.
	Livret Révolution écologique 2027 (novembre 2026) — https://glucks2027.fr/wp-content/uploads/2026/11/livret_progr_revolution_ecologique_2027.pdf
	Dominique de Villepin (La France humaniste)
	-2
	Écarte tout scénario 100 % renouvelable au profit d'un mix « écogaulliste » articulant construction de 6 EPR2, électricité tarifée au prix du nucléaire français et éolien en mer industrialisé37.
	Projet économique La France humaniste — https://lafrancehumaniste.fr/programme/economie.html
	Gabriel Attal (Renaissance)
	-2
	Rejette toute sortie du nucléaire et fonde la décarbonation française sur un « plan Messmer II » combinant énergies renouvelables et construction de 14 réacteurs EPR221.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/urgences/et-la-dette-climatique
	Édouard Philippe (Horizons)
	-2
	Refuse toute sortie de l'atome et défend une stratégie énergétique pragmatique associant relance du parc nucléaire et développement ciblé des énergies renouvelables efficaces175.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/energie
	David Lisnard (Nouvelle Énergie)
	-2
	Rejette la sortie du nucléaire et fonde la réindustrialisation française sur une énergie nucléaire abondante et bon marché (prolongation du parc à 60 ans, construction de nouveaux EPR et déploiement de SMR)212.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reindustrialiser-la-france/
	Bruno Retailleau (LR)
	-2
	Défend une orientation diamétralement opposée visant à « rebâtir un parc nucléaire et stopper le financement des renouvelables » (suppression immédiate des aides publiques et tarifs garantis à l'éolien et au solaire)18.
	Site officiel Les Républicains — https://republicains.fr/actualites/2025/07/02/rebatir-un-parc-nucleaire-et-stopper-le-financement-des-renouvelables-notre-plan-pour-lenergie/
	Nicolas Dupont-Aignan (DLF)
	-2
	Combat l'éolien terrestre — qualifié de « supercherie écologique et escroquerie financière » — ainsi que les fermes photovoltaïques, jugeant que la production nucléaire et hydraulique suffit pleinement aux besoins français239.
	Site officiel Debout la France — https://www.debout-la-france.fr/actualite/maires-ruraux-attention-au-piege-de-la-repartition-de-la-fiscalite-en-matiere-deoliennes-terrestres/
	Marine Le Pen (RN)
	-2
	S'oppose à toute réduction de la part du nucléaire dans le mix électrique national et propose un moratoire sur l'éolien assorti du démantèlement des parcs causant un trouble anormal de voisinage168.
	Rassemblement National — https://rassemblementnational.fr/tribunes-libres/la-consolidation-de-lindustrie-nucleaire-francaise-est-une-priorite-nationale-absolue
	Éric Zemmour (Reconquête)
	-2
	Rejette toute sortie du nucléaire en proposant la construction de 14 nouveaux EPR et la « rationalisation » des énergies renouvelables57.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/ecologie-que-proposent-les-12-candidats-a-la-presidentielle-197686
	Proposition 14 : Interdire immédiatement les pesticides les plus dangereux (glyphosate, néonicotinoïdes) et conditionner les aides agricoles à la transition écologique.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	+1
	Dénonce dans Lutte ouvrière les lois réautorisant des pesticides interdits et les scandales sanitaires du « capitalisme agricole » (comme Bayer), tout en affirmant qu'une écologie conséquente exige d'exproprier l'agrobusiness plutôt que de moduler des aides244.
	Journal Lutte ouvrière — https://www.lutte-ouvriere.org/journal/article/politique-ecologique-consequente-cest-renverser-capitalisme-195948.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	S'engage à interdire immédiatement le glyphosate et les néonicotinoïdes (ainsi que l'importation de denrées qui en contiennent) et à réformer la PAC pour conditionner les soutiens publics à la transition agroécologique et biologique234.
	Programme officiel Mélenchon 2027 (novembre 2026) — https://melenchon2027.fr/actualites/communique/reponse-de-la-france-insoumise-au-manifeste-pour-garantir-le-droit-a-lalimentation/
	Fabien Roussel (PCF)
	+1
	S'oppose à la réintroduction de néonicotinoïdes (acétamipride) et exige l'interdiction d'importer en France les produits agricoles étrangers traités avec ces substances interdites, tout en mettant l'accent sur le pouvoir d'achat alimentaire et la protection des producteurs français250.
	Public Sénat — https://www.publicsenat.fr/actualites/environnement/agriculture-la-bataille-autour-de-la-loi-duplomb-nest-pas-terminee
	Raphaël Glucksmann (Place publique)
	+2
	Condamne le 21 juillet 2026 la loi d'urgence agricole réintroduisant le néonicotinoïde acétamipride (« Elles préfèrent offrir des pesticides qu'un revenu décent à nos agriculteurs ») et propose une refonte de la PAC plaçant la sortie du modèle intensif aux pesticides au cœur du soutien agricole252.
	Site officiel Place publique (21 juillet 2026) — https://place-publique.eu/posts/68jyTyNjDww1F2yvJ1c4St/reaction-de-raphael-glucksmann-suite-a-l-adoption-de-la-loi-d-urgence-agricole
	Dominique de Villepin (La France humaniste)
	+1
	Fixe dans sa Proposition 219 un objectif de réduction de moitié des phytosanitaires d'ici 2030 (et non une interdiction immédiate), réforme les aides à l'hectare de la PAC et engage la responsabilité judiciaire des fabricants de pesticides devant les tribunaux255.
	Programme La France humaniste – Chapitre 22 — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-22.html
	Gabriel Attal (Renaissance)
	0
	Écarte les interdictions franco-françaises unilatérales sans alternative après avoir mis en pause l'indicateur du plan Écophyto, privilégiant des clauses miroir aux frontières contre l'importation de produits traités aux néonicotinoïdes interdits (comme le thiaclopride)142.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/agriculteurs-en-colere-egalim-souverainete-alimentaire-pesticidesles-nouvelles-annonces-de-gabriel-attal
	Édouard Philippe (Horizons)
	-1
	Pose comme règle le principe « zéro surtransposition normative pour l'agriculture française » afin de restaurer la puissance productive face à la concurrence étrangère, refusant toute interdiction nationale plus restrictive que le droit européen259.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/adaptation-climatique
	David Lisnard (Nouvelle Énergie)
	-2
	Propose de supprimer le principe de précaution de la Constitution, d'abolir les surtranspositions (déplorant l'interdiction en France de 140 phytosanitaires autorisés en Europe) et de réduire la part des aides de la PAC conditionnées à des « critères idéologiques » environnementaux261.
	Livret officiel Nouvelle Énergie – Agriculture (juin 2026) — https://nouvelle-energie-media-prod.s3.fr-par.scw.cloud/media/legacy/2026/06/AGRICULTURE.pdf
	Bruno Retailleau (LR)
	-2
	Propose dans le livret Agriculture des Républicains (mars 2026) d'abandonner sur les phytosanitaires « les trajectoires arbitraires, telles que l'objectif uniforme de réduction de 50 % » pour redonner la priorité absolue à la production263.
	Livret thématique LR Agriculture (mars 2026) — https://republicains.fr/wp-content/uploads/2026/03/LR_Agriculture.pdf
	Nicolas Dupont-Aignan (DLF)
	-2
	Fustige les éco-conditionnalités (BCAE) de la PAC et les normes « délirantes » du Pacte vert européen, proposant de renouer avec une politique agricole nationale souveraine à prix garantis tout en interdisant d'importer ce qui est interdit en France265.
	Livret officiel Debout la France – Agriculture (janvier 2026) — https://www.debout-la-france.fr/wp-content/uploads/2026/01/Agriculture-2026_01-08_Livret.pdf
	Marine Le Pen (RN)
	0
	Tient une position duale critiquant à la fois les résidus de pesticides importés via les traités de libre-échange et les interdictions européennes imposées sans solution aux producteurs français, plaidant pour la réduction technologique des épandages et une « politique agricole française »168.
	Rassemblement National — https://rassemblementnational.fr/communiques/interdiction-des-neonicotinoides-la-politique-pesera-quand-meme-sur-les-abeilles
	Éric Zemmour (Reconquête)
	-2
	Dénonce la bureaucratisation écologique imposée aux agriculteurs et promet le 13 décembre 2026 d'abolir « en une seule loi [...] toutes les surtranspositions françaises » des normes européennes55.
	Site officiel Reconquête (13 décembre 2026) — https://www.parti-reconquete.fr/
	Proposition 15 : Supprimer les Zones à Faibles Émissions (ZFE) dans les agglomérations.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	+1
	Condamne dans Lutte ouvrière les ZFE comme des « zones à forte exclusion » envoyant « les voitures de pauvres à la casse » au profit des groupes automobiles, tout en relevant que leur suppression parlementaire laisse entière la pollution industrielle faute de transports publics massifs15.
	Journal Lutte ouvrière — https://www.lutte-ouvriere.org/journal/article/pollution-zfe-vrai-probleme-fausse-mesure-183156.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+1
	Inscrit dans L'Avenir en commun un « moratoire sur les zones à faibles émissions (ZFE) dans leur conception actuelle, dont les critères induisent des inégalités sociales », les députés LFI ayant voté à l'Assemblée la suppression de ces « zones à forte exclusion »12.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3/
	Fabien Roussel (PCF)
	+2
	Fait campagne avec le matériel officiel « Automobile, circulation : non aux ZFE ! », rejetant un dispositif socialement injuste au profit de la production en France d'un million de véhicules électriques populaires à 100 €/mois16.
	Parti communiste français — https://www.pcf.fr/materiels
	Raphaël Glucksmann (Place publique)
	null
	NON DOCUMENTÉ — Bien que son livret écologique propose un million de voitures électriques en leasing social à 100 €/mois et défende le verdissement des villes78, aucune source primaire disponible ne documente sa position explicite sur le maintien ou la suppression des ZFE.
	NON DOCUMENTÉ
	Dominique de Villepin (La France humaniste)
	null
	NON DOCUMENTÉ — Son programme prévoit un million de véhicules électriques compacts en leasing social et des cartes-mobilité rurales37, sans position primaire documentée sur les ZFE au 13 décembre 2026.
	NON DOCUMENTÉ
	Gabriel Attal (Renaissance)
	null
	NON DOCUMENTÉ — Aucune publication sur son site officiel de campagne ni déclaration rapportée dans le corpus primaire au 13 décembre 2026 ne documente une position explicite sur la suppression ou le maintien des ZFE.
	NON DOCUMENTÉ
	Édouard Philippe (Horizons)
	null
	NON DOCUMENTÉ — Son programme Énergie prévoit un soutien au véhicule électrique d'occasion21, mais aucun extrait primaire disponible ne documente sa position pour 2027 sur les ZFE.
	NON DOCUMENTÉ
	David Lisnard (Nouvelle Énergie)
	+2
	Qualifie les ZFE de mesures « extrêmement pénalisantes pour les habitants concernés et extrêmement insignifiantes pour la planète » et s'engage le 21 mai 2026 (après la censure pour cavalier législatif) à les supprimer dès son arrivée au pouvoir17.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-zones-a-faibles-emissions-zfe/
	Bruno Retailleau (LR)
	+2
	Soutient dans son plan énergétique qu'« il était nécessaire d'abroger enfin les ZFE qui, sans se fonder sur aucune base scientifique solide », pénalisaient socialement les Français modestes18.
	Site officiel Les Républicains — https://republicains.fr/actualites/2025/07/02/rebatir-un-parc-nucleaire-et-stopper-le-financement-des-renouvelables-notre-plan-pour-lenergie/
	Nicolas Dupont-Aignan (DLF)
	+2
	Combat les ZFE — rebaptisées « Zones à Fortes Exclusions » — comme symbole de l'écologie punitive et revendique leur abolition définitive239.
	Site officiel Debout la France — https://www.debout-la-france.fr/actualite/victoire-contre-les-zones-a-fortes-exclusions/
	Marine Le Pen (RN)
	+2
	S'oppose résolument aux ZFE avec le groupe parlementaire RN (qui a voté leur suppression à l'Assemblée nationale), dénonçant une écologie punitive qui traite les automobilistes en « vaches à lait »282.
	Rassemblement National — https://rassemblementnational.fr/communiques/radars-zfe-les-automobilistes-ne-sont-pas-des-vaches-a-lait
	Éric Zemmour (Reconquête)
	+2
	Mobilise ses fédérations autour d'une pétition nationale pour l'abandon définitif des ZFE, dénoncées comme des « zones d'exclusion des Français » frappant 40 % des automobilistes284.
	Reconquête — [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
	Axe 5 : Logement, nationalité et politiques migratoires (Propositions 16 à 19)
Proposition 16 : Imposer un quota de logements sociaux (loi SRU) et encadrer les loyers dans les zones tendues.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	+1
	Dénonce dans Lutte ouvrière les décrets réduisant les obligations de la loi SRU dans les communes aisées ainsi que les limites d'un « encadrement au rabais » issu d'une « loi soucieuse des propriétaires » qui ne stoppe pas la cherté des loyers populaires288.
	Portail Lutte ouvrière (novembre 2026) — https://www.lutte-ouvriere.org/portail/breves/loyers-encadrement-rabais-209283.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	Propose de porter le quota minimum de logements sociaux de la loi SRU à 30 % dans les villes tendues (avec sanctions aggravées) et d'encadrer obligatoirement les loyers à la baisse (décote de 20 % sous le loyer médian en zone très tendue)128.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3/
	Fabien Roussel (PCF)
	+2
	Propose de construire 200 000 logements sociaux par an (sur 2 millions de logements en cinq ans) en adoptant une « loi SRU 2 » pour mieux répartir le parc social sur le territoire, en appliquant la réquisition des logements vides et en encadrant strictement les locations touristiques34.
	Site officiel Fabien Roussel 2027 — https://www.fabienroussel2027.fr/pages/3p7Axd7jSoaeJVDVY72OdW/remettre-1-million-de-logements-inoccupes-sur-le-marche-des-residences-principales-et-produire-2-millions-de-logements-en-5-ans
	Raphaël Glucksmann (Place publique)
	+1
	Inscrit explicitement dans le projet Acte 1 de Place publique la mesure visant à « encadrer les loyers dans les zones en grande tension », sans détailler dans cet extrait le relèvement des quotas de la loi SRU20.
	Projet Place publique – Acte 1 — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
	Dominique de Villepin (La France humaniste)
	+1
	Salue les « progrès réels, mais inégaux » permis par la loi SRU face aux communes préférant payer des pénalités, et propose un plan national de conversion de bureaux en logements sociaux ou à loyers maîtrisés ainsi qu'une Garantie Locative Universelle40.
	La France humaniste — https://lafrancehumaniste.fr/articles/protection-sociale.html
	Gabriel Attal (Renaissance)
	-1
	Se montre critique à l'égard de l'encadrement des loyers (sans prôner la suppression brutale des protections existantes) et privilégie un choc d'offre (« nation de propriétaires », statut fiscal stable du bailleur privé, garantie universelle des loyers et pouvoirs accrus aux maires)295.
	Site officiel Gabriel Attal 2027 — https://attalpresident.fr/actualites/gabriel-attal-sud-ouest-tous-proprietaires-banque-investissement-logement
	Édouard Philippe (Horizons)
	0
	Écarte toute règle nationale uniforme en proposant de « confier aux maires la responsabilité pleine et entière de mettre en place ou non l'encadrement des loyers » et d'attribuer les logements sociaux, assortie d'un moratoire de 5 ans sur les normes de construction21.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/logement
	David Lisnard (Nouvelle Énergie)
	-2
	Dénonce « l'absurdité de la loi SRU », promet de remettre en cause la loi SRU et entend faire baisser les loyers par la libération du marché locatif privé, la déréglementation et l'allègement fiscal plutôt que par le contrôle des loyers100.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/david-lisnard-face-a-la-crise-du-logement-il-est-temps-de-briser-cette-spirale-infernale/
	Bruno Retailleau (LR)
	-2
	Engage dans le livret Logement de LR (mai 2026) et en interview : « Nous supprimerons l'encadrement des loyers », tout en promettant de « transformer la loi SRU », d'éteindre le DALO et de réserver prioritairement le parc social à ceux qui travaillent49.
	Livret thématique LR Logement (mai 2026) — https://republicains.fr/wp-content/uploads/2026/05/LR_Logement.pdf
	Nicolas Dupont-Aignan (DLF)
	-2
	Propose de réformer la loi SRU « qui se révèle contreproductive pour de nombreux maires » ainsi que la loi DALO, privilégiant l'accession à la propriété et des crédits d'impôt incitatifs pour les bailleurs privés302.
	Programme général Debout la France — https://www.debout-la-france.fr/wp-content/uploads/2022/07/Programme-general-1.pdf
	Marine Le Pen (RN)
	-2
	Exige « l'abrogation pure et simple de la loi SRU et des amendes infligées aux communes » (qualifiée de « stupidité ») afin d'instaurer la priorité nationale dans l'attribution des logements sociaux305.
	Rassemblement National — [URL pétition exclue du corpus retenu — voir sources parlementaires et communiqués officiels RN]
	Éric Zemmour (Reconquête)
	-2
	S'engage à abroger purement et simplement la loi SRU — dénoncée comme une politique idéologique imposant des quotas irréalistes aux communes — et à réserver l'accès au logement social aux seuls Français57.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme
	Proposition 17 : Supprimer le droit du sol automatique pour l'acquisition de la nationalité française.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	Condamne les restrictions inspirées par l'extrême droite contre le droit du sol et défend l'égalité complète des droits politiques et sociaux ainsi que la libre installation de tous les travailleurs quelle que soit leur origine28.
	Revue Lutte de classe / Portail Lutte ouvrière — https://www.lutte-ouvriere.org/portail/mensuel/2024-01-21-la-loi-immigration-inspiree-par-lextreme-droite-contre-tous-les-travailleurs_728849.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-2
	Défend intégralement le droit du sol (« Ceux qui naissent en France sont légitimes à devenir Français : c'est le droit du sol, qui existe en France depuis 1515 ! ») et s'engage à le rétablir sans exception, y compris à Mayotte310.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre4/
	Fabien Roussel (PCF)
	-2
	S'oppose aux restrictions apportées au droit de la nationalité par la loi immigration (dont il a cosigné la demande d'abrogation) et dénonce la désignation de l'immigration comme bouc émissaire par l'extrême droite312.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/legislatives-la-gauche-unie-derriere-un-programme-commun
	Raphaël Glucksmann (Place publique)
	null
	NON DOCUMENTÉ — Bien qu'il propose le droit de vote local des étrangers extra-communautaires et une convention citoyenne sur l'immigration111, aucune déclaration primaire du corpus au 13 décembre 2026 n'explicite sa position sur le droit du sol.
	NON DOCUMENTÉ
	Dominique de Villepin (La France humaniste)
	-2
	Défend explicitement le maintien du droit du sol dans le chapitre 6 de son programme : « L'hospitalité, c'est l'identité profonde et universelle de notre nation, fondée sur le droit du sol »315.
	Programme La France humaniste – Chapitre 6 — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-6.html
	Gabriel Attal (Renaissance)
	null
	NON DOCUMENTÉ — Ses propositions migratoires publiées (quotas bisannuels, système à points, durcissement du regroupement familial)142 ne comportent pas d'engagement primaire documenté sur la suppression nationale du droit du sol automatique.
	NON DOCUMENTÉ
	Édouard Philippe (Horizons)
	+1
	Propose de suspendre totalement le droit du sol à Mayotte et précise pour l'ensemble du pays que, « sans revenir sur le droit du sol, [...] l'acquisition de la nationalité française ne [sera] plus jamais automatique », exigeant langue, travail et adhésion aux valeurs républicaines316.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/immigration
	David Lisnard (Nouvelle Énergie)
	+2
	Inscrit explicitement dans le volet Immigration de son programme présidentiel la mesure visant à « mettre fin à l'automaticité du droit du sol »318.
	Programme officiel Nouvelle Énergie – Immigration — https://www.unenouvelleenergie.fr/notre-programme/immigration/
	Bruno Retailleau (LR)
	+2
	Annonce dans Le Figaro (repris le 2 septembre 2026 par LR) vouloir réviser la Constitution par référendum pour « abolir le droit du sol et revenir à l'assimilation », après l'avoir fait durcir à Mayotte320.
	Site officiel Les Républicains (2 septembre 2026) — https://republicains.fr/actualites/2026/09/02/en-france-la-seule-cour-supreme-cest-le-peuple-je-lui-donnerai-le-dernier-mot/
	Nicolas Dupont-Aignan (DLF)
	+2
	Propose dans son programme Immigration et assimilation « la suppression du droit du sol » sur tout le territoire français322.
	Projet officiel Debout la France — https://www.debout-la-france.fr/projet/immigration-et-assimilation/
	Marine Le Pen (RN)
	+2
	Exige la « suppression immédiate du droit du sol » sur l'ensemble du territoire national afin de mettre fin à toute acquisition automatique de la nationalité française par la naissance en France324.
	Rassemblement National — [URL pétition exclue du corpus retenu — voir sources parlementaires et communiqués officiels RN]
	Éric Zemmour (Reconquête)
	+2
	Réclame la fin complète du droit du sol au profit d'une politique stricte d'assimilation et de maîtrise migratoire327.
	Reconquête — [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
	Proposition 18 : Régulariser les travailleurs sans papiers exerçant dans les métiers en tension.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	+2
	Exige « des papiers pour tous » et la régularisation immédiate de l'ensemble des travailleurs sans-papiers dans tous les secteurs, dénonçant les rafles policières et défendant la liberté totale de circulation et de travail107.
	Journal Lutte ouvrière — https://www.lutte-ouvriere.org/journal/article/2023-12-13-travailleurs-immigres-la-societe-repose-sur-eux_728195.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	Prévoit dans L'Avenir en commun des plans larges de régularisation des personnes sans papiers, ciblant en particulier les travailleurs et les parents d'enfants scolarisés109.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/synthese-des-contributions/
	Fabien Roussel (PCF)
	+2
	Propose la régularisation de tous les travailleurs sans papiers disposant d'une activité salariée, dénonçant l'exploitation de salariés qui disposent de fiches de paie et acquittent des cotisations et des impôts sans titre de séjour330.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/immigration-fabien-roussel-propose-la-regularisation-de-tous-les-travailleurs-sans
	Raphaël Glucksmann (Place publique)
	+2
	Propose officiellement au nom de Place publique de « faciliter les démarches de régularisation des travailleurs sans papiers » et d'ouvrir le droit au travail dès l'enregistrement d'une demande d'asile333.
	Site officiel Place publique — https://place-publique.eu/posts/1PnqqJt9E3HINlmytLrCdh/immigration-cessons-de-mentir-aux-francais
	Dominique de Villepin (La France humaniste)
	0
	Propose une « immigration maîtrisée » fondée sur une loi de programmation pluriannuelle des besoins migratoires, l'enregistrement des clandestins et l'expulsion prioritaire des OQTF menaçant l'ordre public, sans régularisation automatique191.
	Programme La France humaniste – Institutions — https://lafrancehumaniste.fr/programme/institutions.html
	Gabriel Attal (Renaissance)
	-1
	Exclut toute régularisation massive décidée unilatéralement dans l'espace Schengen et privilégie le recrutement légal ex ante par quotas bisannuels et système à points fondé sur les compétences (« préférence travail »)142.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/frontieres
	Édouard Philippe (Horizons)
	-2
	Veut interdire les régularisations massives de sans-papiers en Europe, éloigner les clandestins via des « centres de retour » à l'étranger et recourir uniquement à des quotas légaux d'immigration de travail tout en divisant l'immigration par deux316.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/immigration
	David Lisnard (Nouvelle Énergie)
	-2
	S'oppose aux régularisations de sans-papiers, propose de rétablir le délit de séjour irrégulier, de diviser par huit la délivrance de titres de séjour et de sélectionner en amont des quotas restreints de main-d'œuvre qualifiée318.
	Programme officiel Nouvelle Énergie – Immigration — https://www.unenouvelleenergie.fr/notre-programme/immigration/
	Bruno Retailleau (LR)
	-2
	Revendique d'avoir bloqué tout droit automatique à la régularisation dans les métiers en tension, d'avoir intensifié les interpellations de sans-papiers à Beauvau et de vouloir abaisser drastiquement l'immigration de travail et familiale337.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/immigration-on-aura-totalement-transforme-le-texte-initial-se-felicite-bruno-retailleau
	Nicolas Dupont-Aignan (DLF)
	-2
	Exclut toute régularisation de clandestins, promet de sanctionner sévèrement les employeurs de travailleurs étrangers sans permis et limite toute immigration économique légale aux seules périodes de plein emploi322.
	Projet officiel Debout la France — https://www.debout-la-france.fr/projet/immigration-et-assimilation/
	Marine Le Pen (RN)
	-2
	Dénonce les 28 600 régularisations annuelles d'étrangers en situation irrégulière, exige l'expulsion des clandestins et propose une taxe annuelle de 1 000 € sur l'embauche de main-d'œuvre étrangère extra-communautaire135.
	Rassemblement National (novembre 2026) — [URL pétition exclue du corpus retenu — voir sources parlementaires et communiqués officiels RN]
	Éric Zemmour (Reconquête)
	-2
	Rejette toute régularisation de sans-papiers et propose un « ministère de la remigration » chargé de l'expulsion systématique des étrangers en situation irrégulière57.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme
	Proposition 19 : Réserver les aides sociales non contributives aux Français ou imposer un délai de carence de 5 ans aux étrangers.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	Combat toute préférence nationale ou discrimination xénophobe dans l'accès aux allocations et aux soins, exigeant l'égalité intégrale des droits sociaux pour tous les travailleurs présents sur le territoire28.
	Brochure de campagne Lutte ouvrière (mai 2026) — https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-2
	S'engage à garantir l'accès aux services publics et à sa garantie d'autonomie à toute personne résidant en France sans condition de nationalité, à rétablir les APL des étudiants étrangers et à sanctuariser l'accès aux soins des sans-papiers31.
	Plan Abolir la pauvreté Mélenchon 2027 (novembre 2026) — https://melenchon2027.fr/wp-content/uploads/2026/11/PLAN-ABOLIR-LA-PAUVRETE.pdf
	Fabien Roussel (PCF)
	-2
	Refuse d'exclure les travailleurs étrangers des droits sociaux auxquels ils contribuent par leurs cotisations et leurs impôts, et soutient l'abrogation de la loi immigration restreignant l'accès aux prestations312.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/legislatives-la-gauche-unie-derriere-un-programme-commun
	Raphaël Glucksmann (Place publique)
	-2
	Défend l'égalité d'accès aux droits sociaux pour les résidents étrangers qui contribuent à l'économie nationale, propose un minimum social unique accessible à toutes et tous et a cosigné l'engagement d'abroger la loi immigration20.
	Site officiel Place publique — https://place-publique.eu/posts/1PnqqJt9E3HINlmytLrCdh/immigration-cessons-de-mentir-aux-francais
	Dominique de Villepin (La France humaniste)
	null
	NON DOCUMENTÉ — S'il condamne fermement l'idéologie de préférence nationale du RN au nom de l'universalisme républicain3, aucun texte primaire du corpus ne documente explicitement sa position sur un délai de carence applicable aux aides non contributives.
	NON DOCUMENTÉ
	Gabriel Attal (Renaissance)
	null
	NON DOCUMENTÉ — Bien qu'il propose d'inscrire une « préférence travail » dans la Constitution142, les extraits primaires de son programme 2027 ne précisent pas s'il instaure un délai de carence de cinq ans pour les étrangers réguliers.
	NON DOCUMENTÉ
	Édouard Philippe (Horizons)
	+1
	Répond « Oui » à la réduction des aides sociales versées aux étrangers afin que la France soit choisie pour le travail et non pour ses prestations (et supprime celles des étrangers condamnés), sans toutefois chiffrer dans sa synthèse un délai uniforme de cinq ans316.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/immigration
	David Lisnard (Nouvelle Énergie)
	+2
	Inscrit explicitement dans son programme Immigration la mesure visant à « conditionner les prestations sociales non contributives aux étrangers résidant régulièrement sur le territoire national depuis au moins cinq ans »145.
	Programme officiel Nouvelle Énergie – Immigration — https://www.unenouvelleenergie.fr/notre-programme/immigration/
	Bruno Retailleau (LR)
	+2
	Annonce le 31 mai 2026 vouloir « conditionner l'accès aux aides sociales, pour les étrangers, à cinq ans de résidence légale et de travail », engagement repris dans le livret Famille de LR et garanti par révision constitutionnelle300.
	Site officiel Les Républicains (31 mai 2026) — https://republicains.fr/actualites/2026/05/31/ma-candidature-ira-jusquau-bout/
	Nicolas Dupont-Aignan (DLF)
	+2
	Propose la suppression des aides sociales non contributives aux étrangers ou l'obligation d'au moins cinq ans de travail légal préalable pour percevoir le RSA et les aides au logement (et dix ans de cotisation pour l'ASPA)123.
	Projet officiel Debout la France — https://www.debout-la-france.fr/projet/immigration-et-assimilation/
	Marine Le Pen (RN)
	+2
	Fait de l'instauration par référendum constitutionnel de la « priorité nationale » — réservant les prestations non contributives et l'accès prioritaire au logement social aux Français — la pierre angulaire de son programme168.
	Rassemblement National — [URL pétition exclue du corpus retenu — voir sources parlementaires et communiqués officiels RN]
	Éric Zemmour (Reconquête)
	+2
	Propose la suppression des prestations sociales non contributives (telles que les APL ou le RSA) versées aux étrangers afin de financer la baisse de CSG des travailleurs français55.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme
	Axe 6 : Justice pénale, police et institutions démocratiques (Propositions 20 à 22)
Proposition 20 : Rétablir des peines planchers automatiques pour les délits et crimes.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	Condamne dans Lutte ouvrière les peines planchers (« Prison à tout prix »), la « passion d'enfermer » les classes populaires et l'indignité carcérale des mineurs, réservant ses appels à la prison aux « patrons hors-la-loi »271.
	Journal Lutte ouvrière — [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-2
	S'engage à « abroger les lois sécuritaires inefficaces », à résorber la surpopulation carcérale et à promouvoir l'individualisation des peines, la prévention et la justice restaurative à l'opposé de toute peine plancher automatique109.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/synthese-des-contributions/
	Fabien Roussel (PCF)
	null
	NON DOCUMENTÉ — Bien que Fabien Roussel affirme que « l'ordre républicain » et la sécurité ne sont pas négociables et propose le retour de la police de proximité61, aucune source primaire disponible ne documente sa position explicite sur les peines planchers automatiques.
	NON DOCUMENTÉ
	Raphaël Glucksmann (Place publique)
	null
	NON DOCUMENTÉ — Le projet Acte 1 de Place publique intègre un axe sur la sécurité dans le respect du droit20, sans position primaire documentée sur les peines planchers automatiques au 13 décembre 2026.
	NON DOCUMENTÉ
	Dominique de Villepin (La France humaniste)
	0
	N'instaure pas de peines planchers automatiques contraignant le juge, mais propose dans sa Proposition 26 d'« assurer qu'il n'y ait plus de peine sans exécution » en systématisant les incarcérations courtes en centres à sécurité réduite et la semi-liberté348.
	Programme La France humaniste – Chapitre 3 — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-3.html
	Gabriel Attal (Renaissance)
	0
	Privilégie la comparution immédiate des mineurs dès 15 ans, la limitation de l'excuse de minorité et des courtes peines de prison effectives (via sa proposition de loi adoptée au Sénat en mars 2025), sans inscrire le retour général des peines planchers automatiques dans son programme210.
	Public Sénat — https://www.publicsenat.fr/actualites/parlementaire/justice-des-mineurs-le-senat-adopte-le-texte-de-gabriel-attal-et-retablit-les-mesures-les-plus-polemiques-0
	Édouard Philippe (Horizons)
	+2
	Inscrit explicitement « le rétablissement des peines planchers » (notamment pour les violences graves et agressions d'agents publics), la suppression du juge d'application des peines et la création de 30 000 places de prison pour peines courtes dans son programme Justice350.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/justice
	David Lisnard (Nouvelle Énergie)
	+2
	Propose explicitement de « rétablir les peines planchers pour les récidivistes », de supprimer les réductions de peine automatiques et d'abaisser la majorité pénale à 16 ans352.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/quelles-sont-les-propositions-de-david-lisnard-sur-la-securite/
	Bruno Retailleau (LR)
	+2
	Déclare le 31 mai 2026 qu'« il faut des peines planchers beaucoup plus sévères », tout en prônant l'abrogation des aménagements de la loi Belloubet de 2019 et des établissements dédiés aux courtes peines de prison pour mineurs337.
	Site officiel Les Républicains (31 mai 2026) — https://republicains.fr/actualites/2026/05/31/ma-candidature-ira-jusquau-bout/
	Nicolas Dupont-Aignan (DLF)
	+2
	Propose l'instauration de peines planchers de prison ferme (y compris pour les mineurs agressant policiers ou pompiers, et 10 ans incompressibles pour détention d'armes de guerre), le mandat de dépôt systématique et l'abrogation de la loi Belloubet355.
	Projet officiel Debout la France – Justice — https://www.debout-la-france.fr/projet/justice/
	Marine Le Pen (RN)
	+2
	Propose d'instaurer « des peines minimales dès la première condamnation, des peines planchers » automatiques (portées en proposition de loi par le groupe RN-UDR en décembre 2026) ainsi que la perpétuité réelle incompressible210.
	Rassemblement National — [URL pétition exclue du corpus retenu — voir sources parlementaires et communiqués officiels RN]
	Éric Zemmour (Reconquête)
	+2
	Propose de rétablir des peines planchers dès le premier délit pour tous les crimes et délits, de supprimer le juge d'application des peines et les aménagements de peine, et de recruter 40 000 surveillants pénitentiaires95.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-sante-justice-education-cultureque-retenir-du-grand-oral-des-candidats-sur-les-services-publics
	Proposition 21 : Remplacer l'IGPN/IGGN par une autorité indépendante et interdire les LBD en maintien de l'ordre.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	+1
	Dénonce dans Lutte ouvrière les mutilations par tirs de LBD (notamment devant les lycées en novembre 2026) et « l'impunité policière renforcée », tout en estimant que l'appareil d'État bourgeois ne peut être rendu neutre par une simple réforme administrative28.
	Journal Lutte ouvrière n° 3042 (novembre 2026) — https://www.lutte-ouvriere.org/medias/journalnumero/fichiers/2026/11/3042-web.pdf
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	Inscrit explicitement dans L'Avenir en commun la suppression de l'IGPN (et de son équivalent gendarmerie), l'interdiction des LBD et des grenades mutilantes en maintien de l'ordre ainsi que le démantèlement des BRAV-M109.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre2/
	Fabien Roussel (PCF)
	+2
	Propose au nom du PCF de « mettre fin à l'IGPN » par la création immédiate d'une nouvelle instance indépendante, remet en cause la doctrine actuelle de maintien de l'ordre et soutient l'interdiction législative des lanceurs de balles de défense (LBD)366.
	Parti communiste français — https://www.pcf.fr/actualite_beauvau_de_la_s_curit_pour_une_politique_progressiste_au_service_de_la_tranquillit_publique
	Raphaël Glucksmann (Place publique)
	null
	NON DOCUMENTÉ — Les extraits publiés du projet Acte 1 de Place publique au 13 décembre 2026 ne comportent aucune mesure explicite relative au remplacement de l'IGPN/IGGN ou à l'interdiction des LBD20.
	NON DOCUMENTÉ
	Dominique de Villepin (La France humaniste)
	null
	NON DOCUMENTÉ — Tout en lançant un appel à la « paix civile et sociale » après les violences d'octobre 2026 et en proposant un Procureur général de la Nation indépendant191, il ne documente aucune position sur l'IGPN/IGGN ou les LBD.
	NON DOCUMENTÉ
	Gabriel Attal (Renaissance)
	null
	NON DOCUMENTÉ — Aucune publication primaire sur son site de campagne au 13 décembre 2026 ne documente une position sur la réforme de l'IGPN/IGGN ou l'usage des LBD en maintien de l'ordre.
	NON DOCUMENTÉ
	Édouard Philippe (Horizons)
	-1
	Sans mentionner l'IGPN, s'oppose à tout désarmement du maintien de l'ordre en proposant à l'inverse de « réarmer l'État face à l'ultra-gauche » par des interdictions administratives type antiterrorisme, des drones et la reconnaissance faciale lors des émeutes143.
	Site officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/actualites/dans-le-point-edouard-philippe-lie-autorite-de-l-etat-et-avenir-de-la-jeunesse
	David Lisnard (Nouvelle Énergie)
	-1
	Prône le renforcement des équipements, effectifs de terrain et moyens technologiques de la police nationale ainsi que l'armement des polices municipales volontaires, à rebours de toute restriction des moyens d'intervention policiers353.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/quelles-sont-les-propositions-de-david-lisnard-sur-la-securite/
	Bruno Retailleau (LR)
	-2
	Incarne une ligne de fermeté policière « tolérance zéro » face aux violences en manifestation (auteur de la loi « anti-casseurs » de 2019 et ancien ministre de l'Intérieur défendant le plein soutien opérationnel aux forces de maintien de l'ordre)200.
	Public Sénat — [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
	Nicolas Dupont-Aignan (DLF)
	-2
	Refuse toute mise en cause des forces de l'ordre et propose au contraire d'instaurer une présomption légale de légitime défense pour les policiers et gendarmes, assortie de 13,3 milliards d'euros pour renforcer l'Intérieur et la Justice94.
	Projet officiel Debout la France – Sécurité — https://www.debout-la-france.fr/projet/securite/
	Marine Le Pen (RN)
	-2
	Réclame à l'opposé un « réarmement massif » matériel et juridique des forces de l'ordre incluant l'instauration d'une présomption de légitime défense et l'anonymat procédural des policiers168.
	Rassemblement National — https://rassemblementnational.fr/discours/je-soutiens-la-police
	Éric Zemmour (Reconquête)
	-2
	Prône l'emploi décomplexé de la force publique en maintien de l'ordre, annonçant le 12 décembre 2026 à Colmar que « les blocus seront levés par la police, et par la force s'il le faut » ainsi que le rétablissement de la loi anticasseurs55.
	Site officiel Reconquête (12 décembre 2026) — https://www.parti-reconquete.fr/
	Proposition 22 : Instaurer le Référendum d'Initiative Citoyenne (RIC) en toutes matières (législative ou constituante).


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-1
	Qualifie le RIC de « nouvelle illusion réformiste » en affirmant qu'« aucun référendum ne remplace la mobilisation des travailleurs » pour affronter le pouvoir économique de la classe capitaliste28.
	Revue Lutte de classe / Portail Lutte ouvrière — [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	+2
	Fait de l'instauration du Référendum d'Initiative Citoyenne (RIC) en toutes matières — incluant la révocation des élus — une mesure clé de la 6e République dans L'Avenir en commun et ses accords de coalition59.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre1/
	Fabien Roussel (PCF)
	+1
	Propose l'instauration d'un référendum d'initiative populaire en matière économique et sociale ainsi qu'un droit de pétition citoyenne à 500 000 signatures inscrivant une proposition de loi à l'ordre du jour parlementaire, sans RIC constituant illimité382.
	Parti communiste français — https://www.pcf.fr/actualite_fabien_roussel_pr_sente_les_10_propositions_du_pcf_pour_france
	Raphaël Glucksmann (Place publique)
	+1
	Propose dans Acte 1 d'instaurer un « droit d'initiative citoyenne » permettant de déclencher des séquences démocratiques et des référendums locaux et nationaux articulés avec des conventions citoyennes, sans RIC constituant direct20.
	Projet Place publique – Acte 1 — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
	Dominique de Villepin (La France humaniste)
	+1
	Propose dans le volet Institutions de son programme (Proposition 4) un « référendum citoyen » contraignant déclenché au seuil exigeant de 5 millions de signatures, tout en confortant les institutions de la Ve République114.
	Programme La France humaniste – Institutions — https://lafrancehumaniste.fr/programme/institutions.html
	Gabriel Attal (Renaissance)
	0
	Propose non un RIC constituant d'initiative citoyenne directe, mais l'instauration d'une « journée référendaire » annuelle permettant aux Français de trancher les grandes orientations du pays ainsi que la facilitation des référendums locaux385.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/mesures/journee-referendaire-annuelle
	Édouard Philippe (Horizons)
	-1
	S'en tient au référendum d'initiative présidentielle de la Ve République (qu'il entend utiliser dès le début du mandat pour faire adopter une « règle d'or » budgétaire) sans inscrire de RIC dans son programme64.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/comptes-publics
	David Lisnard (Nouvelle Énergie)
	0
	Propose d'élargir le champ du référendum présidentiel de l'article 11 (notamment sur l'immigration) et d'engager une révision constitutionnelle par référendum (article 89), sans instaurer de RIC intégral en toutes matières387.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-un-referendum-sur-l-immigration/
	Bruno Retailleau (LR)
	0
	Prône l'usage offensif du référendum présidentiel (« En France, la seule cour suprême, c'est le peuple ») pour réviser la Constitution sur l'immigration et adopter une règle d'équilibre budgétaire, sans instaurer un RIC constituant d'initiative citoyenne6.
	Site officiel Les Républicains (2 septembre 2026) — https://republicains.fr/actualites/2026/09/02/en-france-la-seule-cour-supreme-cest-le-peuple-je-lui-donnerai-le-dernier-mot/
	Nicolas Dupont-Aignan (DLF)
	+2
	Inscrit en tête de ses quinze mesures institutionnelles l'instauration du « référendum d'initiative citoyenne constituant (RIC) » et législatif dès 500 000 signatures (ainsi que révocatoire à mi-mandat) sur le modèle suisse391.
	Projet officiel Debout la France — https://www.debout-la-france.fr/projet/refonder-et-moraliser-notre-democratie/
	Marine Le Pen (RN)
	+1
	Propose un Référendum d'Initiative Citoyenne législatif à partir de 500 000 signatures assorti de garde-fous parlementaires et matériels, tout en réservant la révision constitutionnelle à l'initiative présidentielle via l'article 11393.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/marine-le-pen-detaille-sa-revolution-referendaire-202358
	Éric Zemmour (Reconquête)
	0
	Exprime une réserve explicite envers le RIC (« Il faut envisager des référendums d'initiative citoyenne [...], mais je continue de préférer que ce soit le Président qui ose en proposer aux Français »), privilégiant le référendum présidentiel ou le RIP migratoire57.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/presidentielle-ric-rip-50-nuances-de-referendums-dans-les-programmes-des-candidats
	Axe 7 : Intégration européenne, OTAN et guerre en Ukraine (Propositions 23 et 24)
Proposition 23 : Approfondir l'intégration européenne (fédéralisme, emprunt commun européen ou défense européenne intégrée).


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	Rejette toute intégration au sein de l'Union européenne actuelle (jugeant l'unité européenne impossible sous le capitalisme), tout en qualifiant la sortie nationaliste de l'UE de « diversion et mensonge » pour lui opposer des « États-Unis socialistes d'Europe »74.
	Portail Lutte ouvrière — https://www.lutte-ouvriere.org/clt/leurope-unie-une-necessite-mais-une-impossibilite-sous-le-capitalisme.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-1
	Écarte la sortie de l'UE ou de l'euro mais rejette le fédéralisme libéral et l'Europe de la défense actuelle (jugée inféodée à l'OTAN), assumant des dérogations et la désobéissance unilatérale aux règles européennes contraires à son programme écologique et social59.
	Programme officiel Mélenchon 2027 — https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre1/
	Fabien Roussel (PCF)
	-2
	Combat frontalement le « fédéralisme européen libéral », « armé et nucléarisé » ainsi que tout partage de la dissuasion ou défense européenne supranationale, et propose de sortir du marché européen de l'électricité34.
	Parti communiste français — https://www.pcf.fr/non_defense_europeenne_oui_securite_europeenne
	Raphaël Glucksmann (Place publique)
	+2
	Revendique dans Acte 1 une « ambition fédérale pour l'Europe » (fin de l'unanimité au Conseil, droit d'initiative du Parlement), une « défense européenne intégrée », un emprunt commun de 500 Md€ pour la défense et l'extension de la dissuasion nucléaire française à l'UE20.
	Projet Place publique – Acte 1 — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
	Dominique de Villepin (La France humaniste)
	+1
	Propose un « pacte de souveraineté » entre Européens volontaires, des consortiums communs (IA, quantique) et un Conseil de sécurité européen où les cinq grands États votent d'une voix commune prépondérante, dans une logique intergouvernementale plutôt que fédérale191.
	Programme La France humaniste – Chapitre 10 — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-10.html
	Gabriel Attal (Renaissance)
	+2
	Propose de fonder les « États-Unis d'Europe » par référendum paneuropéen autour d'une « économie unique », d'investissements européens communs (IA, DARPA européenne), d'un bouclier antimissile européen et de l'extension du parapluie nucléaire français au continent142.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/france-puissante/les-etats-unis-d-europe
	Édouard Philippe (Horizons)
	+1
	Plaide pour une « Europe unie » plus puissante face à la Chine et à la Russie (portant un « Pacte européen de puissance numérique » et des sanctions communes), tout en préservant strictement l'autonomie nationale de la dissuasion nucléaire française21.
	Site officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/actualites/la-grande-soiree-des-maires-et-des-elus-locaux-plus-de-1-000-maires-et-elus-reunis-autour-dedouard-philippe
	David Lisnard (Nouvelle Énergie)
	0
	Dénonce « l'enlisement dans l'Europe technocratique » et veut inscrire dans la Constitution la primauté du droit national migratoire face à la CJUE, tout en souhaitant faire d'une Europe recentrée un « levier de puissance » économique et extérieure86.
	Programme officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/notre-programme/
	Bruno Retailleau (LR)
	-1
	Refuse tout partage de la dissuasion nucléaire française (« la souveraineté ne se divise pas »), critique l'idée d'une défense commune supranationale au profit d'alliances bilatérales et exige la restauration de la souveraineté migratoire des États membres23.
	Site officiel Les Républicains (1er mars 2026) — https://republicains.fr/actualites/2026/03/01/la-dissuasion-nucleaire-francaise-ne-se-partage-pas/
	Nicolas Dupont-Aignan (DLF)
	-2
	Dénonce les « oukazes de l'Union européenne » et propose un traité alternatif d'Europe des nations assorti de la fin de Schengen, de la sortie du marché européen de l'électricité, de la supériorité des lois nationales sur la CJUE et du remplacement de la fonction publique européenne91.
	Traité alternatif Debout la France — https://www.debout-la-france.fr/sites/default/files/traite_alternatif_version_finale.pdf
	Marine Le Pen (RN)
	-2
	S'oppose à tout fédéralisme, emprunt commun ou délégation de la dissuasion nucléaire au profit d'une « Europe des nations » souveraines, et prévoit de réduire de 9 milliards d'euros la contribution française au budget de l'UE5.
	Rassemblement National (2 mars 2026) — https://rassemblementnational.fr/communiques/la-dissuasion-engage-la-nation-elle-ne-se-delegue-pas
	Éric Zemmour (Reconquête)
	-2
	Dénonce la dépossession de souveraineté imposée par Bruxelles, propose d'inverser la hiérarchie des normes pour faire primer le droit français sur le droit européen et rend le référendum obligatoire sur tout traité ou élargissement de l'UE57.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme
	Proposition 24 : Maintenir la France dans le commandement intégré de l'OTAN et poursuivre le soutien militaire à l'Ukraine.


Candidat
	Position
	Justification factuelle
	Source primaire
	Nathalie Arthaud (LO)
	-2
	Dénonce l'OTAN comme un « bras armé » impérialiste ayant encerclé la Russie et refuse les livraisons d'armes françaises à l'Ukraine (meeting du 26 septembre 2026), accusant Paris d'enrichir Dassault, Thales et Bouygues sur le sang des peuples58.
	Discours de Nathalie Arthaud (26 septembre 2026) — https://www.lutte-ouvriere.org/portail/brochures/meeting-26-septembre-2026-discours-nathalie-arthaud-197446.html
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	-1
	Réaffirme vouloir « sortir de l'OTAN en commençant par son commandement intégré » (« On n'est pas mort, c'est faisable ») et rompre avec l'atlantisme, tout en condamnant l'agression russe et en visant un cadre diplomatique de paix accepté par le peuple ukrainien59.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-attal-le-pen-et-melenchon-trois-manieres-de-parler-a-un-pays-exaspere
	Fabien Roussel (PCF)
	-2
	Propose le retrait complet de la France de l'OTAN et de son commandement militaire intégré (rejoint en 2009), le gel des budgets militaires et l'arrêt de l'engrenage des livraisons d'armes offensives en Ukraine au profit d'une médiation de paix19.
	Site officiel Fabien Roussel 2027 — https://www.fabienroussel2027.fr/pages/2nTpOs6CpWv9pXJo8U5Wg4/sortie-de-l-otan-et-arret-de-l-alignement-sur-les-etats-unis
	Raphaël Glucksmann (Place publique)
	+2
	Propose d'« augmenter drastiquement l'aide militaire à l'Ukraine qui est notre première ligne de défense » tout en consolidant le pilier européen de défense face aux menaces américaines de désengagement de l'OTAN20.
	Projet Place publique – Acte 1 — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
	Dominique de Villepin (La France humaniste)
	0
	Critique dans son chapitre 11 le retour de 2009 dans le commandement intégré de l'OTAN, plaidant pour « un projet de sécurité dans l'OTAN, mais viable sans l'OTAN » et pour une conférence diplomatique européenne de paix sur l'Ukraine430.
	La France humaniste — https://lafrancehumaniste.fr/articles/moment-europeen-europe-souveraine.html
	Gabriel Attal (Renaissance)
	+2
	S'engage à « continuer sans relâche à soutenir l'Ukraine » militairement (autorisation de frappes en profondeur en Russie, saisie des avoirs russes gelés, budget des armées à 3,5 % du PIB en 2035) et à renforcer nos alliances face à Moscou142.
	Programme officiel Gabriel Attal 2027 — https://attalpresident.fr/programme/frontieres
	Édouard Philippe (Horizons)
	+2
	Inscrit parmi ses priorités de Défense un « soutien inébranlable à l'Ukraine » et affirme vouloir « soutenir pleinement l'Ukraine, qui a vocation à intégrer l'OTAN »21.
	Programme officiel Édouard Philippe 2027 — https://www.edouardphilippe.fr/programme/defense
	David Lisnard (Nouvelle Énergie)
	+1
	Juge que « la sécurité européenne demeure, à court terme, indissociable du cadre atlantique » et souligne le rôle redevenu central de l'OTAN face aux menaces stratégiques en Europe437.
	Site officiel Nouvelle Énergie — https://www.unenouvelleenergie.fr/le-grand-entretien-avec-david-lisnard-quelle-strategie-pour-la-france-dans-le-nouveau-desordre-mondial/
	Bruno Retailleau (LR)
	+2
	Rend hommage le 14 juillet 2026 à « la résistance ukrainienne », défend le maintien de l'engagement français dans l'OTAN complété par des alliances bilatérales et le réarmement national (tout en refusant l'intégration agricole de Kiev à l'UE)23.
	Site officiel Les Républicains (14 juillet 2026) — https://republicains.fr/actualites/2026/07/14/lunite-nationale-premiere-de-nos-armes/
	Nicolas Dupont-Aignan (DLF)
	-2
	Exige la sortie immédiate du commandement militaire intégré de l'OTAN et l'arrêt complet des livraisons d'armes et d'aides financières à l'Ukraine (« On entraîne la France dans un engrenage terrible », « il est temps de siffler la fin d'une tragédie »)22.
	Public Sénat — https://www.publicsenat.fr/actualites/politique/soutien-a-lukraine-on-entraine-la-france-dans-un-engrenage-terrible-juge-nicolas-dupont-aignan
	Marine Le Pen (RN)
	0
	Adopte une position d'équilibriste : réaffirme le 19 novembre 2026 à l'ambassadeur d'Ukraine son soutien à Kiev face à Moscou tout en refusant certaines escalades d'aides, et reporte la sortie du commandement intégré de l'OTAN à la fin du conflit23.
	Public Sénat (16 novembre 2026) — https://www.publicsenat.fr/actualites/international/aide-a-lukraine-que-proposent-les-candidats-a-la-presidentielle
	Éric Zemmour (Reconquête)
	null
	NON DOCUMENTÉ — Bien que des cadres de Reconquête expriment des réserves face à la mise en avant symbolique de l'Ukraine lors du 14 juillet443, les extraits primaires disponibles au 13 décembre 2026 ne contiennent pas de déclaration complète d'Éric Zemmour fixant sa doctrine 2027 sur le commandement intégré de l'OTAN et l'aide militaire à Kiev.
	NON DOCUMENTÉ
	Synthèse analytique : recompositions et clivages structurants de l'offre présidentielle au 13 décembre 2026
Afin d'objectiver la structure spatiale de la compétition présidentielle selon le protocole de codage interne documenté, les positions du corpus V3.1 complet (**960 positions documentées** et **240 positions `null`** sur **1 200 paires**) permettent de calculer pour chaque candidat deux indices synthétiques continus bornés entre -2,00 et +2,00 (calculés exclusivement sur les propositions documentées non-null). Le premier indice mesure le positionnement sur l'axe socio-économique (moyenne arithmétique des 11 items économiques et sociaux : propositions 1, 2, 3, 4, 5, 6, 7, 8, 9, 11 et 16, en inversant la polarité des items formulés à gauche P1, P2, P5, P8, P9 et P16 afin que -2,00 corresponde au pôle interventionniste et redistributif et +2,00 au pôle libéral d'offre). Le second indice mesure le positionnement sur l'axe régalien, culturel et identitaire (moyenne des 6 items scolaires, migratoires et pénaux : propositions 10, 17, 18, 19, 20 et 21, en inversant P18 et P21 afin que -2,00 corresponde au pôle universaliste et progressiste et +2,00 au pôle d'autorité régalienne et de fermeture migratoire).
  

Candidat
	Couverture initiale (sur 24 axes)
	Indice Socio-Économique (-2 gauche à +2 droite)
	Indice Régalien & Identitaire (-2 ouvert à +2 fermé)
	Positionnement énergétique (P12 / P13)
	Positionnement Euro-Atlantique (P23 / P24)
	Nathalie Arthaud (LO)
	24 / 24 (100,0 %)
	-1,73
	-1,83
	Renvoi post-capitaliste (0 / 0)
	Internationalisme révolutionnaire (-2 / -2)
	Jean-Luc Mélenchon (LFI–Les Écologistes)
	24 / 24 (100,0 %)
	-2,00
	-2,00
	Sortie du nucléaire 100 % EnR (-2 / +2)
	Désobéissance UE & sortie OTAN (-1 / -1)
	Fabien Roussel (PCF)
	22 / 24 (91,7 %)
	-1,70
	-1,80
	Relance nucléaire 20 EPR2 (+2 / -2)
	Anti-fédéralisme & sortie OTAN (-2 / -2)
	Raphaël Glucksmann (Place publique)
	16 / 24 (66,7 %)
	-1,50
	-2,00
	Pérennisation parc existant (0 / -1)
	Fédéralisme UE & soutien Kiev (+2 / +2)
	Dominique de Villepin (La France humaniste)
	18 / 24 (75,0 %)
	0,00
	-0,67
	Écogaullisme 6 EPR2 (+2 / -2)
	Souveraineté UE & autonomie OTAN (+1 / 0)
	Gabriel Attal (Renaissance)
	16 / 24 (66,7 %)
	+1,57
	+0,67
	Plan Messmer II 14 EPR (+2 / -2)
	États-Unis d'Europe & soutien Kiev (+2 / +2)
	Édouard Philippe (Horizons)
	22 / 24 (91,7 %)
	+1,20
	+1,17
	Relance EPR & électrification (+2 / -2)
	Europe puissance & Ukraine dans l'OTAN (+1 / +2)
	David Lisnard (Nouvelle Énergie)
	23 / 24 (95,8 %)
	+1,73
	+1,80
	Priorité EPR/SMR & prolongation 60 ans (+2 / -2)
	Primauté nationale migratoire & OTAN (0 / +1)
	Bruno Retailleau (LR)
	23 / 24 (95,8 %)
	+1,70
	+2,00
	Tout-nucléaire & arrêt aides EnR (+2 / -2)
	Souveraineté nationale & soutien Kiev (-1 / +2)
	Nicolas Dupont-Aignan (DLF)
	24 / 24 (100,0 %)
	+0,18
	+2,00
	Monopole EDF nucléaire & anti-éolien (+2 / -2)
	Traité alternatif UE, sortie OTAN & arrêt aides Kiev (-2 / -2)
	Marine Le Pen (RN)
	20 / 24 (83,3 %)
	+0,43
	+2,00
	Priorité nucléaire & moratoire éolien (+2 / -2)
	Europe des nations & équilibrisme Kiev/OTAN (-2 / 0)
	Éric Zemmour (Reconquête)
	22 / 24 (91,7 %)
	+1,50
	+2,00
	14 nouveaux EPR & rationalisation EnR (+2 / -2)
	Primauté droit national sur l'UE (-2 / ND)
	La lecture croisée de ces indices — qu'il convient d'interpréter en tenant compte des écarts de complétude documentaire à quatre mois du premier tour (16 items sur 24 documentés pour Raphaël Glucksmann et Gabriel Attal, contre 22 à 24 pour la majorité du panel) — met en lumière une nette reconfiguration programmatique. À droite et à l'extrême droite, si Bruno Retailleau, Nicolas Dupont-Aignan, Marine Le Pen et Éric Zemmour affichent une convergence maximale sur l'axe régalien et migratoire (+2,00), l'axe économique opère une décantation marquée : Marine Le Pen (+0,43) opère à l'automne 2026 un tournant orthodoxe notable en adoptant un plan d'économies de 140 milliards d'euros et un pilier obligatoire de capitalisation retraite de 900 milliards d'euros4, mais conserve deux marqueurs sociaux-étatistes (retour de la retraite à 60/62 ans et Impôt sur la Fortune Financière73) qui la distinguent du pôle libéral-conservateur incarné par David Lisnard (+1,73), Bruno Retailleau (+1,70) et Éric Zemmour (+1,50). Au centre de l'axe économique, Dominique de Villepin (0,00) et Nicolas Dupont-Aignan (+0,18) occupent une position barycentrique très proche mais s'opposent frontalement sur la nationalité et l'immigration (-0,67 contre +2,00), illustrant la bifurcation de l'héritage gaulliste entre un pôle humaniste attaché au droit du sol315 et un pôle souverainiste identitaire322.
À gauche, enfin, la proximité des indices socio-économiques (compris entre -1,50 pour Raphaël Glucksmann et -2,00 pour Jean-Luc Mélenchon) recouvre trois clivages programmatiques profonds qui éclairent la dispersion de l'offre en quatre candidatures distinctes. Le premier porte sur le modèle productif et énergétique, où Fabien Roussel s'aligne sur le bloc pro-nucléaire et anti-ZFE (+2 sur les propositions 12 et 15) à rebours de l'accord LFI–Écologistes12. Le deuxième touche à la soutenabilité démographique des retraites, Raphaël Glucksmann s'écartant du mot d'ordre uniforme des 60 ans pour moduler l'âge de départ selon l'espérance de vie en bonne santé111. Le troisième, particulièrement discriminant pour l'exercice des compétences présidentielles, oppose l'intégrationnisme fédéral européen et le soutien militaire accru à l'Ukraine portés par Place publique (+2 sur les propositions 23 et 24) à la ligne de non-alignement et de retrait de l'OTAN défendue par Jean-Luc Mélenchon, Fabien Roussel et Nathalie Arthaud19.
Sources des citations
1. Présidentielle 2027: les Écologistes approuvent leur accord de coalition avec La France insoumise à 67%, https://lcp.fr/actualites/presidentielle-2027-les-ecologistes-approuvent-leur-accord-de-coalition-avec-la-france
2. Réussir à nouveau : le programme de Dominique de Villepin pour, https://lafrancehumaniste.fr/programme/reussir-a-nouveau/
3. Dominique de Villepin annonce sa candidature à l'élection, https://www.publicsenat.fr/actualites/politique/dominique-de-villepin-annonce-sa-candidature-a-lelection-presidentielle-une-decision-lourde-et-difficile-declare-t-il
4. que contient la réforme des retraites présentée par Marine Le Pen, https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen
5. 140 milliards d'euros d'économies d'ici 2032 : « l'effort radical, https://www.publicsenat.fr/actualites/politique/140-milliards-deuros-deconomies-dici-2032-leffort-radical-propose-par-marine-le-pen-pour-redresser-les-f
6. Présidentielle 2027 : Bruno Retailleau s'engage sur un plan d, https://www.publicsenat.fr/actualites/economie/presidentielle-2027-bruno-retailleau-sengage-sur-un-plan-deconomies-de-pres-de-200-milliards-deuros-sil-est-elu
7. Dette, retraites, fiscalité… que retenir du premier débat des, https://www.publicsenat.fr/actualites/politique/dette-retraites-fiscalite-que-retenir-du-premier-debat-des-candidats-a-lelection-presidentielle
8. Archives des articles du 1 décembre 2026 - Public Sénat, https://www.publicsenat.fr/archives/2026/12/01
9. Université d'été 2026 - Discours de Fabien Roussel, https://www.pcf.fr/ue_26_discours_fr
10. La démocratie du travail — Projet France 2027 - La France Humaniste, https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-16.html
11. Exposé des motifs - Debout La France, https://www.debout-la-france.fr/sites/default/files/resolution-retraites.pdf
12. Chapitre 3 : Les grands chantiers de la bifurcation écologique, https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3/
13. Doublement de la production d'électricité décarbonée d'ici 2050, https://www.fabienroussel2027.fr/pages/3TcFZTwh09md7Y2CNQEMj2/doublement-de-la-production-d-electricite-decarbonee-d-ici-2050
14. Présidentielle 2027: s'il gagne, Raphaël Glucksmann engagera 'les, https://lcp.fr/actualites/presidentielle-2027-s-il-gagne-raphael-glucksmann-engagera-les-100-jours-de-la
15. Fin des ZFE : les vrais pollueurs toujours pas inquiétés - Lutte Ouvrière, https://www.lutte-ouvriere.org/journal/article/fin-zfe-vrais-pollueurs-toujours-inquietes-184826.html
16. Le matériels des militants PCF, https://www.pcf.fr/materiels
17. Quel candidat à la présidentielle 2027 veut supprimer les zones à, https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-zones-a-faibles-emissions-zfe/
18. Rebâtir un parc nucléaire et stopper le financement des, https://republicains.fr/actualites/2025/07/02/rebatir-un-parc-nucleaire-et-stopper-le-financement-des-renouvelables-notre-plan-pour-lenergie/
19. Sortie de l'OTAN et arrêt de l'alignement sur les Etats-Unis, https://www.fabienroussel2027.fr/pages/2nTpOs6CpWv9pXJo8U5Wg4/sortie-de-l-otan-et-arret-de-l-alignement-sur-les-etats-unis
20. acte un - Place publique, https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
21. Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme
22. Soutien à l'Ukraine : « On entraîne la France dans un engrenage, https://www.publicsenat.fr/actualites/politique/soutien-a-lukraine-on-entraine-la-france-dans-un-engrenage-terrible-juge-nicolas-dupont-aignan
23. Aide à l'Ukraine : que proposent les candidats à la présidentielle ?, https://www.publicsenat.fr/actualites/international/aide-a-lukraine-que-proposent-les-candidats-a-la-presidentielle
24. Rencontre avec l'ambassadeur d'Ukraine en France, https://rassemblementnational.fr/communiques/rencontre-avec-lambassadeur-dukraine-en-france
25. Elections législatives : que proposent les principales forces, https://www.publicsenat.fr/actualites/politique/elections-legislatives-que-proposent-les-principales-forces-politiques-sur-la-politique-etrangere
26. ISF : micro-impôt pour méga-fortunes | Portail de Lutte Ouvrière, https://www.lutte-ouvriere.org/portail/breves/isf-micro-impot-mega-fortunes-197397.html
27. ISF, taxe Zucman : la lutte contre le grand capital et ses faux, https://www.lutte-ouvriere.org/mensuel/article/isf-taxe-zucman-lutte-contre-grand-capital-faux-semblants-188025.html
28. Nathalie Arthaud – Présidentielle 2027 - Lutte Ouvrière, https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf
29. De passage à Nîmes, Nathalie Arthaud défend le camp des, https://www.lutte-ouvriere.org/portail/revue-de-presse/passage-nimes-nathalie-arthaud-defend-camp-travailleurs-reclame-smic-2-200-euros-nets-minimum-210057.html
30. Chapitre 2 : Partager les richesses - Mélenchon 2027, https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2/
31. Abolir la pauvreté - Mélenchon 2027, https://melenchon2027.fr/wp-content/uploads/2026/11/PLAN-ABOLIR-LA-PAUVRETE.pdf
32. Comment nous allons remettre de l'ordre dans les comptes publics, https://melenchon2027.fr/wp-content/uploads/2026/10/Comment-nous-allons-remettre-de-l-ordre-dans-les-comptes-publics.pdf
33. SMIC à 2 200 € brut par mois - Fabien Roussel, https://www.fabienroussel2027.fr/pages/7HZjytpL7f7QxpXnHWl7xL/smic-a-2-200-eur-brut-par-mois
34. Nos propositions - Fabien Roussel, https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions
35. Mon salaire avec Glucksmann — Simulateur, https://monsalaire.glucks2027.fr/
36. Sortir de la crise, 10 propositions | Place à l'action, https://action.place-publique.eu/actualite/13q42wkiDRW2ScIYsTNAeS/sortir-de-la-crise-10-propositions
37. Programme économique de Dominique de Villepin : 20 propositions, https://lafrancehumaniste.fr/programme/economie.html
38. Justice sociale : 20 propositions de Dominique de Villepin, https://lafrancehumaniste.fr/programme/justice-sociale.html
39. Un nouveau monde du travail — Dominique de Villepin, https://lafrancehumaniste.fr/articles/un-nouveau-monde-du-travail.html
40. Rendre aux Français le pouvoir de vivre — Projet France 2027, https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-12.html
41. Droit au brut : 250 € nets de plus par mois | attalpresident.fr, https://attalpresident.fr/programme/mesures/droit-au-brut
42. Gabriel Attal sur France Inter : SMIC, salaires, primaire, https://attalpresident.fr/actualites/gabriel-attal-france-inter-smic-droit-au-brut-primaire-2027
43. Une Constitution du travail à la place du Code - Gabriel Attal Président, https://attalpresident.fr/programme/mesures/constitution-du-travail
44. Entreprises et industrie — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/entreprises
45. Trois principales annonces d'Édouard Philippe à l'Heure de vérité, https://www.edouardphilippe.fr/actualites/trois-principales-annonces-dedouard-philippe-a-lheure-de-verite
46. TF1 – Édouard Philippe défend le travail, la responsabilité et l'unité, https://www.edouardphilippe.fr/actualites/au-20-heures-de-tf1-edouard-philippe-defend-le-travail-la-responsabilite-et-l
47. Comment David Lisnard veut-il augmenter les salaires sans, https://www.unenouvelleenergie.fr/questions/comment-david-lisnard-veut-il-augmenter-les-salaires-sans-augmenter-le-cout-du-travail/
48. David Lisnard veut-il baisser les impôts ? | Nouvelle Énergie, https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-baisser-les-impots/
49. Les pressions ne marchent pas avec moi, rien ne m'arrêtera, https://republicains.fr/actualites/2026/09/12/les-pressions-ne-marchent-pas-avec-moi-rien-ne-marretera/
50. « Il y a une smicardisation de la société française », alerte Bruno, https://www.publicsenat.fr/actualites/politique/il-y-a-une-smicardisation-de-la-societe-francaise-alerte-bruno-retailleau
51. LE CHIFFRAGE - Debout La France, https://www.debout-la-france.fr/wp-content/uploads/2022/07/Le-chiffrage-du-projet_VFIN.pdf
52. Pouvoir d'achat : le programme des candidats à la présidentielle, https://www.publicsenat.fr/actualites/politique/pouvoir-d-achat-le-programme-des-candidats-a-la-presidentielle-pour-repondre-la
53. Projet de Marine Le Pen - Rassemblement National, https://rassemblementnational.fr/documents/WEB-GRN-LIVRET-ENTREPRISE.pdf
54. Présidentielle : que proposent les candidats pour augmenter les, https://www.publicsenat.fr/actualites/economie/presidentielle-que-proposent-les-candidats-pour-augmenter-les-salaires
55. RECONQUÊTE! · Le mouvement d'Éric Zemmour, https://www.parti-reconquete.fr/
56. Elections législatives 2024 - Reconquête Manche, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
57. Présidentielle 2022 : Éric Zemmour détaille son programme et, https://www.publicsenat.fr/actualites/politique/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme
58. https://www.lutte-ouvriere.org/portail/brochures/meeting-26-septembre-2026-discours-nathalie-arthaud-197446.html
59. Les accords de coalition - Mélenchon 2027, https://melenchon2027.fr/programme/les-accords-de-coalition/
60. Fabien Roussel 2027, https://www.fabienroussel2027.fr/
61. LETTRE DE FABIEN ROUSSEL, https://www.fabienroussel2027.fr/document/5LP5YG4kr2A5zyd9e3JQtm/lettre-rn-fabienroussel-bat.pdf
62. Loi de programmation fiscale sur dix ans | attalpresident.fr, https://attalpresident.fr/programme/mesures/loi-de-stabilite-fiscale
63. Aucune hausse d'impôts pendant 5 ans | Gabriel Attal 2027, https://attalpresident.fr/programme/mesures/aucune-hausse-impots
64. Finances publiques — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/comptes-publics
65. Taxe Zucman ou les habits neufs du vieux collectivisme, https://www.unenouvelleenergie.fr/taxe-zucman-ou-les-habits-neufs-du-vieux-collectivisme/
66. Nos propositions sur le travail et la compétitivité - Les Républicains, https://republicains.fr/actualites/2026/01/07/nos-propositions-sur-le-travail-et-la-competitivite/
67. Présidentielle 2027 : pauvreté, pouvoir d'achat, logement… Le Pen, https://www.publicsenat.fr/actualites/politique/presidentielle-2027-pauvrete-pouvoir-dachat-logement-le-pen-melenchon-glucksmann-retailleau-attal-confrontent-leurs-visions-de-la-solidarite-aux-restos
68. Budget : « Il faut que l'Etat puisse se serrer la ceinture avant même, https://www.publicsenat.fr/actualites/politique/budget-il-faut-que-letat-puisse-se-serrer-la-ceinture-avant-meme-de-faire-la-poche-des-francais-tacle-bruno-retailleau
69. #NDA2017 - Debout La France, https://www.debout-la-france.fr/sites/default/files/nda-mif.pdf
70. 25 propositions de Debout la France pour le “Made in France”, https://www.debout-la-france.fr/actualite/mif-19/
71. lettre_retraites.pdf - Debout La France, https://www.debout-la-france.fr/sites/default/files/lettre_retraites.pdf
72. Plan Pauvreté : le compte n'y est pas - Debout La France, https://www.debout-la-france.fr/actualite/plan-pauvrete-le-compte-ny-est-pas/
73. L'impôt sur la fortune financière proposé par le RN - Public Sénat, https://www.publicsenat.fr/actualites/economie/limpot-sur-la-fortune-financiere-propose-par-le-rn-une-mesure-pour-faire-plaisir-aux-proprietaires
74. Présidentielle: les programmes des candidats en dix points clefs, https://www.publicsenat.fr/actualites/politique/presidentielle-les-programmes-des-candidats-en-dix-points-clefs-57385
75. La France insoumise publie son plan pour reconstruire notre, https://melenchon2027.fr/communiques/plan-sante/
76. Fabien Roussel a présenté ses propositions pour les services, https://www.fabienroussel2027.fr/posts/5tHR4qvXwIusYzXgz6LCJs/fabien-roussel-a-presente-ses-propositions-pour-les-services-publics-au-grand-oral-de-franceinfo
77. Les collectivités territoriales ne doivent pas être les victimes, https://place-publique.eu/posts/4z0TN7HqOYqkKxHa6WygSB/les-collectivites-territoriales-ne-doivent-pas-etre-les-victimes-expiatoires-de-la-politique-de-rigueur-budgetaire-du-gouvernement
78. Révolution pour sortir des énergies fossiles : les premiers 100 jours, https://glucks2027.fr/wp-content/uploads/2026/11/livret_100_jours_revolution_ecologique_accessible.pdf
79. Raphaël Glucksmann - Sa lettre aux Français - Place publique, https://place-publique.eu/posts/2fgDdljEIy36rgxBjRyiQZ/raphael-glucksmann-sa-lettre-aux-francais
80. Banlieues : Recoudre la France — Dominique de Villepin, https://lafrancehumaniste.fr/articles/recoudre-la-france.html
81. Vers une protection sociale rénovée - La France Humaniste, https://lafrancehumaniste.fr/articles/protection-sociale.html
82. Nos mesures, public par public | attalpresident.fr, https://attalpresident.fr/programme/publics
83. Attal présente sa vision : « Prenons un temps d'avance », https://attalpresident.fr/actualites/gabriel-attal-presente-sa-vision-pour-la-france-prenons-un-temps-davance
84. Finances publiques — les mesures annoncées | Gabriel Attal 2027, https://attalpresident.fr/programme/thematiques/finances-publiques
85. Réforme territoriale : supprimer un échelon | attalpresident.fr, https://attalpresident.fr/programme/mesures/big-bang-territorial
86. Le programme pour 2027 - Nouvelle Énergie, https://www.unenouvelleenergie.fr/notre-programme/
87. Quel candidat à la présidentielle 2027 veut réduire le nombre de, https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reduire-le-nombre-de-fonctionnaires/
88. Bruno Retailleau : « Ce budget, c'est le hold-up du siècle, https://republicains.fr/actualites/2025/11/24/bruno-retailleau-ce-budget-cest-le-hold-up-du-siecle/
89. La paupérisation des fonctionnaires est en marche - Debout La France, https://www.debout-la-france.fr/actualite/la-pauperisation-des-fonctionnaires-est-en-marche/
90. Économie et finances - Debout La France, https://www.debout-la-france.fr/projet/economie-travail/
91. Action publique 2022 : En marche vers la destruction de la fonction, https://www.debout-la-france.fr/actualite/action-publique-2022-en-marche-vers-la-destruction-de-la-fonction-publique/
92. Rassemblement National - « Monsieur le Premier ministre, rien de, https://rassemblementnational.fr/communiques/monsieur-le-premier-ministre-rien-de-justifie-le-plasticage-de-la-fonction-publique
93. Permis de conduire gratuit, exonération d'impôt jusqu'à 30 ans, https://lcp.fr/actualites/permis-de-conduire-gratuit-exoneration-d-impot-jusqu-a-30-ans-comment-le-rn-veut
94. Présidentielle : combien coûtent les programmes des candidats ?, https://www.publicsenat.fr/actualites/politique/election-presidentielle-combien-coutent-les-programmes-des-candidats-200326
95. Présidentielle 2027 : santé, justice, éducation, culture…Que retenir, https://www.publicsenat.fr/actualites/politique/presidentielle-2027-sante-justice-education-cultureque-retenir-du-grand-oral-des-candidats-sur-les-services-publics
96. bernay-vernon-l-ars-inaugure-coupe-des-rubans ... - Reconquête Eure, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
97. Dans les entreprises Migrants Jeunes en lutte, https://www.lutte-ouvriere.org/medias/journalnumero/fichiers/2026/12/3045-web.pdf
98. Mise en page 1 - NationBuilder, https://www.pcf.fr/
99. LA VOIX DU NORD – Édouard Philippe alerte sur l'avenir de l, https://www.edouardphilippe.fr/actualites/dans-la-voix-du-nord-edouard-philippe-alerte-sur-l-avenir-de-l-automobile
100. Pouvoir d'achat : simulez le programme de David Lisnard, https://simulateur-lisnard2027.fr/simulateurs/pouvoir-achat/
101. Que ferait David Lisnard des 200 milliards d'économies annoncés, https://www.unenouvelleenergie.fr/questions/que-ferait-david-lisnard-des-200-milliards-d-economies/
102. À la Foire de Châlons, David Lisnard défend une agriculture libérée, https://www.unenouvelleenergie.fr/a-la-foire-de-chalons-david-lisnard-defend-une-agriculture-liberee-des-impots-de-production-et-de-la-bureaucratie/
103. PRODUIRE, https://republicains.fr/wp-content/uploads/2026/02/LR_Produire_Plus_LIVRET.pdf
104. Produire en France, https://www.debout-la-france.fr/projet/produire-en-france/
105. Perpignan : "Candidate hors catégorie" : Nathalie Arthaud (LO) en, https://www.lutte-ouvriere.org/portail/revue-de-presse/candidate-hors-categorie-nathalie-arthaud-lo-meeting-perpignan-presenter-programme-lutte-210283.html
106. Interview de Boris Guignard, candidat : ”Augmenter les salaires est, https://www.lutte-ouvriere.org/portail/revue-de-presse/en-regions-paca-corse-presse-interview-de-boris-guignard-candidat-augmenter-les-salaires-est-une-necessite-et-ny-arrivera-que-par-349671.html
107. L'essentiel des programmes des "petits" candidats - Public Sénat, https://www.publicsenat.fr/actualites/politique/l-essentiel-des-programmes-des-petits-candidats-58713
108. Les contributions citoyennes sur le programme - Mélenchon 2027, https://melenchon2027.fr/construction-programme/
109. Synthèse des contributions - Mélenchon 2027, https://melenchon2027.fr/synthese-des-contributions/
110. PLFSS 2026 : Place publique salue l'adoption dans le compromis, https://place-publique.eu/posts/3J26W05Op4w8TET9qJDYtP/plfss-2026-place-publique-salue-l-adoption-dans-le-compromis-parlementaire-du-budget-de-la-securite-sociale-par-l-assemblee-nationale
111. Fiscalité, école, immigration : ce que propose Raphaël Glucksmann, https://www.publicsenat.fr/actualites/politique/fiscalite-ecole-immigration-ce-que-propose-raphael-glucksmann
112. Reculer ou avancer l'âge légal, avec ou sans capitalisation, https://www.publicsenat.fr/actualites/politique/reculer-ou-avancer-lage-legal-avec-ou-sans-capitalisation-ce-que-proposent-les-principaux-candidats-a-lelection-presidentielle-sur-les-retraites
113. Présidentielle: Raphaël Glucksmann dévoile les premières lignes, https://lcp.fr/actualites/presidentielle-raphael-glucksmann-devoile-les-premieres-lignes-de-son-possible-programme
114. Un projet, une méthode : 20 propositions de Dominique de Villepin, https://lafrancehumaniste.fr/programme/mesures.html
115. Travail — les mesures annoncées | Gabriel Attal 2027, https://attalpresident.fr/programme/thematiques/travail
116. Retraites : Édouard Philippe sort du bois et propose un âge de, https://www.publicsenat.fr/actualites/politique/retraites-edouard-philippe-sort-du-bois-et-propose-un-age-de-depart-a-65-ans
117. Retraites — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/retraites
118. votre bilan personnalisé - Simulateur Lisnard 2027, https://simulateur-lisnard2027.fr/simulateurs/bilan/
119. Que pense David Lisnard du système de retraite par répartition, https://www.unenouvelleenergie.fr/questions/que-pense-david-lisnard-du-systeme-de-retraite-par-repartition/
120. Quel candidat à la présidentielle 2027 veut sauver le système de, https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-sauver-le-systeme-de-retraites/
121. « En l'état, le projet de budget est invotable » - Les Républicains, https://republicains.fr/actualites/2025/10/22/bruno-retailleau-en-letat-le-projet-de-budget-est-invotable/
122. Archives des articles du 17 novembre 2026 - Public Sénat, https://www.publicsenat.fr/archives/2026/11/17
123. Retraites - Debout La France, https://www.debout-la-france.fr/projet/retraites/
124. La réforme des retraites du RN suscite la critique de certains candidats, https://www.publicsenat.fr/actualites/politique/catalogue-de-contradictions-vaste-arnaque-financiere-la-reforme-des-retraites-du-rn-suscite-la-critique-de-certains-candidats
125. Le Var au cœur de ce début de campagne - Reconquête Var, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
126. Le RN et les retraites : précaires et chômeurs visés - Lutte Ouvrière, https://www.lutte-ouvriere.org/journal/article/rn-retraites-precaires-chomeurs-vises-209964.html
127. Chapitre 1 : À chacun selon ses besoins - Mélenchon 2027, https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1/
128. Programme du Front populaire (PDF), https://melenchon2027.fr/wp-content/uploads/2026/04/PROGRAMME-FRONT-POPULAIRE.pdf
129. Les marchés – Le billet de Gérard Streiff - Site Internet du PCF, https://www.pcf.fr/les_marches_billet_gerard_streiff
130. Le progrès social à l'heure de la grande transformation du monde, https://lafrancehumaniste.fr/articles/la-grande-transformation-du-monde.html
131. Retraite : une part de capitalisation fléchée vers l'innovation, https://attalpresident.fr/programme/mesures/capitalisation-startups
132. Augmenter les salaires | Gabriel Attal 2027, https://attalpresident.fr/programme/urgences/augmenter-les-salaires
133. David Lisnard est-il favorable à la retraite par capitalisation, https://www.unenouvelleenergie.fr/questions/david-lisnard-est-il-favorable-a-la-retraite-par-capitalisation/
134. Dupont-Aignan juge possible de résorber le déficit des retraites, https://www.publicsenat.fr/actualites/politique/dupont-aignan-juge-possible-de-resorber-le-deficit-des-retraites-147236
135. Dossier Jordan Bardella - Public Sénat, https://www.publicsenat.fr/dossier/jordan-bardella
136. Votez Nathalie Arthaud, votez pour le camp des travailleurs, https://www.lutte-ouvriere.org/portail/editoriaux/votez-nathalie-arthaud-votez-pour-le-camp-des-travailleurs-249529.html
137. Darmanin Ministre de la pensée unique Chantiers des JO Sous, https://www.lutte-ouvriere.org/medias/journalnumero/fichiers/2023/10/LO2882.pdf
138. Archives des Non classé - Page 4 sur 4 - Fédération de la Nièvre - 58, https://nievre.pcf.fr/category/non-classe/page/4/
139. Discours de Fabien Roussel - Journée d'été du PCF - Malo-les-Bains, https://www.pcf.fr/discours_de_fabien_roussel_journ_e_d_t_du_pcf_malo_les_bains
140. Archives des Département - Page 76 sur 77, https://po.pcf.fr/categorie/departement/page/76/
141. 200 à 500 euros nets de plus par mois pour les enseignants, https://attalpresident.fr/programme/mesures/revalorisation-salaires-professeurs
142. Frontières : le programme de Gabriel Attal | attalpresident.fr, https://attalpresident.fr/programme/frontieres
143. Sécurité — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/securite
144. Le Sénat réduit le budget du RSA de 220 millions pour s'adapter à, https://www.publicsenat.fr/actualites/parlementaire/le-senat-reduit-le-budget-du-rsa-de-220-millions-pour-sadapter-a-une-reforme-finalement-rejetee
145. Quel candidat à la présidentielle 2027 veut regrouper les aides, https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-regrouper-les-aides-sociales-en-une-allocation-unique/
146. L'ambition française : le programme | Nouvelle Énergie, https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/
147. Je ne veux pas être assimilé au macronisme - Les Républicains, https://republicains.fr/actualites/2026/04/15/je-ne-veux-pas-etre-assimile-au-macronisme/
148. APL, retraites, fonctionnaires… Que contient le budget adopté par le, https://www.publicsenat.fr/actualites/parlementaire/apl-retraites-fonctionnaires-que-contient-le-budget-adopte-par-le-senat-pour-2027
149. Santé - Debout La France, https://www.debout-la-france.fr/projet/sante/
150. Ce que l'on sait de la réforme du RSA qui arrivera au Parlement en, https://www.publicsenat.fr/actualites/emploi/ce-que-lon-sait-de-la-reforme-du-rsa-qui-arrivera-au-parlement-en-juin
151. Reconquête se félicite du versement du RSA sous conditions, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
152. Réponse de Nathalie Arthaud à l'Association de citoyens contre les, https://www.lutte-ouvriere.org/medias/presentation/fichiers/2022/03/Deserts-medicaux.pdf
153. Présidentielle : quelle réforme de la santé pour les candidats ? | LCP, https://lcp.fr/actualites/presidentielle-quelle-reforme-de-la-sante-pour-les-candidats-107247
154. RECONSTRUIRE - Mélenchon 2027, https://melenchon2027.fr/wp-content/uploads/2026/11/plan_SANTE_lowres.pdf
155. Recrutement de 100 000 personnels de santé - Fabien Roussel, https://www.fabienroussel2027.fr/pages/4GXIWJ1tKQath0yOFZVBtj/recrutement-de-100-000-personnels-de-sante
156. La santé au cœur de la visite de Fabien Roussel, https://www.pcf.fr/la_sant_au_c_ur_de_la_visite_de_fabien_roussel
157. Écologie, emplois : donner un cap clair à l'industrie française., https://place-publique.eu/posts/PYrrh7W5julSvYII6cS2w/ecologie-emplois-donner-un-cap-clair-a-l-industrie-francaise
158. Santé et environnement : pour une exception sanitaire française, https://lafrancehumaniste.fr/articles/sante-et-environnement.html
159. Une réponse médicale en 48 heures pour chaque Français, https://attalpresident.fr/programme/mesures/reponse-medicale-48-heures
160. Santé — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/sante
161. Quel candidat à la présidentielle 2027 veut améliorer l'accès aux, https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-ameliorer-l-acces-aux-soins-hors-des-grandes-villes/
162. Comment David Lisnard compte-t-il lutter contre les déserts médicaux, https://www.unenouvelleenergie.fr/questions/comment-david-lisnard-compte-t-il-lutter-contre-les-deserts-medicaux/
163. « Le chef de l'État doit prendre acte de son échec » | Nouvelle Énergie, https://www.unenouvelleenergie.fr/le-chef-de-letat-doit-prendre-acte-de-son-echec/
164. Défendre la médecine libérale pour l'avenir de notre santé, https://www.unenouvelleenergie.fr/defendre-la-medecine-liberale-pour-lavenir-de-notre-sante/
165. Déserts médicaux : une proposition de loi LR pour renforcer l'offre, https://www.publicsenat.fr/actualites/politique/deserts-medicaux-une-proposition-de-loi-lr-pour-renforcer-loffre-de-soins-dans-les-territoires
166. La commune, cellule protectrice du monde rural - Debout La France, https://www.debout-la-france.fr/actualite/la-commune-cellule-protectrice-du-monde-rural/
167. Nicolas Dupont-Aignan dévoile ses propositions contre la, https://www.debout-la-france.fr/actualite/nicolas-dupont-aignan-devoile-ses-propositions-contre-la-desertification-medicale/
168. Les principales mesures du programme de Marine Le Pen, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
169. L'HÔPITAL DE LAVAL FERME ENCORE 10 LITS EN PSYCHIATRIE, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
170. Le système de santé, malade de la financiarisation - Lutte Ouvrière, https://www.lutte-ouvriere.org/clt/le-systeme-de-sante-malade-de-la-financiarisation.html
171. Barnier à l'hôpital : des promesses... d'économies - Lutte Ouvrière, https://www.lutte-ouvriere.org/journal/article/barnier-lhopital-promesses-deconomies-177823.html
172. Hôpitaux: Rabault (PS) réclame 500 millions d'euros, Roussel (PCF, https://www.publicsenat.fr/actualites/politique/hopitaux-rabault-ps-reclame-500-millions-d-euros-roussel-pcf-un-moratoire-des
173. La santé en partage — Projet France 2027, https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-13.html
174. Assistant médical IA pour chaque Français | Gabriel Attal 2027, https://attalpresident.fr/programme/mesures/assistant-medical-ia
175. Grand meeting d'Édouard Philippe à l'Adidas Arena !, https://www.edouardphilippe.fr/actualites/grand-meeting-edouard-philippe-adidas-arena
176. Santé : le programme pour 2027 | Nouvelle Énergie, https://www.unenouvelleenergie.fr/notre-programme/sante/
177. Quel candidat à la présidentielle 2027 propose une réforme de l, https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-une-reforme-de-l-hopital-public/
178. Quel est le diagnostic de David Lisnard sur l'hôpital - Nouvelle Énergie, https://www.unenouvelleenergie.fr/questions/quel-est-le-diagnostic-de-david-lisnard-sur-l-hopital/
179. Retraites : « C'est le retour du rêve socialiste des années Mitterrand, https://republicains.fr/actualites/2025/11/14/retraites-cest-le-retour-du-reve-socialiste-des-annees-mitterrand/
180. L'hôpital public s'effondre mais Emmanuel Macron regarde ailleurs, https://www.debout-la-france.fr/actualite/lhopital-public-seffondre-mais-emmanuel-macron-regarde-ailleurs/
181. Santé : protégeons les Français ! » : discours de Marine Le Pen, https://rassemblementnational.fr/discours/sante-protegeons-les-francais-discours-de-marine-le-pen
182. Hôpitaux: Marine Le Pen veut augmenter le nombre de titulaires et, https://www.publicsenat.fr/actualites/politique/hopitaux-marine-le-pen-veut-augmenter-le-nombre-de-titulaires-et-les-salaires
183. hopital gestion au doigt mouillé! - Reconquête, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
184. Uniforme scolaire : cachez ces inégalités que je ne saurais voir, https://www.lutte-ouvriere.org/portail/breves/uniforme-scolaire-cachez-ces-inegalites-que-je-ne-saurais-voir-468155.html
185. Uniforme à l'école : n'est pas Harry Potter qui veut - Lutte Ouvrière, https://www.lutte-ouvriere.org/journal/article/uniforme-lecole-nest-harry-potter-veut-194611.html
186. Nathalie Arthaud - Lutte Ouvrière, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
187. Chapitre 2 : Élever le niveau d'éducation et de savoirs, https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre2/
188. i. grandir en macronie - Mélenchon 2027, https://melenchon2027.fr/wp-content/uploads/2026/11/PLAN-ENFANCE_ST.pdf
189. Éditorial - NationBuilder, https://www.pcf.fr/
190. Fondamentaux ou fondements ? Former à exécuter ou à concevoir ?, https://www.pcf.fr/
191. Projet institutions : 20 propositions de Dominique de Villepin, https://lafrancehumaniste.fr/programme/institutions.html
192. Refonder l'école pour refaire société — Dominique de Villepin, https://lafrancehumaniste.fr/articles/refonder-lecole-pour-refaire-societe.html
193. L'uniforme au collège et au lycée | Gabriel Attal 2027, https://attalpresident.fr/programme/mesures/uniforme-college-et-lycee
194. Éducation — mesures et propositions des jeunes, https://attalpresident.fr/programme/thematiques/education
195. École — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/ecole
196. L'école : vos questions, les réponses d'Édouard Philippe, https://www.edouardphilippe.fr/questions-reponses/ecoles
197. Quel candidat à la présidentielle 2027 veut supprimer la carte scolaire, https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-la-carte-scolaire/
198. École : le programme pour 2027 - Nouvelle Énergie, https://www.unenouvelleenergie.fr/notre-programme/education/
199. Uniformes obligatoires à l'école : une proposition de loi déposée au, https://www.publicsenat.fr/actualites/politique/uniformes-obligatoires-a-l-ecole-une-proposition-de-loi-deposee-au-senat-231733
200. Emeutes : les réponses musclées des LR face au « délitement de l, https://www.publicsenat.fr/actualites/politique/emeutes-les-reponses-musclees-des-lr-face-au-delitement-de-lautorite
201. Éducation - Les Républicains, https://republicains.fr/wp-content/uploads/2026/09/LR_Ecole_vF.pdf
202. Éducation - Debout La France, https://www.debout-la-france.fr/projet/instruction-publique/
203. Tenue uniforme à l'école : une mesure républicaine, https://rassemblementnational.fr/communiques/tenue-uniforme-a-lecole-une-mesure-republicaine
204. Pour Marine Le Pen, l'enjeu d'une rentrée politique à pas de velours, https://www.publicsenat.fr/actualites/politique/pour-marine-le-pen-lenjeu-dune-rentree-politique-a-pas-de-velours
205. Uniforme à l'école une proposition de Reconquête! en 2022, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
206. Atteintes à la laïcité : l'uniforme à l'école serait-il un rempart ? ou, https://www.publicsenat.fr/actualites/politique/atteintes-a-la-laicite-l-uniforme-a-l-ecole-serait-il-un-rempart-ou-un-fantasme
207. Faux débats sur la carte scolaire : Il faut des crédits pour l'éducation, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
208. Assouplissement de la carte scolaire : Accroissement des inégalités, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
209. Ecole : le sénateur Pierre Ouzoulias souhaite conditionner les, https://www.publicsenat.fr/actualites/politique/ecole-le-senateur-pierre-ouzoulias-souhaite-conditionner-les-financements-du
210. Archives des articles du 2 décembre 2026 - Public Sénat, https://www.publicsenat.fr/archives/2026/12/02
211. Quel candidat à la présidentielle 2027 veut donner leur autonomie, https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-donner-leur-autonomie-aux-etablissements-scolaires/
212. Le renouveau civique : le programme | Nouvelle Énergie, https://www.unenouvelleenergie.fr/notre-programme/generer-un-renouveau-civique/
213. Quel candidat à la présidentielle 2027 propose le crédit scolarité, https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-le-credit-scolarite/
214. Ne jouons pas l'avenir de nos enfants avec la carte scolaire, https://www.debout-la-france.fr/actualite/ne-jouons-pas-lavenir-de-nos-enfants-avec-la-carte-scolaire/
215. INDIGNATION DEVANT LE BLOCAGE D'UN LYCÉE PRIVÉ PAR, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
216. Réponse de Nathalie ARTHAUD à Réseau Sortir du nucléaire, https://www.lutte-ouvriere.org/medias/presentation/fichiers/2022/03/Reseau-sortir-du-nucleaire.pdf
217. Réponse aux mensonges de Terra Nova sur notre programme énergie, https://melenchon2027.fr/actualites/reponse-aux-mensonges-de-terra-nova-sur-notre-programme-energie/
218. Européennes 2024 : revivez les temps forts du débat entre les, https://www.publicsenat.fr/actualites/politique/direct-elections-europeennes-2024-suivez-le-grand-debat-entre-les-tetes-de-liste
219. Sortir des fossiles pour retrouver notre souveraineté, https://glucks2027.fr/revolution-ecologique/souverainete/
220. LES PREMIERS 100 JOURS - Raphaël Glucksmann 2027, https://glucks2027.fr/wp-content/uploads/2026/11/livret_progr_revolution_ecologique_2027.pdf
221. Dans la Manche, Gabriel Attal défend le made in France, https://attalpresident.fr/actualites/gabriel-attal-manche-made-in-france-souverainete
222. Agriculture, nucléaire : ce qu'a dit Gabriel Attal à La Manche Libre, https://attalpresident.fr/actualites/gabriel-attal-manche-libre-agriculture-nucleaire
223. Fusion nucléaire : le projet européen d'Attal | attalpresident.fr, https://attalpresident.fr/programme/mesures/fusion-nucleaire-europe
224. Gabriel Attal présente un plan de désendettement et un « Messmer II, https://attalpresident.fr/actualites/gabriel-attal-presente-un-plan-de-desendettement-et-un-messmer-ii-pour-sortir-des-dependances-francaises
225. Logement — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/logement
226. Énergie — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/energie
227. Quel candidat à la présidentielle 2027 veut construire de nouveaux, https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-construire-de-nouveaux-reacteurs-nucleaires/
228. Électricité, https://republicains.fr/wp-content/uploads/2026/05/LR_Electricite_vFF070626.pdf
229. Un référendum pour quels objectifs ? - Debout La France, https://www.debout-la-france.fr/actualite/un-referendum-pour-quels-objectifs/
230. Environnement et Énergie - Debout La France, https://www.debout-la-france.fr/projet/environnement-energie/
231. La consolidation de l'industrie nucléaire française est une priorité, https://rassemblementnational.fr/tribunes-libres/la-consolidation-de-lindustrie-nucleaire-francaise-est-une-priorite-nationale-absolue
232. Communiqué de presse du groupe Rassemblement National, https://rassemblementnational.fr/communiques/communique-de-presse-du-groupe-rassemblement-national-3
233. Marine Le Pen défend la liberté d'expression sur Internet, https://rassemblementnational.fr/videos/marine-le-pen-defend-la-liberte-dexpression-sur-internet
234. Catégorie : Synthèse des contributions - Mélenchon 2027, https://melenchon2027.fr/programme/synthese-des-contributions/
235. Programme partagé - Site Internet du P.C.F., https://www.pcf.fr/programme_partage
236. Énergie — les mesures annoncées | Gabriel Attal 2027, https://attalpresident.fr/programme/thematiques/energie
237. …et la dette climatique | Gabriel Attal 2027, https://attalpresident.fr/programme/urgences/et-la-dette-climatique
238. Quel candidat à la présidentielle 2027 veut réindustrialiser la France, https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reindustrialiser-la-france/
239. ZFE, DPE, Éoliennes…comment en finir avec cette écologie punitive, https://www.debout-la-france.fr/actualite/zfe-dpe-eoliennescomment-en-finir-avec-cette-ecologie-punitive/
240. Maires ruraux, attention au piège de la répartition de la fiscalité en, https://www.debout-la-france.fr/actualite/maires-ruraux-attention-au-piege-de-la-repartition-de-la-fiscalite-en-matiere-deoliennes-terrestres/
241. Le cauchemar des fermes photovoltaïques - Debout La France, https://www.debout-la-france.fr/actualite/le-cauchemar-des-fermes-photovoltaiques/
242. Duel Macron/Le Pen : ce qu'il faut retenir du débat de l'entre-deux, https://www.publicsenat.fr/actualites/politique/direct-suivez-le-debat-d-entre-deux-tours-203223
243. Écologie : que proposent les 12 candidats à la présidentielle ?, https://www.publicsenat.fr/actualites/politique/ecologie-que-proposent-les-12-candidats-a-la-presidentielle-197686
244. La politique écologique conséquente, c'est de renverser le capitalisme, https://www.lutte-ouvriere.org/journal/article/politique-ecologique-consequente-cest-renverser-capitalisme-195948.html
245. Réunions publiques avec Nathalie Arthaud | Portail de Lutte Ouvrière, https://lutte-ouvriere.org/journal/article/reunions-publiques-avec-nathalie-arthaud-210202.html
246. FNSEA : capitalisme agricole | Portail de Lutte Ouvrière, https://www.lutte-ouvriere.org/journal/article/fnsea-capitalisme-agricole-187065.html
247. Restauration de la nature - Mélenchon 2027, https://melenchon2027.fr/programme/plans-investissement/restauration-nature/
248. Réponse de la France insoumise au manifeste pour garantir le droit, https://melenchon2027.fr/actualites/communique/reponse-de-la-france-insoumise-au-manifeste-pour-garantir-le-droit-a-lalimentation/
249. Textile - Mélenchon 2027 : Soutenez ma candidature à l'élection, https://melenchon2027.fr/programme/plans-investissement/textile/
250. Agriculture : la bataille autour de la loi Duplomb n'est pas terminée, https://www.publicsenat.fr/actualites/environnement/agriculture-la-bataille-autour-de-la-loi-duplomb-nest-pas-terminee
251. « Pour l'agriculture, la première menace, c'est l'Ukraine », affirme, https://www.publicsenat.fr/actualites/economie/pour-lagriculture-la-premiere-menace-cest-lukraine-affirme-fabien-roussel
252. Réaction de Raphaël Glucksmann suite à l'adoption de la loi d, https://place-publique.eu/posts/68jyTyNjDww1F2yvJ1c4St/reaction-de-raphael-glucksmann-suite-a-l-adoption-de-la-loi-d-urgence-agricole
253. Loi Duplomb 2 : comment empoisonner nos corps, la terre, et les, https://place-publique.eu/posts/7lmRClDsXTjofdo9fbADvk/loi-duplomb-2-comment-empoisonner-nos-corps-la-terre-et-les-comptes-publics
254. Les combats | Place publique, https://www.place-publique.eu/pages/59EfFYTpFlj2lJhQ92PXsy/les-combats
255. Pour la souveraineté agricole et alimentaire — Dominique de Villepin, https://lafrancehumaniste.fr/articles/souverainete-agricole-et-alimentaire.html
256. Et si on redescendait sur Terre ? L'écologie et l'économie réconciliées, https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-22.html
257. Agriculteurs en colère : Egalim, souveraineté alimentaire, pesticides, https://www.publicsenat.fr/actualites/politique/agriculteurs-en-colere-egalim-souverainete-alimentaire-pesticidesles-nouvelles-annonces-de-gabriel-attal
258. Elections européennes : Jordan Bardella cible Gabriel Attal et tend, https://www.publicsenat.fr/actualites/politique/elections-europeennes-jordan-bardella-cible-gabriel-attal-et-tend-la-main-aux-electeurs-lr
259. Adaptation climatique — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/adaptation-climatique
260. À la Foire de Châlons-en-Champagne, Édouard Philippe défend l, https://www.edouardphilippe.fr/actualites/a-la-foire-de-chalons-en-champagne-edouard-philippe-defend-lagriculture-francaise
261. Agriculture : le programme pour 2027 - Nouvelle Énergie, https://www.unenouvelleenergie.fr/notre-programme/agriculture/
262. AGRICULTURE, https://nouvelle-energie-media-prod.s3.fr-par.scw.cloud/media/legacy/2026/06/AGRICULTURE.pdf
263. Les Républicains, https://republicains.fr/
264. RÉARMER NOTRE - Les Républicains, https://republicains.fr/wp-content/uploads/2026/03/LR_Agriculture.pdf
265. Agriculture - Debout La France, https://www.debout-la-france.fr/projet/agriculture/
266. Agriculture - 2026_01-08 - Debout La France, https://www.debout-la-france.fr/wp-content/uploads/2026/01/Agriculture-2026_01-08_Livret.pdf
267. Interdiction des néonicotinoïdes : la politique pèsera quand même, https://rassemblementnational.fr/communiques/interdiction-des-neonicotinoides-la-politique-pesera-quand-meme-sur-les-abeilles
268. Quand l'intelligence artificielle permet de réduire les épandages de, https://rassemblementnational.fr/communiques/quand-lintelligence-artificielle-permet-de-reduire-les-epandages-de-pesticides
269. L'Union européenne ou le poison du libre-échange, https://rassemblementnational.fr/communiques/lunion-europeenne-ou-le-poison-du-libre-echange
270. Pour une agriculture française libre, protégée et respectée, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
271. ZFE : les voitures de pauvres à la casse | Portail de Lutte Ouvrière, https://www.lutte-ouvriere.org/journal/article/2024-01-03-zfe-les-voitures-de-pauvres-la-casse_728535.html
272. Pollution et ZFE : vrai problème et fausse mesure - Lutte Ouvrière, https://www.lutte-ouvriere.org/journal/article/pollution-zfe-vrai-probleme-fausse-mesure-183156.html
273. ZFE : zones à forte exclusion | Portail de Lutte Ouvrière, https://www.lutte-ouvriere.org/portail/breves/zfe-zones-forte-exclusion-725521.html
274. Compte rendu de la première séance du jeudi 26 novembre 2026, https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2026-2027/premiere-seance-du-jeudi-26-novembre-2026
275. 39e Congrès - Discours de clôture de Fabien Roussel, https://www.pcf.fr/39e_congr_s_discours_de_cloture_de_fabien_roussel
276. Tribune – Canicule : protéger maintenant, transformer durablement., https://place-publique.eu/posts/6tvArFPkh2ZbIZc3Lc3hMT/tribune-canicule-proteger-maintenant-transformer-durablement
277. L'appel des maires contre les ZFE : « Nous refusons que l'écologie s, https://www.unenouvelleenergie.fr/lappel-des-maires-contre-les-zfe-nous-refusons-que-lecologie-simpose-au-mepris-de-certains-citoyens/
278. Bruno Retailleau, auteur/autrice sur Les Républicains, https://republicains.fr/actualites/m/bruno-retailleau/
279. Suppression des ZFE, adoption du test PME et sortie des projets, https://republicains.fr/actualites/2026/01/23/suppression-des-zfe-adoption-du-test-pme-et-sortie-des-projets-industriels-du-zan-linterview-de-remy-pointereau/
280. Victoire contre les Zones à Fortes Exclusions ! - Debout La France, https://www.debout-la-france.fr/actualite/victoire-contre-les-zones-a-fortes-exclusions/
281. L'arrivée des zones à Forte Exclusion (ZFE) - Debout La France, https://www.debout-la-france.fr/actualite/larrivee-des-zones-forte-exclusion-zfe/
282. Compte rendu de la troisième séance du jeudi 08 octobre 2026, https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2026-2027/troisieme-seance-du-jeudi-08-octobre-2026
283. Radars ZFE : les automobilistes ne sont pas des vaches à lait, https://rassemblementnational.fr/communiques/radars-zfe-les-automobilistes-ne-sont-pas-des-vaches-a-lait
284. Victoire contre les ZFE : un combat pour la liberté et la justice sociale, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
285. NON aux ZFE (zone à faible émission) - Reconquête Paris, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
286. Non aux ZFE - Reconquête Meurthe-et-Moselle se mobilise, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
287. Campagne anti ZFE 2025 - Reconquête Allier, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
288. Les étudiants lockoutés | Portail de Lutte Ouvrière, https://www.lutte-ouvriere.org/portail/journal/etudiants-lockoutes-210161.html
289. Loyers : Un encadrement au rabais | Portail de Lutte Ouvrière, https://www.lutte-ouvriere.org/portail/breves/loyers-encadrement-rabais-209283.html
290. Logement social : Diminution programmée | Portail de Lutte Ouvrière, https://www.lutte-ouvriere.org/portail/breves/logement-social-diminution-programmee-191926.html
291. La loi SRU sur le logement social encore réduite : Boutin récidive, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
292. GARANTIR LE DROIT AU LOGEMENT - Mélenchon 2027, https://melenchon2027.fr/wp-content/uploads/2024/02/Livret_UP_09_LOGEMENT-ok.pdf
293. Chapitre 3 : Une France sans déserts de droits - Mélenchon 2027, https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3/
294. Remettre 1 million de logements inoccupés sur le marché des, https://www.fabienroussel2027.fr/pages/3p7Axd7jSoaeJVDVY72OdW/remettre-1-million-de-logements-inoccupes-sur-le-marche-des-residences-principales-et-produire-2-millions-de-logements-en-5-ans
295. Gabriel Attal veut permettre à tous les Français de devenir propriétaire, https://attalpresident.fr/actualites/gabriel-attal-sud-ouest-tous-proprietaires-banque-investissement-logement
296. Garantie universelle des loyers | Gabriel Attal 2027, https://attalpresident.fr/programme/mesures/garantie-universelle-des-loyers
297. Un vrai statut pour le bailleur privé - Gabriel Attal Président, https://attalpresident.fr/programme/mesures/statut-du-bailleur-prive
298. « Quand le bâtiment ne va plus, rien ne va plus » | Nouvelle Énergie, https://www.unenouvelleenergie.fr/quand-le-batiment-ne-va-plus-rien-ne-va-plus/
299. David Lisnard face à la crise du logement : « Il est temps de briser, https://www.unenouvelleenergie.fr/david-lisnard-face-a-la-crise-du-logement-il-est-temps-de-briser-cette-spirale-infernale/
300. POUR TOUTES LES FAMILLES DE FRANCE, https://republicains.fr/wp-content/uploads/2026/05/LR_Famille_vFinale.pdf
301. se loger, https://republicains.fr/wp-content/uploads/2026/05/LR_Logement.pdf
302. LOGEMENT DES ÉTUDIANTS EN CRISE - PRÉCARITÉ, https://www.debout-la-france.fr/actualite/logement-des-etudiants-en-crise-precarite/
303. Logement - Debout La France, https://www.debout-la-france.fr/projet/logement/
304. La France mérite qu'on se batte pour elle. Je veux la sauver avec un, https://www.debout-la-france.fr/wp-content/uploads/2022/07/Programme-general-1.pdf
305. Logement : avec Marine Le Pen, appliquons la priorité nationale., [URL pétition exclue du corpus retenu — voir sources parlementaires et communiqués officiels RN]
306. Quartiers populaires : que proposent Emmanuel Macron et Marine, https://www.publicsenat.fr/actualites/politique/quartiers-populaires-que-proposent-emmanuel-macron-et-marine-le-pen-203368
307. Loi SRU à Allauch : une politique injuste pour nos communes, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
308. Travailleurs immigrés : la société repose sur eux - Lutte Ouvrière, https://www.lutte-ouvriere.org/journal/article/2023-12-13-travailleurs-immigres-la-societe-repose-sur-eux_728195.html
309. La loi Immigration, inspirée par l'extrême droite, contre tous les, https://www.lutte-ouvriere.org/portail/mensuel/2024-01-21-la-loi-immigration-inspiree-par-lextreme-droite-contre-tous-les-travailleurs_728849.html
310. Comment nous allons faire des dits Outre-mer les avant-postes du, https://melenchon2027.fr/programme/plans-thematiques/outre-mer/
311. Chapitre 4 : Faire triompher l'égalité contre le racisme et les, https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre4/
312. Le webzinne du PCF 66. Le RN, faux remède des travailleurs, vrai, https://po.pcf.fr/national/le-webzinne-du-pcf-66-le-rn-faux-remede-des-travailleurs-vrai-cadeau-aux-fortunes/
313. Législatives : la gauche unie derrière un programme commun, https://www.publicsenat.fr/actualites/politique/legislatives-la-gauche-unie-derriere-un-programme-commun
314. Etat d'urgence démocratique : changeons enfin les règles du jeu, https://place-publique.eu/posts/1TRzmUsMmCenB0fdfA1G1d/etat-d-urgence-democratique-changeons-enfin-les-regles-du-jeu
315. La République courageuse — Projet France 2027, https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-6.html
316. Immigration — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/immigration
317. Outre-mer — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/outre-mer
318. Immigration : le programme pour 2027 - Nouvelle Énergie, https://www.unenouvelleenergie.fr/notre-programme/immigration/
319. « Je suis pour un État fort là où il est nécessaire » | Nouvelle Énergie, https://www.unenouvelleenergie.fr/je-suis-pour-un-etat-fort-la-ou-il-est-necessaire/
320. « Le macronisme s'achèvera avec Emmanuel Macron » - Les, https://republicains.fr/actualites/2025/07/23/bruno-retailleau-le-macronisme-sachevera-avec-emmanuel-macron/
321. En France, la seule cour suprême, c'est le peuple. Je lui donnerai le, https://republicains.fr/actualites/2026/09/02/en-france-la-seule-cour-supreme-cest-le-peuple-je-lui-donnerai-le-dernier-mot/
322. Immigration et assimilation - Debout La France, https://www.debout-la-france.fr/projet/immigration-et-assimilation/
323. "Il faut supprimer le droit du sol partout dans le pays !" · Boulevard, https://www.debout-la-france.fr/actualite/il-faut-supprimer-le-droit-du-sol-partout-dans-le-pays-%C2%B7-boulevard-voltaire-17-02-24/
324. Réclamons la suppression du droit du sol. Signez la pétition, [URL pétition exclue du corpus retenu — voir sources parlementaires et communiqués officiels RN]
325. Il faut supprimer le droit du sol sur l'ensemble du territoire français, https://rassemblementnational.fr/videos/il-faut-supprimer-le-droit-du-sol-sur-lensemble-du-territoire-francais
326. Supprimons le droit du sol automatique - Rassemblement National, [URL pétition exclue du corpus retenu — voir sources parlementaires et communiqués officiels RN]
327. VALENCIENNES, THÉÂTRE D'UNE ATTAQUE AU COUTEAU, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
328. Réseau de passeurs de migrants démantelés dans les Vosges, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
329. Fête de Lutte ouvrière 2026 : discours de Nathalie Arthaud (dimanche), https://www.lutte-ouvriere.org/portail/brochures/fete-lutte-ouvriere-2026-discours-nathalie-arthaud-dimanche-194655.html
330. Immigration : Fabien Roussel propose la régularisation de tous les, https://www.publicsenat.fr/actualites/politique/immigration-fabien-roussel-propose-la-regularisation-de-tous-les-travailleurs-sans
331. Immigration: une tribune de la gauche et d'une partie de la majorité, https://www.publicsenat.fr/actualites/politique/immigration-une-tribune-de-la-gauche-et-dune-partie-de-la-majorite-pour-mettre-la-pression-sur-le-gouvernement
332. Présidentielle : que proposent les candidats sur l'immigration ?, https://www.publicsenat.fr/actualites/politique/presidentielle-que-proposent-les-candidats-sur-l-immigration-201088
333. Immigration : cessons de mentir aux Français. - Place publique, https://place-publique.eu/posts/1PnqqJt9E3HINlmytLrCdh/immigration-cessons-de-mentir-aux-francais
334. Sur LCI, Attal appelle au rassemblement et à la primaire, https://attalpresident.fr/actualites/sur-lci-gabriel-attal-appelle-au-rassemblement-et-defend-sa-vision-pour-la-france
335. David Lisnard veut-il rétablir le délit de séjour irrégulier, https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-retablir-le-delit-de-sejour-irregulier/
336. Sécurité, immigration… David Lisnard révèle son programme, https://www.unenouvelleenergie.fr/securite-immigration-david-lisnard-revele-son-programme-presidentiel-au-figaro-magazine/
337. Ma candidature ira jusqu'au bout - Les Républicains, https://republicains.fr/actualites/2026/05/31/ma-candidature-ira-jusquau-bout/
338. La France condamnée pour contrôle au faciès par la CEDH, https://www.publicsenat.fr/actualites/societe/la-france-condamnee-pour-controle-au-facies-par-la-cedh-la-prochaine-etape-cest-lonu-que-faut-il-pour-que-la-france-prenne-en-main-le-sujet
339. Immigration : « Je poursuivrai la politique de fermeté qui a été, https://www.publicsenat.fr/actualites/politique/je-poursuivrai-la-politique-de-fermete-qui-a-ete-menee-par-bruno-retailleau-promet-laurent-nunez
340. Immigration : « On aura totalement transformé le texte initial, https://www.publicsenat.fr/actualites/politique/immigration-on-aura-totalement-transforme-le-texte-initial-se-felicite-bruno-retailleau
341. Comment nous allons reconstruire notre système de santé, https://melenchon2027.fr/programme/plans-thematiques/sante/
342. Immigration clandestine : répondons au désarroi des Français, https://www.debout-la-france.fr/actualite/immigration-clandestine-repondons-au-desarroi-des-francais/
343. RSA DANS L'EURE, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
344. Pour les patrons hors-la-loi : Et pourquoi pas la prison ? | Portail de, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
345. Prisons pour mineurs : indignes | Portail de Lutte Ouvrière, https://lutte-ouvriere.org/portail/breves/prisons-mineurs-indignes-186669.html
346. Peines planchers : Prison à tout prix | Portail de Lutte Ouvrière, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
347. Rétablissement de la police de proximité - Fabien Roussel, https://www.fabienroussel2027.fr/pages/3mvfujJBE0kBlgBlzjyTQ8/retablissement-de-la-police-de-proximite
348. Allons à l'essentiel ! — Projet France 2027 - La France Humaniste, https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-3.html
349. Justice des mineurs : le Sénat adopte le texte de Gabriel Attal et, https://www.publicsenat.fr/actualites/parlementaire/justice-des-mineurs-le-senat-adopte-le-texte-de-gabriel-attal-et-retablit-les-mesures-les-plus-polemiques-0
350. Justice — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/justice
351. LE POINT – Édouard Philippe porte un discours fort sur l'autorité de l, https://www.edouardphilippe.fr/actualites/dans-le-point-edouard-philippe-lie-autorite-de-l-etat-et-avenir-de-la-jeunesse
352. Quel candidat à la présidentielle 2027 a un programme crédible sur, https://www.unenouvelleenergie.fr/questions/quel-candidat-a-un-programme-credible-sur-la-securite/
353. Quelles sont les propositions de David Lisnard sur la sécurité, https://www.unenouvelleenergie.fr/questions/quelles-sont-les-propositions-de-david-lisnard-sur-la-securite/
354. Bruno Retailleau favorable aux courtes peines de prison : « Ce n'est, https://www.publicsenat.fr/actualites/politique/bruno-retailleau-favorable-aux-courtes-peines-de-prison-ce-nest-pas-une-solution-magique
355. Communiqué de Presse : Comment attendre de ceux qui ont créé, https://www.debout-la-france.fr/actualite/communique-de-presse-comment-attendre-de-ceux-qui-ont-cree-les-problemes-quils-puissent-les-resoudre/
356. Justice - Debout La France, https://www.debout-la-france.fr/projet/justice/
357. Discours de Marine Le Pen au Luc-en-Provence, https://rassemblementnational.fr/discours/discours-de-marine-le-pen-au-luc-en-provence
358. Casseurs = payeurs - Rassemblement National, [URL pétition exclue du corpus retenu — voir sources parlementaires et communiqués officiels RN]
359. Loi « casseurs-payeurs » : que contient le texte examiné au Sénat ?, https://www.publicsenat.fr/actualites/parlementaire/loi-casseurs-payeurs-que-contient-le-texte-examine-au-senat
360. SACCAGE DE LA MOITIÉ DES DÉCORATIONS DE NOËL, LE SOIR, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
361. Beauvais : 26 faits de violences contre des agents pénitentiaires, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
362. Violences policières, violences urbaines : les symptômes d'une, https://www.lutte-ouvriere.org/mensuel/article/2023-09-16-violences-policieres-violences-urbaines-les-symptomes-dune-societe-condamnee_726578.html
363. Violences policières : le bilan des LBD | Portail de Lutte Ouvrière, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
364. Pour les salaires, - Lutte Ouvrière, https://www.lutte-ouvriere.org/medias/journalnumero/fichiers/2026/11/3042-web.pdf
365. Chapitre 2 : Libertés publiques et sûreté - Mélenchon 2027, https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre2/
366. Violences du 17 octobre: qui propose quoi sur le 'maintien de l'ordre'?, https://lcp.fr/actualites/violences-du-17-octobre-qui-propose-quoi-sur-le-maintien-de-l-ordre-444073
367. Beauvau de la sécurité : Pour une politique progressiste au service, https://www.pcf.fr/actualite_beauvau_de_la_s_curit_pour_une_politique_progressiste_au_service_de_la_tranquillit_publique
368. Pour l'interdiction des lanceurs de balles de défense, https://www.pcf.fr/pour_l_interdiction_des_lanceurs_de_balles_de_d_fense
369. Chroniques de Dominique de Villepin - La France Humaniste, https://lafrancehumaniste.fr/chroniques.html
370. Quel candidat à la présidentielle 2027 veut renforcer les polices, https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-renforcer-les-polices-municipales/
371. lance Bruno Retailleau - Public Sénat, https://www.publicsenat.fr/actualites/politique/presidentielle-les-francais-ont-le-droit-de-connaitre-les-propositions-concretes-pas-seulement-les-images-des-uns-et-des-autres-lance-bruno-retailleau
372. Duel Bruno Retailleau/Didier Migaud : « Il risque d'y avoir du sang, https://www.publicsenat.fr/actualites/politique/duel-bruno-retailleau-didier-migaud-il-risque-dy-avoir-du-sang-sur-les-murs
373. en 2019, Bruno Retailleau faisait voter sa loi « anti-casseurs, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
374. Sécurité - Debout La France, https://www.debout-la-france.fr/projet/securite/
375. Police nationale : un profond malaise - Debout La France, https://www.debout-la-france.fr/actualite/police-nationale-un-profond-malaise/
376. Je soutiens la police - Rassemblement National, https://rassemblementnational.fr/discours/je-soutiens-la-police
377. La sécurité - Rassemblement National, https://rassemblementnational.fr/documents/projet/projet-la-securite.pdf
378. Le référendum d'initiative citoyenne, nouvelle illusion réformiste, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
379. RIC : aucun référendum ne remplace la mobilisation des travailleurs, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
380. Chapitre 1 : Le pouvoir au peuple - Mélenchon 2027, https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre1/
381. Lettre au peuple de France - Mélenchon 2027, https://melenchon2027.fr/lettre-au-peuple-de-france/
382. Fabien Roussel présente les 10 propositions du PCF pour France, https://www.pcf.fr/actualite_fabien_roussel_pr_sente_les_10_propositions_du_pcf_pour_france
383. Présidentielle : RIC, RIP… 50 nuances de référendums dans les, https://www.publicsenat.fr/actualites/politique/presidentielle-ric-rip-50-nuances-de-referendums-dans-les-programmes-des-candidats
384. Référendum d'initiative citoyenne : mesure «utile» ou «dilatoire» ?, https://www.publicsenat.fr/actualites/politique/referendum-d-initiative-citoyenne-mesure-utile-ou-dilatoire-136433
385. Une journée référendaire par an selon Attal | attalpresident.fr, https://attalpresident.fr/programme/mesures/journee-referendaire-annuelle
386. Mon programme pour la présidentielle | Gabriel Attal 2027, https://attalpresident.fr/programme
387. Que propose David Lisnard sur l'immigration - Nouvelle Énergie, https://www.unenouvelleenergie.fr/questions/que-propose-david-lisnard-sur-l-immigration/
388. Quel candidat à la présidentielle 2027 propose un référendum sur l, https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-un-referendum-sur-l-immigration/
389. L'Heure de vérité : sortir des impasses, retrouver la maîtrise de notre, https://www.unenouvelleenergie.fr/lheure-de-verite-sortir-des-impasses-retrouver-la-maitrise-de-notre-destin/
390. Projet de loi immigration : « On ne s'y retrouve plus - Public Sénat, https://www.publicsenat.fr/actualites/politique/projet-de-loi-immigration-on-ne-sy-retrouve-plus-setonne-bruno-retailleau
391. Refonder et moraliser notre démocratie - Debout La France, https://www.debout-la-france.fr/projet/refonder-et-moraliser-notre-democratie/
392. TOUS ENSEMBLE - Debout La France, https://www.debout-la-france.fr/wp-content/uploads/2022/10/tract-sauvonslafrance_1.pdf
393. Révision de la Constitution : 110 constitutionnalistes rappellent à, https://www.publicsenat.fr/actualites/politique/revision-de-la-constitution-110-constitutionnalistes-rappellent-a-marine-le-pen-et-jean-luc-melenchon-quils-ne-pourront-pas-avoir-recours-au-referendum-via-larticle-11
394. Marine Le Pen détaille sa « révolution référendaire » - Public Sénat, https://www.publicsenat.fr/actualites/politique/marine-le-pen-detaille-sa-revolution-referendaire-202358
395. Marine Le Pen appelle à un « rassemblement national et populaire, https://www.publicsenat.fr/actualites/politique/marine-le-pen-appelle-a-un-rassemblement-national-et-populaire-de-tous-les
396. Lancement d'un Comité national pour un référendum sur l'immigration, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
397. Condition animale | Portail de Lutte Ouvrière, https://www.lutte-ouvriere.org/portail/qui-sommes-nous/qui-sommes-nous-nos-idees-et-positions-politiques-condition-animale
398. Lutte ouvrière dans les élections européennes, [URL antérieure à 2022 exclue par la borne temporelle 2022-01]
399. L'Europe unie, une nécessité, mais une impossibilité sous le, https://www.lutte-ouvriere.org/clt/leurope-unie-une-necessite-mais-une-impossibilite-sous-le-capitalisme.html
400. Chapitre 1 : Se libérer du libéralisme en Europe - Mélenchon 2027, https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre1/
401. Non à la marche à la guerre, oui à la sécurité collective (Fabien, https://www.pcf.fr/posts/2xocLfiOL2BBJ4EkNc2rSL/non-a-la-marche-a-la-guerre-oui-a-la-securite-collective-fabien-roussel
402. Pas de peuple sans nation et pas de nation sans peuple, https://www.pcf.fr/posts/2ms63A68wlEDHIlmMBhdWe/pas-de-peuple-sans-nation-et-pas-de-nation-sans-peuple
403. Non à la défense européenne, oui à la sécurité européenne, https://www.pcf.fr/non_defense_europeenne_oui_securite_europeenne
404. L'impasse dangereuse du fédéralisme nucléaire d'Emmanuel Macron, https://www.pcf.fr/impasse_dangereuse_du_federalisme_nucleaire_de_macron
405. L'Intelligence artificielle de bien commun est… — Projet France 2027, https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-4.html
406. Retrouvons notre levier d'Archimède européen ! — Projet France 2027, https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-10.html
407. Les États-Unis d'Europe | Gabriel Attal 2027, https://attalpresident.fr/programme/france-puissante/les-etats-unis-d-europe
408. Gabriel Attal : pourquoi construire les États-Unis d'Europe, https://attalpresident.fr/actualites/gabriel-attal-responsabilite-generation-etats-unis-europe
409. Gabriel Attal : Europe, Ukraine, IA et finances publiques, https://attalpresident.fr/actualites/gabriel-attal-dans-politico-europe-ukraine-ia-et-finances-publiques-quatre-priorites-pour-preparer-la-france-de-demain
410. Gabriel Attal à Eurosatory : défense et souveraineté, https://attalpresident.fr/actualites/eurosatory-gabriel-attal-presente-sa-strategie-de-souverainete-technologique-et-d-independance-europeenne-au-salon
411. La grande soirée des maires et des élus locaux : plus de 1 000, https://www.edouardphilippe.fr/actualites/la-grande-soiree-des-maires-et-des-elus-locaux-plus-de-1-000-maires-et-elus-reunis-autour-dedouard-philippe
412. Mondial de l'Auto : Édouard Philippe propose un pacte pour la filière, https://www.edouardphilippe.fr/actualites/mondial-de-l-auto-un-pacte-pour-la-filiere-automobile
413. Institutions et dette : le programme | Nouvelle Énergie, https://www.unenouvelleenergie.fr/notre-programme/etre-maitre-de-notre-destin/
414. La dissuasion nucléaire française ne se partage pas, https://republicains.fr/actualites/2026/03/01/la-dissuasion-nucleaire-francaise-ne-se-partage-pas/
415. Il faut faire repartir les migrants illégaux, pas les répartir, https://republicains.fr/actualites/2026/06/16/discussion-sans-filtre-avec-francois-lenglet/
416. Conference de presse sur le projet économique le 12/11/2026, https://www.debout-la-france.fr/evenement/conference-de-presse-sur-le-projet-economique-le-12-11-2026/
417. TRAITE ALTERNATIF POUR UNE EUROPE DES NATIONS ET DES, https://www.debout-la-france.fr/sites/default/files/traite_alternatif_version_finale.pdf
418. La dissuasion engage la Nation. Elle ne se délègue pas., https://rassemblementnational.fr/communiques/la-dissuasion-engage-la-nation-elle-ne-se-delegue-pas
419. Avec son projet « d'Europe des nations », Marine Le Pen veut, https://www.publicsenat.fr/actualites/politique/avec-son-projet-d-europe-des-nations-marine-le-pen-veut-relancer-l-alliance-entre
420. Discours hommage Philippe Séguin - Reconquête Vosges, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
421. tract dernière semaine-BAT.indd, https://www.lutte-ouvriere.org/medias/document/fichiers/2022/04/20220403-tract.pdf
422. Après trois ans de guerre, les brigands qui dirigent le monde prêts à, https://www.lutte-ouvriere.org/portail/editoriaux/apres-trois-ans-guerre-brigands-dirigent-monde-prets-partager-lukraine-186386.html
423. Lutte de classe, https://www.lutte-ouvriere.org/medias/mensuelnumero/fichiers/2023/06/LDC233.pdf
424. Chapitre 2 : Une France indépendante au service de la paix, https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre2/
425. Présidentielle 2027 : Attal, Le Pen et Mélenchon, trois manières de, https://www.publicsenat.fr/actualites/politique/presidentielle-2027-attal-le-pen-et-melenchon-trois-manieres-de-parler-a-un-pays-exaspere
426. Ukraine : Agir pour la Paix, en priorité (Fabien Roussel), https://www.pcf.fr/ukraine_agir_pour_la_paix_en_priorit_fabien_roussel
427. 167 - La France quittera l'Organisation du Traité de l'Atlantique-Nord, https://www.fabienroussel2027.fr/167_la_france_quittera_l_organisation_du_trait_de_l_atlantique_nord_otan_et_demandera_sa_dissolution
428. Face à l'impérialisme américain, l'UE doit imposer sa puissance, https://place-publique.eu/posts/7jOVPzOfBcBE4dTeOa7m25/face-a-l-imperialisme-americain-l-ue-doit-imposer-sa-puissance
429. 'Il ne faut pas que Jean-Luc Mélenchon dirige la France': Raphaël, https://lcp.fr/actualites/il-ne-faut-pas-que-jean-luc-melenchon-dirige-la-france-raphael-glucksmann-met-en-cause
430. « Il ne faut pas oublier qu'une guerre peut en cacher une autre, https://www.publicsenat.fr/actualites/politique/il-ne-faut-pas-oublier-qu-une-guerre-peut-en-cacher-une-autre-alerte-dominique-de
431. Conférence de la Paix — Dominique de Villepin, https://lafrancehumaniste.fr/articles/conference-de-la-paix.html
432. Protégeons les Français, portons la voix de la… — Projet France 2027, https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-11.html
433. Le moment européen : manifeste pour une Europe souveraine, https://lafrancehumaniste.fr/articles/moment-europeen-europe-souveraine.html
434. Porter l'effort de défense à 3 % du PIB en 2032 puis 3,5 % en 2035, https://attalpresident.fr/programme/mesures/effort-de-defense-3-pour-cent-2032-3-5-pour-cent-2035
435. Gabriel Attal : un projet de rupture pour la France, https://attalpresident.fr/actualites/lci-gabriel-attal-defend-un-projet-de-rupture-pour-repondre-aux-grands-defis-du-pays
436. Défense — Le programme — Avec Édouard 2027, https://www.edouardphilippe.fr/programme/defense
437. Discours de David Lisnard pour le 79ème anniversaire de la, https://www.unenouvelleenergie.fr/discours-de-david-lisnard-pour-le-79eme-anniversaire-de-la-liberation-de-cannes/
438. Le Grand Entretien avec David Lisnard – Quelle stratégie pour la, https://www.unenouvelleenergie.fr/le-grand-entretien-avec-david-lisnard-quelle-strategie-pour-la-france-dans-le-nouveau-desordre-mondial/
439. L'unité nationale, première de nos armes - Les Républicains, https://republicains.fr/actualites/2026/07/14/lunite-nationale-premiere-de-nos-armes/
440. Défense nationale - Debout La France, https://www.debout-la-france.fr/projet/defense/
441. Communiqué de Marine Le Pen et Jordan Bardella sur la, https://rassemblementnational.fr/communiques/communique_rn
442. Otan : les propositions des candidats à la présidentielle - Public Sénat, https://www.publicsenat.fr/actualites/politique/otan-les-propositions-des-candidats-a-la-presidentielle-200136
443. Très belle fête nationale à toutes et à tous - Reconquête, [URL locale fédérale exclue du corpus retenu — voir site national https://www.parti-reconquete.fr/]
## Synchronisation corpus V3 (100 questions × 12 candidats)

- Corpus structuré V3.1 (gelé au 13 décembre 2026) : 10 thèmes, 100 questions atomiques (dont 30 en mode Express), 12 candidats, 1 200 paires (dont **960 positions documentées** — 80,0 % — et **240 positions non documentées** codées `null`).
- Silences programmatiques authentiques conservés à `null` (sans extrapolation ni attribution tierce non sourcée) : Éric Zemmour (`45/100` en Complet, `20/30` en Express), Dominique de Villepin (`65/100`, `28/30`), Nicolas Dupont-Aignan (`70/100`, `27/30`) et Nathalie Arthaud (`74/100`, `29/30`) sur les leviers techniques ou institutionnels absents de leurs déclarations vérifiables 2022–2026 (détail complet dans `docs/CHANGELOG-CORPUS.md`).
- Borne temporelle stricte : aucune source antérieure à `2022-01` sans réaffirmation ultérieure ; les sources `2022–2024` sont taguées `historical_2022_2024` et distinguées des engagements 2025–2026.

### Extraits factuels additionnels synchronisés (2025–2026)
- **David Lisnard (meeting de Lyon, 13 décembre 2026, LCP)** : « "Nous allons réhabiliter le travail", a lancé David Lisnard, qui souhaite diminuer la CSG des actifs, supprimer les cotisations sociales pendant douze mois pour les jeunes entrepreneurs, "sortir du carcan rigide des 35 heures" ou encore instaurer un contrat de travail unique. » — https://lcp.fr/actualites/a-lyon-david-lisnard-fait-le-plein-et-veut-faire-voler-en-eclats-le-scenario-d-un-duel
- **Jean-Luc Mélenchon (Le Goût du futur / plan urgence éducation LFI, septembre 2026, LCP & melenchon2027.fr)** : « Adopter un plan pluriannuel de recrutement pour l’ensemble des concours » et « une hausse de 20 % dès la première année » sur les salaires enseignants. — https://lcp.fr/actualites/50-milliards-pour-renover-les-ecoles-salaires-en-hausse-de-20-le-plan-de-lfi-pour-l
- **Bruno Retailleau (Public Sénat, 3 juin 2025)** : Bruno Retailleau a redit sa franche opposition « très ferme, absolue sur ce mode de scrutin » contre la proportionnelle aux législatives. — https://www.publicsenat.fr/actualites/politique/en-agitant-la-menace-de-sa-demission-bruno-retailleau-met-une-pression-tres-forte-sur-le-premier-ministre-pour-avoir-la-peau-de-la-proportionnelle
- **Marine Le Pen (Public Sénat, 30 avril 2025)** : « La proportionnelle est un élément de réparation de la confiance des Français envers leurs représentants ». — https://www.publicsenat.fr/actualites/politique/legislatives-marine-le-pen-prete-a-defendre-le-retour-la-proportionnelle-integrale-de-1986-0
- **Gabriel Attal / Ensemble pour la République (LCP, 30 avril 2025)** : Pierre Cazeneuve (EPR) explique que « le moins pire de ces scrutins est le mode de scrutin uninominal majoritaire à deux tours ». — https://lcp.fr/actualites/proportionnelle-aux-legislatives-francois-bayrou-consulte-les-avis-divergent-sur-le
- **Rassemblement national sur le ZAN (LCP, 28 mai 2025)** : « Les deux amendements portés par le Rassemblement national et la Droite républicaine » visaient à supprimer le ZAN à l’Assemblée nationale. — https://lcp.fr/actualites/zero-artificialisation-nette-des-sols-fin-de-seance-houleuse-a-l-assemblee-avant-la-mise
- **Débat logement Restos du Cœur (Public Sénat, 16 novembre 2026)** : Jean-Luc Mélenchon défend « avec la construction de 400 000 logements sociaux par an » ; Raphaël Glucksmann dénonce une politique de « tri » et de « ségrégation » et « plaide pour relancer la construction de logements sociaux et remettre sur le marché les logements vacants ». — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-pauvrete-pouvoir-dachat-logement-le-pen-melenchon-glucksmann-retailleau-attal-confrontent-leurs-visions-de-la-solidarite-aux-restos
- **LCP — Propositions sur l’école et rémunération des enseignants (21 mars 2022)** : « Fabien Roussel , qui propose " +30% " et un " dégel " du point d'indice » ; « Marine Le Pen veut " revaloriser les salaires des enseignants, du primaire au lycée, de 3% par an pendant cinq ans " ». — https://lcp.fr/actualites/presidentielle-les-candidats-proposent-leur-vision-de-l-ecole-106708

### Sources institutionnelles de cadrage (contextSources)
- Ministère du Travail — Le SMIC (2026-12) — https://travail-emploi.gouv.fr/le-smic-salaire-minimum-de-croissance
- Service-Public — Montant du SMIC au 1er décembre 2026 (2026-12) — https://www.service-public.gouv.fr/particuliers/actualites/A19176
- INSEE — Marché du travail et chômage (2026-11) — https://www.insee.fr/fr/outil-interactif/5367857/tableau/50_MTS/52_CHO
- Vie publique — Loi Plein emploi et droit du travail (2023-12) — https://www.vie-publique.fr/loi/289715-loi-plein-emploi-france-travail-rsa-handicap-du-18-decembre-2023
- INSEE — Effectifs et statut dans la fonction publique (2026-06) — https://www.insee.fr/fr/statistiques/9053525
- Vie publique — Projet de budget 2026 et fiscalité (2025-10) — https://www.vie-publique.fr/discours/300501-roland-lescure-amelie-de-montchalin-15102025-budget-pour-2026
- INSEE — Comptes publics et dette publique 2026 (2026-09) — https://www.insee.fr/fr/statistiques/8732435
- Vie publique — Impôts de production et compétitivité (2024-03) — https://www.vie-publique.fr/en-bref/293356-impots-de-production-un-handicap-pour-le-commerce-physique
- Vie publique — Loi de réforme des retraites 2023 (2023-04) — https://www.vie-publique.fr/loi/287916-loi-reforme-des-retraites-2023-plfss-rectificatif
- Vie publique — Déserts médicaux et régulation d’installation (2025-05) — https://www.vie-publique.fr/loi/298457-deserts-medicaux-regulation-installation-medecins-proposition-loi-garot
- Vie publique — Financement des hôpitaux (2025-01) — https://www.vie-publique.fr/fiches/37927-financement-des-soins-lhopital-la-tarification-lactivite-t2a
- Vie publique — Loi du 18 août 2026 relative à l’aide à mourir (2026-08) — https://www.vie-publique.fr/loi/298544-loi-fin-de-vie-droit-laide-mourir-18-aout-2026
- Vie publique — PMA ouverte à toutes les femmes (2024-01) — https://www.vie-publique.fr/eclairage/19432-pma-la-procreation-medicalement-assistee-ouverte-toutes-les-femmes
- Vie publique — Rapport PMA et GPA (2024-01) — https://www.vie-publique.fr/rapport/35530-assistance-medicale-la-procreation-pma-et-gestation-pour-autrui-gpa
- Vie publique — La législation sur le cannabis (2024-01) — https://www.vie-publique.fr/video/283248-video-la-legislation-sur-le-cannabis
- Vie publique — Carte scolaire et organisation des écoles (2025-07) — https://www.vie-publique.fr/en-bref/299313-baisse-du-nombre-deleves-et-denseignants-quelle-carte-scolaire
- Ministère de l’Enseignement supérieur — Parcoursup (2026-11) — https://www.parcoursup.gouv.fr/
- Vie publique — Loi d’accélération du nucléaire du 22 juin 2023 (2023-06) — https://www.vie-publique.fr/loi/286979-acceleration-du-nucleaire-loi-du-22-juin-2023-epr2
- Vie publique — Le glyphosate en 7 questions (2023-11) — https://www.vie-publique.fr/questions-reponses/291363-glyphosate-tout-comprendre-sur-cet-herbicide-en-7-questions
- Vie publique — Les ZFE en questions (2026-05) — https://www.vie-publique.fr/questions-reponses/297933-zfe-pollution-de-lair-les-zones-faibles-emissions-en-questions
- Vie publique — La loi SRU en 6 questions (2024-05) — https://www.vie-publique.fr/questions-reponses/294111-loi-sru-solidarite-et-renouvellement-urbain-en-6-questions
- Ministère de la Transition écologique — Suivi du ZAN (2026-06) — https://artificialisation.developpement-durable.gouv.fr/mesurer-la-consommation-despaces/cartographie-des-projets-denvergure-nationale
- Vie publique — Interdictions de location et DPE (2025-04) — https://www.vie-publique.fr/loi/297984-passoire-thermique-interdictions-location-assouplies-proposition-de-loi
- Vie publique — Rapport du Sénat sur les concessions autoroutières (2024-11) — https://www.vie-publique.fr/rapport/295954-senat-rapport-preparation-echeance-contrats-de-concessions-autoroutieres
- Vie publique — Régime spécifique outre-mer et Mayotte (2025-05) — https://www.vie-publique.fr/loi/297235-droit-du-sol-mayotte-loi-du-12-mai-2025-acces-la-nationalite-francaise
- Ministère de l’Intérieur — Acquisition de la nationalité française (2026-01) — https://www.immigration.interieur.gouv.fr/devenir-francais/conditions-pour-demander-nationalite-francaise
- Vie publique — Politiques migratoires et titres de séjour (2026-03) — https://www.vie-publique.fr/en-bref/303028-immigration-5-des-titres-de-sejour-pour-regroupement-familial
- Vie publique — Aides sociales et conditions d’accès (2024-09) — https://www.vie-publique.fr/questions-reponses/295493-aide-medicale-de-letat-ame-en-6-questions
- Vie publique — La loi du 9 décembre 1905 sur la laïcité (2025-12) — https://www.vie-publique.fr/fiches/271400-la-loi-du-9-decembre-1905-de-separation-des-eglises-et-de-letat
- Vie publique — Loi sur l’individualisation des peines (abrogation 2014) (2022-01) — https://www.vie-publique.fr/loi/20699-justice-prevention-de-la-recidive-individualisation-des-peines
- Vie publique — L’IGPN et son devenir (2022-06) — https://www.vie-publique.fr/parole-dexpert/285317-police-l-igpn-et-son-devenir
- Vie publique — Le référendum d’initiative partagée (RIP) (2024-01) — https://www.vie-publique.fr/fiches/23968-en-quoi-consiste-le-referendum-dinitiative-partagee-rip
- Vie publique — La représentation proportionnelle en débat (2025-05) — https://www.vie-publique.fr/questions-reponses/298440-representation-proportionnelle-un-mode-de-scrutin-en-debat
- Vie publique — Six questions sur la reconnaissance faciale (2024-06) — https://www.vie-publique.fr/questions-reponses/271221-six-questions-sur-la-reconnaissance-faciale
- Vie publique — Perspectives institutionnelles de l’UE après 2026 (2026-10) — https://www.vie-publique.fr/en-bref/305245-elargissement-de-lue-quelles-perspectives-apres-2026
- Vie publique — Budget de la défense et stratégie européenne (2026-07) — https://www.vie-publique.fr/eclairage/284741-budget-de-la-defense-quelles-etapes-pour-le-porter-5-du-pib
- Vie publique — L’OTAN dans les discours publics (2022-03) — https://www.vie-publique.fr/discours-dans-lactualite/284158-l-otan-dans-les-discours-publics
- France Diplomatie — Soutenir l’Ukraine (2026-09) — https://www.diplomatie.gouv.fr/fr/le-ministere-en-action/promouvoir-une-europe-souveraine/dossiers-europeens/guerre-en-ukraine-l-action-diplomatique-de-la-france/soutenir-l-ukraine-dans-sa-reconstruction
- Vie publique — Reconnaissance par la France de l’État de Palestine (2025-09) — https://www.vie-publique.fr/en-bref/299680-une-reconnaissance-par-la-france-de-letat-de-palestine

### Sources programmatiques, parlementaires et médiatiques synchronisées (positions.json)
- Brochure de campagne Lutte ouvrière (mai 2026) (2026-06) — https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf
- Programme officiel Mélenchon 2027 — Partager les richesses (2026-11) — https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2/
- Site officiel Fabien Roussel 2027 (2026-09) — https://www.fabienroussel2027.fr/pages/7HZjytpL7f7QxpXnHWl7xL/smic-a-2-200-eur-brut-par-mois
- Simulateur officiel Glucksmann 2027 (2026-11) — https://monsalaire.glucks2027.fr/
- Projet économique La France humaniste (2026-11) — https://lafrancehumaniste.fr/programme/economie.html
- Programme officiel Gabriel Attal 2027 — Droit au brut (2026-12) — https://attalpresident.fr/programme/mesures/droit-au-brut
- Site officiel Édouard Philippe 2027 (2026-11) — https://www.edouardphilippe.fr/actualites/au-20-heures-de-tf1-edouard-philippe-defend-le-travail-la-responsabilite-et-l
- Site officiel Nouvelle Énergie (2026-06) — https://www.unenouvelleenergie.fr/questions/comment-david-lisnard-veut-il-augmenter-les-salaires-sans-augmenter-le-cout-du-travail/
- Public Sénat — Bruno Retailleau (2026-05) — https://www.publicsenat.fr/actualites/politique/il-y-a-une-smicardisation-de-la-societe-francaise-alerte-bruno-retailleau
- Projet officiel Debout la France — Économie et Travail (2026-11) — https://www.debout-la-france.fr/projet/economie-travail/
- Site officiel Reconquête (2026-12-13) — https://www.parti-reconquete.fr/
- Site officiel Fabien Roussel 2027 (2026-09) — https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions
- Programme officiel Édouard Philippe 2027 (2026-11) — https://www.edouardphilippe.fr/programme
- Site officiel Les Républicains — Travail et compétitivité (2026-01) — https://republicains.fr/actualites/2026/01/07/nos-propositions-sur-le-travail-et-la-competitivite/
- Rassemblement National — Livret Entreprise (2026-10) — https://rassemblementnational.fr/documents/WEB-GRN-LIVRET-ENTREPRISE.pdf
- Programme officiel Gabriel Attal 2027 — Travail (2026-12) — https://attalpresident.fr/programme/thematiques/travail
- LCP — Meeting de David Lisnard à Lyon (13 décembre 2026) (2026-12-13) — https://lcp.fr/actualites/a-lyon-david-lisnard-fait-le-plein-et-veut-faire-voler-en-eclats-le-scenario-d-un-duel
- Programme officiel Mélenchon 2027 — Plan Pauvreté (2026-11) — https://melenchon2027.fr/plans-thematiques/pauvrete/
- Projet Place publique — Acte 1 (2026-10) — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
- Site officiel Nouvelle Énergie (2026-06) — https://www.unenouvelleenergie.fr/notre-programme/
- Programme officiel Gabriel Attal 2027 — Constitution du travail (2026-12) — https://attalpresident.fr/programme/mesures/constitution-du-travail
- Programme officiel Édouard Philippe 2027 — Entreprises (2026-11) — https://www.edouardphilippe.fr/programme/entreprises
- Plan Santé Mélenchon 2027 (2026-11) — https://melenchon2027.fr/wp-content/uploads/2026/11/plan_SANTE_lowres.pdf
- Programme officiel Édouard Philippe 2027 — Comptes publics (2026-11) — https://www.edouardphilippe.fr/programme/comptes-publics
- Public Sénat — Plan d'économies Bruno Retailleau (2026-10) — https://www.publicsenat.fr/actualites/economie/presidentielle-2027-bruno-retailleau-sengage-sur-un-plan-deconomies-de-pres-de-200-milliards-deuros-sil-est-elu
- Portail Lutte ouvrière — ISF et taxe Zucman (2026-05) — https://www.lutte-ouvriere.org/mensuel/article/isf-taxe-zucman-lutte-contre-grand-capital-faux-semblants-188025.html
- Lettre ouverte de campagne Fabien Roussel (déc. 2026) (2026-12) — https://www.fabienroussel2027.fr/document/5LP5YG4kr2A5zyd9e3JQtm/lettre-rn-fabienroussel-bat.pdf
- Programme officiel Gabriel Attal 2027 — Stabilité fiscale (2026-12) — https://attalpresident.fr/programme/mesures/aucune-hausse-impots
- Site officiel Nouvelle Énergie (2026-06) — https://www.unenouvelleenergie.fr/taxe-zucman-ou-les-habits-neufs-du-vieux-collectivisme/
- Public Sénat — Bruno Retailleau (2026-09) — https://www.publicsenat.fr/actualites/politique/budget-il-faut-que-letat-puisse-se-serrer-la-ceinture-avant-meme-de-faire-la-poche-des-francais-tacle-bruno-retailleau
- Projet officiel Debout la France — Produire en France (2026-11) — https://www.debout-la-france.fr/projet/produire-en-france/
- Public Sénat — Impôt sur la fortune financière RN (2025-09) — https://www.publicsenat.fr/actualites/economie/limpot-sur-la-fortune-financiere-propose-par-le-rn-une-mesure-pour-faire-plaisir-aux-proprietaires
- Public Sénat — Sarah Knafo et programme économique (2026-10) — https://www.publicsenat.fr/actualites/politique/presidentielle-sarah-knafo-une-campagne-peut-en-cacher-une-autre
- Livret Révolution écologique 2027 — Raphaël Glucksmann (2026-11) — https://glucks2027.fr/wp-content/uploads/2026/11/livret_progr_revolution_ecologique_2027.pdf
- Site officiel Nouvelle Énergie (2026-06) — https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-baisser-les-impots/
- Livret thématique LR Produire plus (février 2026) (2026-02) — https://republicains.fr/wp-content/uploads/2026/02/LR_Produire_Plus_LIVRET.pdf
- Public Sénat — Contre-budget Marine Le Pen (2026-10) — https://www.publicsenat.fr/actualites/politique/140-milliards-deuros-deconomies-dici-2032-leffort-radical-propose-par-marine-le-pen-pour-redresser-les-f
- Programme officiel Mélenchon 2027 — Plan Santé (2026-11) — https://melenchon2027.fr/communiques/plan-sante/
- Programme officiel Gabriel Attal 2027 — Finances publiques (2026-12) — https://attalpresident.fr/programme/thematiques/finances-publiques
- Site officiel Nouvelle Énergie (2026-06) — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reduire-le-nombre-de-fonctionnaires/
- Conférence de presse DLF sur le projet économique (12 nov. 2026) (2026-11) — https://www.debout-la-france.fr/evenement/conference-de-presse-sur-le-projet-economique-le-12-11-2026/
- Programme officiel Mélenchon 2027 — Un monde ordonné (2026-11) — https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre1/
- Site officiel Les Républicains (2 septembre 2026) (2026-09) — https://republicains.fr/actualites/2026/09/02/en-france-la-seule-cour-supreme-cest-le-peuple-je-lui-donnerai-le-dernier-mot/
- Programme officiel Gabriel Attal 2027 — Stabilité fiscale (2026-12) — https://attalpresident.fr/programme/mesures/loi-de-stabilite-fiscale
- Portail Lutte ouvrière (novembre 2026) (2026-11) — https://www.lutte-ouvriere.org/portail/revue-de-presse/candidate-hors-categorie-nathalie-arthaud-lo-meeting-perpignan-presenter-programme-lutte-210283.html
- Programme officiel Mélenchon 2027 — Synthèse des contributions (2026-11) — https://melenchon2027.fr/synthese-des-contributions/
- Programme La France humaniste — Mesures (2026-11) — https://lafrancehumaniste.fr/programme/mesures.html
- Programme officiel Édouard Philippe 2027 — Retraites (2026-11) — https://www.edouardphilippe.fr/programme/retraites
- Site officiel Nouvelle Énergie (2026-06) — https://www.unenouvelleenergie.fr/questions/que-pense-david-lisnard-du-systeme-de-retraite-par-repartition/
- Site officiel Les Républicains — Bruno Retailleau (2025-11) — https://republicains.fr/actualites/2025/11/24/bruno-retailleau-ce-budget-cest-le-hold-up-du-siecle/
- Public Sénat — Réforme des retraites Marine Le Pen (2026-11) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen
- Public Sénat — Programme Éric Zemmour (socle 2022) (2022-03) — https://www.publicsenat.fr/actualites/politique/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme
- Programme Bruno Retailleau — Retraites (2026-11) — https://www.avecretailleau.fr/projet/theme/retraites
- Journal Lutte ouvrière (novembre 2026) (2026-11) — https://www.lutte-ouvriere.org/journal/article/rn-retraites-precaires-chomeurs-vises-209964.html
- Programme officiel Mélenchon 2027 — Sécurité sociale (2026-11) — https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1/
- Université d'été du PCF — Fabien Roussel (2026-08) — https://www.pcf.fr/ue_26_discours_fr
- Public Sénat — Débat solidarité 17 novembre 2026 (2026-11) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-pauvrete-pouvoir-dachat-logement-le-pen-melenchon-glucksmann-retailleau-attal-confrontent-leurs-visions-de-la-solidarite-aux-restos
- Programme La France humaniste — Chapitre 16 (2026-11) — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-16.html
- Programme officiel Gabriel Attal 2027 — Capitalisation (2026-12) — https://attalpresident.fr/programme/mesures/capitalisation-startups
- Site officiel Nouvelle Énergie (2026-06) — https://www.unenouvelleenergie.fr/questions/david-lisnard-est-il-favorable-a-la-retraite-par-capitalisation/
- Projet officiel Debout la France — Retraites (2025-06) — https://www.debout-la-france.fr/sites/default/files/resolution-retraites.pdf
- Programme Bruno Retailleau — Capital retraite (2026-11) — https://www.avecretailleau.fr/projet/mesure/donner-a-chaque-francais-un-capital-pour-sa-retraite
- Portail Lutte ouvrière — Éditorial (2025-05) — https://www.lutte-ouvriere.org/portail/editoriaux/votez-nathalie-arthaud-votez-pour-le-camp-des-travailleurs-249529.html
- Parti communiste français — Discours de Malo-les-Bains (2025-08) — https://www.pcf.fr/discours_de_fabien_roussel_journ_e_d_t_du_pcf_malo_les_bains
- Site officiel Nouvelle Énergie (2026-06) — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-regrouper-les-aides-sociales-en-une-allocation-unique/
- Public Sénat — Réforme du RSA au Sénat (2025-11) — https://www.publicsenat.fr/actualites/parlementaire/le-senat-reduit-le-budget-du-rsa-de-220-millions-pour-sadapter-a-une-reforme-finalement-rejetee
- Projet officiel Debout la France — Santé et solidarités (2026-11) — https://www.debout-la-france.fr/projet/sante/
- Programme La France humaniste — Réussir à nouveau (2026-11) — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/
- Site officiel Les Républicains — Bruno Retailleau (2026-05) — https://republicains.fr/actualites/2026/05/31/ma-candidature-ira-jusquau-bout/
- Réponse officielle de Nathalie Arthaud à l'ACCDM (2022-03) — https://www.lutte-ouvriere.org/medias/presentation/fichiers/2022/03/Deserts-medicaux.pdf
- Programme officiel Mélenchon 2027 — Accords de coalition (2026-12) — https://melenchon2027.fr/programme/les-accords-de-coalition/
- La France humaniste — Santé et environnement (2026-11) — https://lafrancehumaniste.fr/articles/sante-et-environnement.html
- Programme officiel Édouard Philippe 2027 — Santé (2026-11) — https://www.edouardphilippe.fr/programme/sante
- Site officiel Nouvelle Énergie (2026-06) — https://www.unenouvelleenergie.fr/le-chef-de-letat-doit-prendre-acte-de-son-echec/
- Public Sénat — PPL LR déserts médicaux (2025-04) — https://www.publicsenat.fr/actualites/politique/deserts-medicaux-une-proposition-de-loi-lr-pour-renforcer-loffre-de-soins-dans-les-territoires
- Site officiel Fabien Roussel 2027 — Santé (2026-09) — https://www.fabienroussel2027.fr/pages/4GXIWJ1tKQath0yOFZVBtj/recrutement-de-100-000-personnels-de-sante
- Programme La France humaniste — Justice sociale (2026-11) — https://lafrancehumaniste.fr/programme/justice-sociale.html
- Site officiel Nouvelle Énergie (2026-06) — https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-une-reforme-de-l-hopital-public/
- Rassemblement National — Discours Santé Marine Le Pen (2025-05) — https://rassemblementnational.fr/discours/sante-protegeons-les-francais-discours-de-marine-le-pen
- Site officiel Nouvelle Énergie — Santé (2026-06) — https://www.unenouvelleenergie.fr/notre-programme/sante/
- Programme officiel Édouard Philippe 2027 — Sécurité (2026-11) — https://www.edouardphilippe.fr/programme/securite
- Programme officiel Gabriel Attal 2027 — Éducation (2026-12) — https://attalpresident.fr/programme/thematiques/education
- Journal Lutte ouvrière (27 mai 2026) (2026-05) — https://www.lutte-ouvriere.org/journal/article/uniforme-lecole-nest-harry-potter-veut-194611.html
- Programme officiel Mélenchon 2027 — Éducation (2026-11) — https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre2/
- Réseau École du PCF (Carnets Rouges) (2026-09) — https://www.pcf.fr/presidentielle2027_fabien_roussel_designe_candidat
- Programme officiel Gabriel Attal 2027 — Uniforme (2026-12) — https://attalpresident.fr/programme/mesures/uniforme-college-et-lycee
- Programme officiel Édouard Philippe 2027 — École (2026-11) — https://www.edouardphilippe.fr/programme/ecole
- Livret thématique LR École (septembre 2026) (2026-09) — https://republicains.fr/wp-content/uploads/2026/09/LR_Ecole_vF.pdf
- Projet officiel Debout la France — Instruction publique (2026-11) — https://www.debout-la-france.fr/projet/instruction-publique/
- Rassemblement National — Tenue uniforme (2025-09) — https://rassemblementnational.fr/communiques/tenue-uniforme-a-lecole-une-mesure-republicaine
- Public Sénat — Uniforme et laïcité (2023-09) — https://www.publicsenat.fr/actualites/politique/atteintes-a-la-laicite-l-uniforme-a-l-ecole-serait-il-un-rempart-ou-un-fantasme
- Public Sénat — Financements du privé et carte scolaire (2024-03) — https://www.publicsenat.fr/actualites/politique/ecole-le-senateur-pierre-ouzoulias-souhaite-conditionner-les-financements-du
- Site officiel Nouvelle Énergie — Carte scolaire (2026-06) — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-la-carte-scolaire/
- Site officiel Debout la France — Carte scolaire (2025-05) — https://www.debout-la-france.fr/actualite/ne-jouons-pas-lavenir-de-nos-enfants-avec-la-carte-scolaire/
- Site officiel Nouvelle Énergie — Crédit scolarité (2026-06) — https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-le-credit-scolarite/
- LCP — Propositions des candidats sur l'école (21 mars 2022) (2022-03-21) — https://lcp.fr/actualites/presidentielle-les-candidats-proposent-leur-vision-de-l-ecole-106708
- Programme officiel Gabriel Attal 2027 — Salaires professeurs (2026-12) — https://attalpresident.fr/programme/mesures/revalorisation-salaires-professeurs
- Site officiel Nouvelle Énergie — Éducation (2026-06) — https://www.unenouvelleenergie.fr/notre-programme/education/
- Site officiel Nouvelle Énergie — Autonomie des établissements (2026-06) — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-donner-leur-autonomie-aux-etablissements-scolaires/
- Public Sénat — Grand oral services publics 2027 (2026-11) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-sante-justice-education-cultureque-retenir-du-grand-oral-des-candidats-sur-les-services-publics
- Réponse de Nathalie Arthaud au Réseau Sortir du nucléaire (mars 2022) (2022-03) — https://www.lutte-ouvriere.org/medias/presentation/fichiers/2022/03/Reseau-sortir-du-nucleaire.pdf
- Programme officiel Mélenchon 2027 — Bifurcation écologique (2026-11) — https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3/
- Site officiel Fabien Roussel 2027 — Électricité décarbonée (2026-09) — https://www.fabienroussel2027.fr/pages/3TcFZTwh09md7Y2CNQEMj2/doublement-de-la-production-d-electricite-decarbonee-d-ici-2050
- LCP — Déclarations de Raphaël Glucksmann et Yannick Jadot (25 août 2026) (2026-08-25) — https://lcp.fr/actualites/presidentielle-2027-s-il-gagne-raphael-glucksmann-engagera-les-100-jours-de-la
- Site officiel Gabriel Attal 2027 — Plan Messmer II (2026-10) — https://attalpresident.fr/actualites/gabriel-attal-manche-made-in-france-souverainete
- Programme officiel Édouard Philippe 2027 — Énergie (2026-11) — https://www.edouardphilippe.fr/programme/energie
- Programme officiel Nouvelle Énergie — Renouveau civique (2026-06) — https://www.unenouvelleenergie.fr/notre-programme/generer-un-renouveau-civique/
- Livret thématique LR — Électricité (juin 2026) (2026-06) — https://republicains.fr/wp-content/uploads/2026/05/LR_Electricite_vFF070626.pdf
- Tribune Rassemblement National — Industrie nucléaire (2025-11) — https://rassemblementnational.fr/tribunes-libres/la-consolidation-de-lindustrie-nucleaire-francaise-est-une-priorite-nationale-absolue
- Programme officiel Mélenchon 2027 — Réponse sur l'énergie (2026-11) — https://melenchon2027.fr/actualites/reponse-aux-mensonges-de-terra-nova-sur-notre-programme-energie/
- Public Sénat — Débat des têtes de liste (2024) (2024-06) — https://www.publicsenat.fr/actualites/politique/direct-elections-europeennes-2024-suivez-le-grand-debat-entre-les-tetes-de-liste
- Programme officiel Gabriel Attal 2027 — Dette climatique (2026-11) — https://attalpresident.fr/programme/urgences/et-la-dette-climatique
- Site officiel Nouvelle Énergie — Réindustrialisation (2026-06) — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reindustrialiser-la-france/
- Site officiel Les Républicains — Plan Énergie (juillet 2025) (2025-07) — https://republicains.fr/actualites/2025/07/02/rebatir-un-parc-nucleaire-et-stopper-le-financement-des-renouvelables-notre-plan-pour-lenergie/
- Site officiel Debout la France — Éoliennes terrestres (2025-11) — https://www.debout-la-france.fr/actualite/maires-ruraux-attention-au-piege-de-la-repartition-de-la-fiscalite-en-matiere-deoliennes-terrestres/
- Parti communiste français — Défense et souveraineté (2025-11) — https://www.pcf.fr/non_defense_europeenne_oui_securite_europeenne
- Journal Lutte ouvrière — Politique écologique (2025) (2025-07) — https://www.lutte-ouvriere.org/journal/article/politique-ecologique-consequente-cest-renverser-capitalisme-195948.html
- Programme officiel Mélenchon 2027 — Droit à l'alimentation (novembre 2026) (2026-11) — https://melenchon2027.fr/actualites/communique/reponse-de-la-france-insoumise-au-manifeste-pour-garantir-le-droit-a-lalimentation/
- Public Sénat — Loi Duplomb et agriculture (2025) (2025-06) — https://www.publicsenat.fr/actualites/environnement/agriculture-la-bataille-autour-de-la-loi-duplomb-nest-pas-terminee
- Site officiel Place publique — Loi d'urgence agricole (21 juillet 2026) (2026-07-21) — https://place-publique.eu/posts/68jyTyNjDww1F2yvJ1c4St/reaction-de-raphael-glucksmann-suite-a-l-adoption-de-la-loi-d-urgence-agricole
- Programme La France humaniste — Chapitre 22 (2026-11) — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-22.html
- Public Sénat — Annonces agricoles de Gabriel Attal (2024) (2024-02) — https://www.publicsenat.fr/actualites/politique/agriculteurs-en-colere-egalim-souverainete-alimentaire-pesticidesles-nouvelles-annonces-de-gabriel-attal
- Programme officiel Édouard Philippe 2027 — Adaptation climatique (2026-11) — https://www.edouardphilippe.fr/programme/adaptation-climatique
- Livret officiel Nouvelle Énergie — Agriculture (juin 2026) (2026-06) — https://nouvelle-energie-media-prod.s3.fr-par.scw.cloud/media/legacy/2026/06/AGRICULTURE.pdf
- Livret thématique LR — Agriculture (mars 2026) (2026-03) — https://republicains.fr/wp-content/uploads/2026/03/LR_Agriculture.pdf
- Communiqué Rassemblement National — Néonicotinoïdes (2023-02) — https://rassemblementnational.fr/communiques/interdiction-des-neonicotinoides-la-politique-pesera-quand-meme-sur-les-abeilles
- Livret officiel Debout la France — Agriculture (janvier 2026) (2026-01) — https://www.debout-la-france.fr/wp-content/uploads/2026/01/Agriculture-2026_01-08_Livret.pdf
- Journal Lutte ouvrière — Pollution et ZFE (2024) (2024-03) — https://www.lutte-ouvriere.org/journal/article/pollution-zfe-vrai-probleme-fausse-mesure-183156.html
- Parti communiste français — Matériels de campagne (2025-05) — https://www.pcf.fr/materiels
- Site officiel Nouvelle Énergie — Suppression des ZFE (mai 2026) (2026-05-21) — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-zones-a-faibles-emissions-zfe/
- Site officiel Debout la France — Contre les ZFE (2025-05) — https://www.debout-la-france.fr/actualite/victoire-contre-les-zones-a-fortes-exclusions/
- Communiqué Rassemblement National — Radars et ZFE (2025-05) — https://rassemblementnational.fr/communiques/radars-zfe-les-automobilistes-ne-sont-pas-des-vaches-a-lait
- Public Sénat — Éric Zemmour officialise sa candidature (novembre 2026) (2026-11) — https://www.publicsenat.fr/actualites/politique/eric-zemmour-officialise-sa-candidature-a-la-presidentielle-2027
- Projet officiel Debout la France — Plan financier (novembre 2026) (2026-11) — https://www.debout-la-france.fr/notre-projet/
- Portail Lutte ouvrière — Logement social (2025) (2025-04) — https://www.lutte-ouvriere.org/portail/breves/logement-social-diminution-programmee-191926.html
- Programme officiel Mélenchon 2027 — Fonder la 6e République (2026-11) — https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3/
- Site officiel Fabien Roussel 2027 — Logement (2026-09) — https://www.fabienroussel2027.fr/pages/3p7Axd7jSoaeJVDVY72OdW/remettre-1-million-de-logements-inoccupes-sur-le-marche-des-residences-principales-et-produire-2-millions-de-logements-en-5-ans
- La France humaniste — Protection sociale et logement (2026-11) — https://lafrancehumaniste.fr/articles/protection-sociale.html
- Programme officiel Édouard Philippe 2027 — Logement (2026-11) — https://www.edouardphilippe.fr/programme/logement
- Site officiel Nouvelle Énergie — Crise du logement (2026-05) — https://www.unenouvelleenergie.fr/david-lisnard-face-a-la-crise-du-logement-il-est-temps-de-briser-cette-spirale-infernale/
- Livret thématique LR — Logement (mai 2026) (2026-05) — https://republicains.fr/wp-content/uploads/2026/05/LR_Logement.pdf
- Programme général Debout la France (2022-07) — https://www.debout-la-france.fr/wp-content/uploads/2022/07/Programme-general-1.pdf
- Portail Lutte ouvrière — Encadrement des loyers (novembre 2026) (2026-11) — https://www.lutte-ouvriere.org/portail/breves/loyers-encadrement-rabais-209283.html
- Site officiel Gabriel Attal 2027 — Logement (2026-10) — https://attalpresident.fr/actualites/gabriel-attal-sud-ouest-tous-proprietaires-banque-investissement-logement
- Site officiel Bruno Retailleau — Logement : abroger le ZAN (2026-11) — https://www.avecretailleau.fr/projet/mesure/abroger-le-zan
- LCP — Débats à l'Assemblée sur la suppression du ZAN (28 mai 2025) (2025-05-28) — https://lcp.fr/actualites/zero-artificialisation-nette-des-sols-fin-de-seance-houleuse-a-l-assemblee-avant-la-mise
- Site officiel Bruno Retailleau — Lever les interdictions DPE (2026-11) — https://www.avecretailleau.fr/projet/mesure/lever-les-interdictions-de-louer-liees-au-dpe
- Site officiel Bruno Retailleau — Logement (2026-11) — https://www.avecretailleau.fr/projet/theme/logement
- Site officiel Bruno Retailleau — Faciliter l'achat de son logement (2026-11) — https://www.avecretailleau.fr/projet/mesure/faciliter-l-achat-de-son-logement
- Programme officiel Mélenchon 2027 — VIe République (2026-11) — https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre1/
- Projet officiel Debout la France — Immigration et assimilation (2025-11) — https://www.debout-la-france.fr/projet/immigration-et-assimilation/
- Rassemblement National — Droit du sol sur tout le territoire (2025-02) — https://rassemblementnational.fr/videos/il-faut-supprimer-le-droit-du-sol-sur-lensemble-du-territoire-francais
- Portail Lutte ouvrière — Loi immigration (janvier 2024) (2024-01-21) — https://www.lutte-ouvriere.org/portail/mensuel/2024-01-21-la-loi-immigration-inspiree-par-lextreme-droite-contre-tous-les-travailleurs_728849.html
- Programme officiel Mélenchon 2027 — Sécurité sociale et droits (2026-11) — https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre4/
- Programme officiel Édouard Philippe 2027 — Immigration (2026-11) — https://www.edouardphilippe.fr/programme/immigration
- Public Sénat — Programme commun de la gauche (2024) (2024-06) — https://www.publicsenat.fr/actualites/politique/legislatives-la-gauche-unie-derriere-un-programme-commun
- Programme La France humaniste — Chapitre 6 (2026-11) — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-6.html
- Programme officiel Nouvelle Énergie — Immigration (2026-06) — https://www.unenouvelleenergie.fr/notre-programme/immigration/
- Journal Lutte ouvrière — Travailleurs immigrés (décembre 2023) (2023-12-13) — https://www.lutte-ouvriere.org/journal/article/2023-12-13-travailleurs-immigres-la-societe-repose-sur-eux_728195.html
- Public Sénat — Proposition de Fabien Roussel (2023) (2023-03) — https://www.publicsenat.fr/actualites/politique/immigration-fabien-roussel-propose-la-regularisation-de-tous-les-travailleurs-sans
- Site officiel Place publique — Immigration (2025-11) — https://place-publique.eu/posts/1PnqqJt9E3HINlmytLrCdh/immigration-cessons-de-mentir-aux-francais
- Programme La France humaniste — Institutions (2026-11) — https://lafrancehumaniste.fr/programme/institutions.html
- Programme officiel Gabriel Attal 2027 — Frontières (2026-11) — https://attalpresident.fr/programme/frontieres
- Public Sénat — Loi immigration et Bruno Retailleau (2024) (2024-01) — https://www.publicsenat.fr/actualites/politique/immigration-on-aura-totalement-transforme-le-texte-initial-se-felicite-bruno-retailleau
- Public Sénat — Rentrée politique et programme RN (2026) (2026-09) — https://www.publicsenat.fr/actualites/politique/pour-marine-le-pen-lenjeu-dune-rentree-politique-a-pas-de-velours
- Plan Abolir la pauvreté Mélenchon 2027 (novembre 2026) (2026-11) — https://melenchon2027.fr/wp-content/uploads/2026/11/PLAN-ABOLIR-LA-PAUVRETE.pdf
- Public Sénat — Dossier programme Rassemblement National (2025-11) — https://www.publicsenat.fr/dossier/jordan-bardella
- Programme La France humaniste — Chapitre 3 (2026-11) — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-3.html
- Public Sénat — Texte de Gabriel Attal sur la justice des mineurs (mars 2025) (2025-03) — https://www.publicsenat.fr/actualites/parlementaire/justice-des-mineurs-le-senat-adopte-le-texte-de-gabriel-attal-et-retablit-les-mesures-les-plus-polemiques-0
- Programme officiel Édouard Philippe 2027 — Justice (2026-11) — https://www.edouardphilippe.fr/programme/justice
- Site officiel Nouvelle Énergie — Propositions sécurité (2026-06) — https://www.unenouvelleenergie.fr/questions/quelles-sont-les-propositions-de-david-lisnard-sur-la-securite/
- Projet officiel Debout la France — Justice (2025-11) — https://www.debout-la-france.fr/projet/justice/
- Public Sénat — Proposition de loi peines planchers du RN (décembre 2026) (2026-12) — https://www.publicsenat.fr/actualites/parlementaire/peines-planchers-le-senat-rejette-largement-le-texte-du-groupe-rn-et-reaffirme-le-cordon-sanitaire-avec-lextreme-droite
- Programme officiel Mélenchon 2027 — Fonder la 6e République (chapitre 2) (2026-11) — https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre2/
- Parti communiste français — Beauvau de la sécurité (2025-11) — https://www.pcf.fr/actualite_beauvau_de_la_s_curit_pour_une_politique_progressiste_au_service_de_la_tranquillit_publique
- Journal Lutte ouvrière n° 3042 (novembre 2026) (2026-11) — https://www.lutte-ouvriere.org/medias/journalnumero/fichiers/2026/11/3042-web.pdf
- Site officiel Édouard Philippe 2027 — Autorité de l'État (2026-10) — https://www.edouardphilippe.fr/actualites/dans-le-point-edouard-philippe-lie-autorite-de-l-etat-et-avenir-de-la-jeunesse
- Public Sénat — Courtes peines de prison (2025) (2025-05) — https://www.publicsenat.fr/actualites/politique/bruno-retailleau-favorable-aux-courtes-peines-de-prison-ce-nest-pas-une-solution-magique
- Projet officiel Debout la France — Sécurité (2025-11) — https://www.debout-la-france.fr/projet/securite/
- Discours Rassemblement National — Soutien à la police (2023-07) — https://rassemblementnational.fr/discours/je-soutiens-la-police
- Parti communiste français — 10 propositions pour la France (2025-11) — https://www.pcf.fr/actualite_fabien_roussel_pr_sente_les_10_propositions_du_pcf_pour_france
- Programme officiel Gabriel Attal 2027 — Journée référendaire (2026-11) — https://attalpresident.fr/programme/mesures/journee-referendaire-annuelle
- Site officiel Nouvelle Énergie — Référendum sur l'immigration (2026-06) — https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-un-referendum-sur-l-immigration/
- Projet officiel Debout la France — Démocratie (2025-11) — https://www.debout-la-france.fr/projet/refonder-et-moraliser-notre-democratie/
- LCP — Consultations parlementaires sur la proportionnelle (30 avril 2025) (2025-04-30) — https://lcp.fr/actualites/proportionnelle-aux-legislatives-francois-bayrou-consulte-les-avis-divergent-sur-le
- Public Sénat — Bruno Retailleau contre la proportionnelle (3 juin 2025) (2025-06-03) — https://www.publicsenat.fr/actualites/politique/en-agitant-la-menace-de-sa-demission-bruno-retailleau-met-une-pression-tres-forte-sur-le-premier-ministre-pour-avoir-la-peau-de-la-proportionnelle
- Public Sénat — Marine Le Pen et la proportionnelle (30 avril 2025) (2025-04-30) — https://www.publicsenat.fr/actualites/politique/legislatives-marine-le-pen-prete-a-defendre-le-retour-la-proportionnelle-integrale-de-1986-0
- Site officiel Bruno Retailleau — Institutions (2026-11) — https://www.avecretailleau.fr/projet/theme/institutions
- Programme La France humaniste — Chapitre 10 (2026-11) — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-10.html
- Programme officiel Gabriel Attal 2027 — États-Unis d'Europe (2026-11) — https://attalpresident.fr/programme/france-puissante/les-etats-unis-d-europe
- Site officiel Les Républicains (1er mars 2026) (2026-03-01) — https://republicains.fr/actualites/2026/03/01/la-dissuasion-nucleaire-francaise-ne-se-partage-pas/
- Traité alternatif Debout la France (2023-06) — https://www.debout-la-france.fr/sites/default/files/traite_alternatif_version_finale.pdf
- Public Sénat — Projet Europe des nations de Marine Le Pen (2025-11) — https://www.publicsenat.fr/actualites/politique/avec-son-projet-d-europe-des-nations-marine-le-pen-veut-relancer-l-alliance-entre
- Site officiel Édouard Philippe 2027 — Maires et Europe (2026-10) — https://www.edouardphilippe.fr/actualites/la-grande-soiree-des-maires-et-des-elus-locaux-plus-de-1-000-maires-et-elus-reunis-autour-dedouard-philippe
- Communiqué Rassemblement National (2 mars 2026) (2026-03-02) — https://rassemblementnational.fr/communiques/la-dissuasion-engage-la-nation-elle-ne-se-delegue-pas
- Discours de Nathalie Arthaud (26 septembre 2026) (2026-09-26) — https://www.lutte-ouvriere.org/portail/brochures/meeting-26-septembre-2026-discours-nathalie-arthaud-197446.html
- Public Sénat — Attal, Le Pen et Mélenchon (2026) (2026-11) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-attal-le-pen-et-melenchon-trois-manieres-de-parler-a-un-pays-exaspere
- Site officiel Fabien Roussel 2027 — Sortie de l'OTAN (2026-09) — https://www.fabienroussel2027.fr/pages/2nTpOs6CpWv9pXJo8U5Wg4/sortie-de-l-otan-et-arret-de-l-alignement-sur-les-etats-unis
- La France humaniste — Europe souveraine (2026-11) — https://lafrancehumaniste.fr/articles/moment-europeen-europe-souveraine.html
- Programme officiel Édouard Philippe 2027 — Défense (2026-11) — https://www.edouardphilippe.fr/programme/defense
- Site officiel Nouvelle Énergie — Entretien stratégie mondiale (2026-06) — https://www.unenouvelleenergie.fr/le-grand-entretien-avec-david-lisnard-quelle-strategie-pour-la-france-dans-le-nouveau-desordre-mondial/
- Site officiel Les Républicains (14 juillet 2026) (2026-07-14) — https://republicains.fr/actualites/2026/07/14/lunite-nationale-premiere-de-nos-armes/
- Public Sénat — Soutien à l'Ukraine (Nicolas Dupont-Aignan) (2024-03) — https://www.publicsenat.fr/actualites/politique/soutien-a-lukraine-on-entraine-la-france-dans-un-engrenage-terrible-juge-nicolas-dupont-aignan
- Public Sénat — Aide à l'Ukraine (16 novembre 2026) (2026-11-16) — https://www.publicsenat.fr/actualites/international/aide-a-lukraine-que-proposent-les-candidats-a-la-presidentielle
- Programme officiel Mélenchon 2027 — Chapitre 2 Un monde ordonné (2026-11) — https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre2/
- Communiqué Rassemblement National — Ambassadeur d'Ukraine (novembre 2026) (2026-11-19) — https://rassemblementnational.fr/communiques/rencontre-avec-lambassadeur-dukraine-en-france

### Extraits et sources vérifiées additionnelles (synchronisation corpus V3.1 — 2022–2026)

#### Scrutins parlementaires et sources officielles (Assemblée nationale, Sénat, LCP, Public Sénat, sites de campagne)

- **Assemblée nationale — Scrutin n°3300 (31 octobre 2025, PLF 2026 — taxe Zucman 2 % > 100 M€)** (2025-10-31) — https://www.assemblee-nationale.fr/dyn/17/scrutins/3300
  - « Scrutin public n°3300 sur l'amendement n° 2359 de M. Vallaud » : Pour 172 (LFI-NFP 60, SOC 61, ECOS 33, GDR 12), Contre 228 (RN 88 dont Marine Le Pen, EPR 60 dont Gabriel Attal, DR 28, HOR 21).
- **LCP — Rejet de la taxe Zucman à l'Assemblée nationale** (2025-10-31) — https://lcp.fr/actualites/budget-2026-la-taxe-zucman-rejetee-par-l-assemblee-nationale-413632
  - « Les quatre groupes de gauche ont voté en faveur de la taxe Zucman, tandis les groupes de l'ex-majorité présidentielle (Ensemble pour la République, Les Démocrates, Horizons), Les Républicains et le Rassemblement national s'y sont opposés. »
- **Assemblée nationale — Scrutin n°1214 (2 avril 2025, PPL déserts médicaux / loi Garot, art. 1er)** (2025-04-02) — https://www.assemblee-nationale.fr/dyn/17/scrutins/1214
  - « Scrutin public n°1214 sur l'amendement n° 55 de M. Garot » (155 Pour, 85 Contre) : Pour (LFI-NFP 40, SOC 50, ECOS 19, GDR 10), Contre (RN 50, EPR 18 dont seulement 4 Pour).
- **LCP — Déserts médicaux : régulation de l'installation des médecins** (2025-04-03) — https://lcp.fr/actualites/deserts-medicaux-l-assemblee-nationale-vote-en-faveur-d-une-regulation-de-l-installation
  - « L'Assemblée nationale a adopté, dans la nuit du mercredi 2 au jeudi 3 avril, l'article 1er de la proposition de loi visant à lutter contre les déserts médicaux, d'initiative transpartisane, portée par le député socialiste Guillaume Garot (155 pour, 85 contre, 3 abstentions). »
- **Assemblée nationale — Scrutin n°2107 (27 mai 2025) & Scrutin n°7894 (30 juin 2026, droit à l'aide à mourir)** (2025-05-27 / 2026-06-30) — https://www.assemblee-nationale.fr/dyn/17/scrutins/2107 · https://www.assemblee-nationale.fr/dyn/17/scrutins/7894
  - Scrutin n°2107 (305 Pour, 199 Contre) et Scrutin n°7894 (295 Pour, 232 Contre) : Pour (Gabriel Attal, EPR 66 Pour / 17 Contre ; LFI-NFP 62 Pour / 2 Contre ; SOC 57 Pour / 4 Contre ; GDR 10 Pour / 2 Contre en 7894) ; Contre (Marine Le Pen, RN 14 Pour / 103 Contre ; DR 5 Pour / 38 Contre) ; Horizons partagé (16 Pour / 18 Contre en 7894).
- **Assemblée nationale — Scrutin n°5192 (26 janvier 2026) & Scrutin n°8431 (21 juillet 2026, interdiction réseaux sociaux < 15 ans)** (2026-01-26 / 2026-07-21) — https://www.assemblee-nationale.fr/dyn/17/scrutins/5192 · https://www.assemblee-nationale.fr/dyn/17/scrutins/8431
  - Scrutin n°8431 (279 Pour, 81 Contre, 66 Abstentions) : Pour (Gabriel Attal, EPR 83 Pour ; DR 40 Pour ; HOR 33 Pour ; SOC 30 Pour / 28 Abst.) ; Contre (LFI-NFP 63 Contre) ; RN (22 Pour en 5192 puis 2 Contre / 14 Abst. en 8431).
- **Assemblée nationale — Scrutin n°7260 (2 juin 2026, transposition avenant n°3 assurance chômage)** (2026-06-02) — https://www.assemblee-nationale.fr/dyn/17/scrutins/7260
  - Scrutin public n°7260 (353 Pour, 114 Contre) : Pour (RN 115, EPR 87 dont Gabriel Attal, DR 44, HOR 30), Contre (LFI-NFP 63, GDR 17, ECOS 14).
- **LCP — Encadrement des loyers prolongé à l'Assemblée nationale** (2026-11-19) — https://lcp.fr/actualites/encadrement-des-loyers-l-assemblee-prolonge-l-experimentation-du-dispositif-au-terme-d
  - « Malgré l'opposition acharnée du Rassemblement national, qualifiée d'obstruction par la gauche et le gouvernement, l'Assemblée nationale a définitivement adopté, ce jeudi 19 novembre, la proposition de loi prolongeant pour deux ans l'expérimentation de l'encadrement des loyers » (148 pour, 95 contre).
- **LCP — Surpopulation dans les prisons : la régulation carcérale débattue, mais écartée** (2023-07-06) — https://lcp.fr/actualites/surpopulation-dans-les-prisons-la-regulation-carcerale-debattue-mais-ecartee-a-l
  - « Elsa Faucillon (Gauche démocrate et républicaine) a défendu un mécanisme qui serait limité aux maisons d'arrêt » ; soutenu par LFI (Ugo Bernalicis), Socialistes (Cécile Untermaier) et Écologistes, « les députés de la majorité (Renaissance, Démocrate, Horizons) s'y sont opposés, ainsi que les élus Les Républicains et Rassemblement national » (15 000 places de prisons supplémentaires promises pour 2027).
- **LCP — Contre-budget du groupe Rassemblement national (Marine Le Pen)** (2024-10-16) — https://lcp.fr/actualites/budget-2025-les-deputes-du-rassemblement-national-presentent-leur-contre-budget-de
  - « Le RN propose de rétablir l'égalité des jours de carence entre les fonctionnaires et les salariés du privé », « remplacement de l'aide médicale d'État par une aide médicale d'urgence », « taxation sur les rachats d'action à hauteur de 33% », « impôt sur les surdividendes », « annuler le report de six mois de l'indexation des retraites sur l'inflation », « baisser la TVA sur l'énergie », « Nous rétablissons aussi 2 000 postes d'enseignants ».
- **LCP — Déclaration de Marine Le Pen sur la reconnaissance de l'État de Palestine** (2026-12-03) — https://lcp.fr/actualites/si-elle-est-elue-marine-le-pen-promet-de-revenir-sur-la-reconnaissance-par-la-france-d
  - « Oui, je dénoncerai la reconnaissance tout en expliquant que je serai la première à défendre l'existence de deux Etats, et donc la reconnaissance de la Palestine, lorsque cet Etat ne sera plus un Etat terroriste à la main du Hamas. »
- **Public Sénat — Bruno Retailleau sur la reconnaissance de l'État de Palestine** (2024-05-29) — https://www.publicsenat.fr/actualites/parlementaire/a-travers-la-palestine-monsieur-melenchon-drague-lelectorat-musulman-affirme-bruno-retailleau
  - « Nous sommes pour la reconnaissance des deux Etats, c'est une ligne gaullienne », mais « reconnaître aujourd'hui l'Etat palestinien, ce serait reconnaître une victoire éblouissante au Hamas ».
- **PCF — Lettre au Président de la République sur l'État de Palestine (Fabien Roussel)** (2025-07-29) — https://www.pcf.fr/lettre-au-president-palestine-2025
  - « Vous vous êtes engagé le 24 juillet à reconnaître l'État de Palestine lors de la prochaine réunion de l'Assemblée générale des Nations unies en septembre prochain. Il s'agit d'un pas en avant important pour notre pays, dans l'application du droit international. »
- **LCP — Vote sur la défense nationale à l'Assemblée** (2025-12-10) — https://lcp.fr/actualites/vote-sur-la-defense-nationale-a-l-assemblee-ce-qu-il-faut-retenir-du-debat-en-6-points
  - « La déclaration du Premier ministre a été soutenue par 411 députés, sur les 521 votants. Seuls les élus de La France insoumise, ceux du groupe Gauche démocrate et républicaine où siègent les députés communistes, quatre élus écologistes et un socialiste ont voté contre. »
- **Public Sénat — Grand oral des candidats sur les services publics** (2026-11-12) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-sante-justice-education-cultureque-retenir-du-grand-oral-des-candidats-sur-les-services-publics
  - Éric Zemmour : « objectif de 800 000 suppressions de postes en cinq ans, tout en sanctuarisant les enseignants, policiers, militaires et soignants » ; « mettre fin au collège unique ».
  - Fabien Roussel : « recruter près de 500 000 fonctionnaires en cinq ans et d'augmenter immédiatement de 10 % le point d'indice, avant une nouvelle hausse de 20 à 30 % sur le quinquennat ».
  - Raphaël Glucksmann : « remplacer Parcoursup par un logiciel beaucoup plus égalitaire et beaucoup moins angoissant, et conditionner les subventions aux établissements privés à leurs efforts en matière de mixité sociale ».
  - Édouard Philippe : « Sur Parcoursup, il reconnaît des imperfections, mais choisit de dire les choses telles qu'elles sont ».
  - Bruno Retailleau : « créer une centaine d'écoles publiques autonomes, dont les chefs d'établissement pourraient choisir les équipes pédagogiques » ; « ne pas remplacer 400 000 fonctionnaires ».
  - Gabriel Attal : « propose 100 000 départs volontaires dans les ministères et les administrations » ; « revalorisation des enseignants de 200 à 500 euros par mois dès 2028 ».
- **Public Sénat — Programme d'Éric Zemmour (socle 2022–2026)** (2022-03-23) — https://www.publicsenat.fr/actualites/politique/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme
  - « travailler plus pour gagner plus en exonérant d'impôt et de charges sociales les heures supplémentaires », « baisse de la CSG », « baisse des impôts de production sur les entreprises, à hauteur de 30 milliards d'euros », « L'âge de la retraite passera à 64 ans », « création de 14 nouveaux EPR », « la loi SRU sera abrogée », « le port du voile dans l'espace public sera interdit », « le droit d'asile sera limité à une centaine d'individus chaque année », « suppression de toutes les aides sociales aux étrangers extra-européens, suppression de l'aide médicale d'Etat, suppression du droit du sol », « le regroupement familial, dont il veut la suppression », « supériorité des nouvelles lois nationales sur tous les textes internationaux et européens », « accorder aux forces de l'ordre une présomption de légitime défense », « amener le budget de la défense à 70 milliards d'euros à l'horizon 2030 ».
- **Public Sénat — Autonomie de la Corse : débats parlementaires** (2026-06-16) — https://www.publicsenat.fr/actualites/politique/autonomie-de-la-corse-la-reforme-constitutionnelle-va-t-elle-sechouer-au-senat
  - Bruno Retailleau : « Ce serait la constitutionnalisation du communautarisme ».
  - Marine Le Pen : « dangereux parce qu'il crée une rupture avec la France », proposant une « préférence régionale pour l'accès à l'emploi et au logement ».
  - LFI / Écologistes : « ouverts au principe, mais exigent des garanties, dont une clause de non-régression environnementale et sociale ».
- **Public Sénat — Voile pour les mineures et séparation (Gabriel Attal, Bruno Retailleau)** (2025-05-21) — https://www.publicsenat.fr/actualites/politique/freres-musulmans-quand-le-senat-votait-linterdiction-du-port-du-voile-pour-les-mineures-contre-lavis-du-gouvernement-0
  - Gabriel Attal : « propose d'interdire le port du voile dans l'espace public pour les mineurs de moins de 15 ans » ; Bruno Retailleau « a donc voté l'amendement ».
- **Public Sénat — Jeunesse, revenu minimum et Parcoursup (2022)** (2022-02-22) — https://www.publicsenat.fr/actualites/politique/presidentielle-revenu-jeune-gratuite-des-transports-apprentissage-ce-que-proposent
  - Marine Le Pen : « Les jeunes qui occupent un emploi en parallèle de leurs études se verront octroyer par l'État un complément de rémunération, plafonné à 200 euros mensuels » ; Éric Zemmour : « algorithme de Parcoursup soit rendu public ».
- **Public Sénat — Conférence sociale et indexation des salaires** (2023-10-16) — https://www.publicsenat.fr/actualites/emploi/pouvoir-dachat-smic-que-proposent-les-participants-a-la-conference-sociale-sur-les-bas-salaires
  - Majorité présidentielle / gouvernement : « Si nous voulons un taux d'emploi toujours plus élevé, il faut éviter l'indexation des salaires sur l'inflation. »
- **Public Sénat — Texte communiste sur l'indexation des salaires** (2025-02-18) — https://www.publicsenat.fr/actualites/economie/le-groupe-communiste-au-senat-depose-un-texte-pour-indexer-les-salaires-sur-linflation
  - « La solution proposée par les communistes est d'indexer les revenus des salariés du privé comme du public, sur l'inflation. »
- **Public Sénat — Budget 2024 et trois jours de carence dans la fonction publique** (2023-12-08) — https://www.publicsenat.fr/actualites/sante/budget-2024-le-senat-porte-a-trois-jours-le-delai-de-carence-dans-la-fonction-publique-detat
  - « La majorité sénatoriale de droite et du centre a fait adopter le 7 décembre un amendement qui étend le délai de carence des fonctionnaires à trois jours. »
- **Public Sénat — Arrêts maladie des fonctionnaires** (2025-01-22) — https://www.publicsenat.fr/actualites/parlementaire/arrets-maladie-des-fonctionnaires-revenir-sur-la-baisse-des-indemnites-ne-serait-pas-serieux-assure-francois-bayrou
  - Maintien gouvernemental des économies sur les indemnités d'arrêts maladie des fonctionnaires face à l'opposition de gauche.
- **Public Sénat — Réforme de l'assurance chômage (Gabriel Attal)** (2024-07-02) — https://www.publicsenat.fr/actualites/emploi/pourquoi-le-gouvernement-a-suspendu-la-reforme-de-lassurance-chomage
  - « la réforme de l'assurance chômage portée par Gabriel Attal » était « dénoncée aussi bien par le Rassemblement national que par l'union de la gauche ».
- **Public Sénat — Réforme des ARS au Sénat** (2026-05-26) — https://www.publicsenat.fr/actualites/sante/un-rapport-du-senat-propose-une-reforme-des-agences-regionales-de-sante-ars-en-renforcant-leur-action-au-niveau-du-departement
  - « En 2026, la disparition des ARS figurait parmi les préconisations de la droite sénatoriale » ; « Leur suppression était aussi défendue par le Rassemblement national » ; Céline Brulin (PCF) : « l'échelon régional est intéressant, pour tout ce qui est grands schémas, régulation, planification ».
- **Public Sénat — T2A et financement hospitalier** (2023-11-16) — https://www.publicsenat.fr/actualites/parlementaire/475888
  - Réforme gouvernementale mettant fin au caractère central de la T2A au profit de trois compartiments ; Philippe Mouiller (LR) : « Réduire la T2A ne peut être la seule finalité » ; PS et PCF contre le report à 2028.
- **Public Sénat — Reconnaissance faciale au Sénat** (2023-06-12) — https://www.publicsenat.fr/actualites/politique/reconnaissance-faciale-le-senat-adopte-une-proposition-de-loi-pour-experimenter-cette-technologie
  - « proposition de loi portée par le groupe LR et centriste visant à expérimenter pour une durée de trois ans le recours à la reconnaissance faciale dans l'espace public. La gauche s'y est opposée dénonçant une surveillance de masse. »
- **LCP — Déconjugalisation de l'AAH** (2022-07-20) — https://lcp.fr/actualites/pouvoir-d-achat-les-deputes-votent-la-deconjugalisation-de-l-aah-128639
  - Marine Le Pen : « ce soir de voter ensemble, c'est bien celui qui va permettre la déconjugalisation de l'AAH » ; adoptée par 428 voix pour et 1 contre (LFI, PCF, PS, LR, RN, Renaissance).
- **PCF — Franchises médicales et 100 % Sécu (Fabien Roussel)** (2026-07-23) — https://www.pcf.fr/posts/4J3UgwlaErP5EChroOTZXd/franchises-medicales-le-gouvernement-choisit-de-faire-payer-les-malades-fabien-roussel
  - « supprimer les franchises médicales et les participations forfaitaires et aller vers le remboursement à 100 % par la Sécurité sociale de tous les soins prescrits, sans reste à charge. »
- **PCF — Journée mondiale du handicap et AAH (Fabien Roussel)** (2026-12-09) — https://www.pcf.fr/posts/MQqWtISSsvsEoM9Bw4Pdq/journee-mondiale-handicap-la-question-du-handicap-est-une-question-de-droits-humains
  - Déconjugalisation et revalorisation de l'AAH, accessibilité et autonomie des personnes handicapées.
- **Public Sénat — Droit de vote des étrangers et LR** (2022-09-03) — https://www.publicsenat.fr/actualites/politique/au-campus-des-jeunes-lr-la-candidature-retailleau-change-tout-a-l-election-218050
  - Opposition de Bruno Retailleau et LR au droit de vote des étrangers aux élections locales.
- **Sénat — Rapport d'information n°65 sur les concessions autoroutières** (2024-10-23) — https://www.senat.fr/rap/r24-065/r24-065.html
  - Préparation de l'échéance des contrats de concessions autoroutières (2031–2036).
- **Sites officiels des candidats 2027 (pages thématiques vérifiées)** :
  - **Édouard Philippe** (2026-11) — https://www.edouardphilippe.fr/programme/comptes-publics · https://www.edouardphilippe.fr/programme/entreprises · https://www.edouardphilippe.fr/programme/sante · https://www.edouardphilippe.fr/programme/ecole · https://www.edouardphilippe.fr/programme/energie · https://www.edouardphilippe.fr/programme/logement · https://www.edouardphilippe.fr/programme/outre-mer · https://www.edouardphilippe.fr/programme/immigration · https://www.edouardphilippe.fr/programme/justice · https://www.edouardphilippe.fr/programme/securite · https://www.edouardphilippe.fr/programme/defense
    - « diminuer la durée des indemnités chômage », « instaurer trois jours de carence pour tous, dans le privé comme dans le public », « Lancer un grand plan fret ferroviaire : porter sa part à 20 % à la fin du quinquennat », « Oui, de façon ciblée. Édouard Philippe l'envisage [la reconnaissance faciale] dans le cadre de l'état d'urgence contre le narcotrafic », « Édouard Philippe veut lever l'excuse de minorité pour les faits liés au narcotrafic », « Que deviennent la RE2020 et l'interdiction de louer les passoires thermiques », « mettre fin aux pénuries de médicaments », « construire 4 millions de logements en dix ans ».
  - **Gabriel Attal** (2026-12) — https://attalpresident.fr/programme/thematiques/travail · https://attalpresident.fr/programme/thematiques/finances-publiques · https://attalpresident.fr/programme/thematiques/education · https://attalpresident.fr/programme/thematiques/energie · https://attalpresident.fr/programme/thematiques/logement · https://attalpresident.fr/programme/thematiques/sante · https://attalpresident.fr/programme/thematiques/justice · https://attalpresident.fr/programme/thematiques/agriculture · https://attalpresident.fr/programme/thematiques/democratie · https://attalpresident.fr/programme/thematiques/ecologie · https://attalpresident.fr/programme/publics
    - « Réformer l'assurance chômage et réaliser cinq milliards d'économies », « Faire de Parcoursup un vrai outil d'accompagnement », « Relocaliser nos productions critiques », « Fixer pour cinq ans les règles de financement de la santé », « Construire prisons et centres de rétention par une loi d'urgence », « Recruter 3 000 magistrats et greffiers pour raccourcir les délais de jugement », « Des clauses miroir dans tous les accords commerciaux », « Moins d'échelons, plus de pouvoir aux chefs de terrain », « Interdire les réseaux sociaux aux moins de quinze ans », « Inscrire une règle d'or budgétaire dans la Constitution », « une année blanche en 2028, petites retraites protégées », « Équilibrer les comptes de la Sécurité sociale ».
  - **Jean-Luc Mélenchon** (2026-11) — https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2/ · https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1/ · https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre4/ · https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3/ · https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre1/ · https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre2/ · https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3/ · https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre1/ · https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre2/
    - « Rétablir une assurance chômage protectrice », « Établir la garantie d'emploi », « Revaloriser la valeur du point d'indice des fonctionnaires de 10 % », « Instituer le droit de vote des étrangers aux élections locales », « Supprimer l'Inspection générale de la police nationale (IGPN) et l'Inspection générale de la gendarmerie nationale (IGGN) », « Interdire les pistolets à impulsion électrique (tasers), les grenades de désencerclement, les lanceurs de balles de défense (LBD) », « Donner à la Corse le statut garanti par un nouvel article de la Constitution ».
  - **Fabien Roussel** (2026-09) — https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions
    - « Abrogation de Parcoursup et MonMaster », « Fabien Roussel propose de rétablir l'échelle mobile des salaires », « fin des exonérations de cotisations », « Fabien Roussel refuse tout gel des pensions ».
  - **Dominique de Villepin** (2026-11) — https://lafrancehumaniste.fr/programme/economie.html · https://lafrancehumaniste.fr/programme/justice-sociale.html · https://lafrancehumaniste.fr/programme/institutions.html · https://lafrancehumaniste.fr/programme/mesures.html · https://lafrancehumaniste.fr/articles/un-nouveau-monde-du-travail.html · https://lafrancehumaniste.fr/articles/protection-sociale.html · https://lafrancehumaniste.fr/articles/refonder-lecole-pour-refaire-societe.html · https://lafrancehumaniste.fr/articles/conference-de-la-paix.html
    - « Conditionner les exonérations de charges sociales à la qualité au travail », « Retour des autoroutes en régie publique à l'échéance des concessions », « laisser dériver l'assurance maladie vers des dizaines de milliards de déficit annuel », « L'école ne protège pas les enfants des écrans et des réseaux sociaux », « défendre l'intégrité territoriale de la Palestine ».
  - **David Lisnard** (2026-06) — https://www.unenouvelleenergie.fr/notre-programme/education/ · https://www.unenouvelleenergie.fr/notre-programme/sante/ · https://www.unenouvelleenergie.fr/notre-programme/immigration/ · https://www.unenouvelleenergie.fr/notre-programme/securite/
    - « Nous voulons supprimer les ARS », « supprimer Parcoursup », « Plutôt que de lui imposer une mixité sociale arbitraire », « réforme de l'année scolaire et des rythmes fera l'objet d'une autonomie locale encadrée », « modernisation des outils (vidéoprotection, radios numériques, IA de prévention) », « interdiction du voile à l'université ».
  - **Bruno Retailleau** (2026-11) — https://www.avecretailleau.fr/projet/theme/travail · https://www.avecretailleau.fr/projet/theme/education · https://www.avecretailleau.fr/projet/theme/immigration
    - « Plafonner les aides sociales à 70 % du SMIC », « Réduire les durées et plafonner les allocations chômage », « Exonérer totalement les heures supplémentaires de cotisations sociales », « Créer mille écoles autonomes dans l'école publique », « Rendre aux familles la liberté de choisir l'école de leurs enfants », « Supprimer le droit du sol », « Rendre l'immigration familiale exceptionnelle », « Limiter strictement l'immigration de travail ».
  - **Nicolas Dupont-Aignan** (2026-11) — https://www.debout-la-france.fr/projet/economie-travail/ · https://www.debout-la-france.fr/projet/sante/ · https://www.debout-la-france.fr/projet/instruction-publique/ · https://www.debout-la-france.fr/projet/logement/ · https://www.debout-la-france.fr/projet/immigration-et-assimilation/ · https://www.debout-la-france.fr/projet/justice/ · https://www.debout-la-france.fr/projet/securite/ · https://www.debout-la-france.fr/projet/defense/
    - « Sortant du marché européen de fixation du prix de l'électricité », « Baisser de 40 centimes le prix des carburants », « Assurer à la France son autonomie stratégique en matière d'approvisionnement en médicaments », « Relocaliser la production de médicaments stratégiques en France en imposant la production en France d'au moins 50% du volume consommé pour tout médicament dont les remboursements annuels dépassent les 20 M€ », « Interdiction du port de signes religieux démonstratifs pour tous », « la suspension du regroupement familial, la fin des aides sociales non contributives aux étrangers », « En 2024, 465 744 personnes ont bénéficié de l'AME », « magistrats et greffiers manquent en nombre, de sorte que les justiciables attendent souvent des années avant de voir leurs affaires traitées », « Sacraliser le territoire français et protéger notre peuple en renforçant notre dissuasion nucléaire ».
  - **Jean-Luc Mélenchon (santé & fret ferroviaire, 2026-11)** — https://melenchon2027.fr/programme/plans-thematiques/sante/ · https://www.lavenirencommun.org/programme/pour-une-bifurcation-ecologique-et-sociale/developper-les-transports-publics-ecologiques-repenser-la-mobilite-individuelle/
    - « en échappant au racket des laboratoires pharmaceutiques grâce à un pôle public du médicament », « Légaliser et encadrer par un monopole d'État la consommation, la production et la vente de cannabis à des fins récréatives », « Depuis le 1er octobre 2026, les plafonds annuels des franchises médicales et des participations forfaitaires pour les médicaments, la consultation d'un médecin généraliste, d'un·e infirmier·e ou l'utilisation d'un transport sanitaire sont passés de 50 à 70 euros chacun », « Stopper la suppression des lignes ferroviaires du quotidien et en réouvrir », « Revenir sur la liquidation de Fret SNCF », « Développer massivement le fret ferroviaire, notamment le wagon isolé ».
  - **Édouard Philippe (travail, santé & justice, 2026-11)** — https://www.edouardphilippe.fr/programme/travail · https://www.edouardphilippe.fr/programme/sante · https://www.edouardphilippe.fr/programme/justice · https://www.edouardphilippe.fr/programme/adaptation-climatique
    - « Limiter à 12 mois l'indemnisation chômage des moins de 50 ans », « Trois jours de carence pour tous, dans le privé comme dans le public », « laisser les entreprises fixer elles-mêmes le temps de travail », « Édouard Philippe veut accorder une prime aux médicaments dont les principes actifs sont fabriqués dans l'Union européenne », « Non, ni dépénalisation ni légalisation. Édouard Philippe propose une politique de prévention inspirée du modèle islandais », « un téléphone connecté sans réseaux sociaux à partir de treize ans et un accès à des réseaux sociaux sûrs à partir de quinze ans », « Construire 30 000 places de prison pour les peines courtes, avec une loi d'accélération des prisons », « ouvrir davantage la profession à des personnes qui ont déjà exercé d'autres métiers du droit comme les avocats par exemple », « cela permettra aussi d'avoir plus de magistrats pour accélérer les délais », « Édouard Philippe veut zéro surtransposition agricole ».
  - **David Lisnard (santé, 2026-06)** — https://www.unenouvelleenergie.fr/notre-programme/sante/
    - « Nous proposons la création d'un consortium pharmaceutique européen, sur le modèle d'Airbus, pour mutualiser la demande, garantir des prix, et relocaliser les chaînes de valeur », « doubler le nombre d'étudiants en médecine d'ici 2030, supprimer Parcoursup ».
  - **Bruno Retailleau (comptes publics, 2026-11)** — https://www.avecretailleau.fr/projet/theme/comptes-publics
    - « 09.01 La règle d'or », « Réduire le déficit pour retrouver notre souveraineté – 146 Md€ », « ne pas remplacer 400 000 fonctionnaires, dont 300 000 postes qui pourraient être économisés grâce à l'intelligence artificielle et à la réorganisation des services », « la réponse ne passe pas nécessairement par davantage de moyens. Il veut supprimer les juges d'application des peines ».
- **Travaux parlementaires complémentaires 2023–2026 (médicaments, fret, année blanche, justice, vote des étrangers, TZCLD)** :
  - **PCF — Moratoire sur le plan Fret SNCF (Fabien Roussel)** (2024-11-21) — https://www.pcf.fr/posts/230XT14YkeyzBELa5wMc6p/fret-sncf-le-pcf-demande-un-moratoire-sur-le-plan-du-gouvernement : « Passer de 10 % à 25 % la part du ferroviaire dans le transport de marchandises », « la réouverture de petites lignes pour desservir les zones logistiques et industrielles ».
  - **Assemblée nationale — Question écrite RN sur Fret SNCF (Miramas)** (2025-11-18) — https://questions.assemblee-nationale.fr/q17/17-8198QE.htm : démantèlement de Fret SNCF dénoncé par le groupe Rassemblement national (« la liquidation de FRET SNCF, seul opérateur public du transport ferroviaire de marchandises »).
  - **Public Sénat — Projet de loi-cadre sur les transports modifié par le Sénat** (2026-04-28) — https://www.publicsenat.fr/actualites/territoires/recettes-des-autoroutes-billets-de-train-bus-ce-que-contient-le-projet-de-loi-cadre-sur-les-transports-modifie-par-le-senat : « Les sénateurs ont précisé que les investissements iront en priorité à la régénération et la modernisation des réseaux », affectation de recettes autoroutières « pour financer les réseaux de transport ferroviaire ou encore fluvial ».
  - **LCP — Pénuries de médicaments : PPL adoptée à l'unanimité à l'Assemblée** (2024-03-01) — https://lcp.fr/actualites/lutte-contre-les-penuries-de-medicaments-l-assemblee-adopte-une-proposition-de-loi-pour : « Les députés ont adopté à l'unanimité, en première lecture, une proposition de loi pour lutter contre les pénuries de médicaments », portée par le groupe Socialistes pour « renforcer les stocks de médicaments ».
  - **Assemblée nationale — PPL création d'un pôle public du médicament (n°2081)** (2024-01-23) — https://www.assemblee-nationale.fr/dyn/16/dossiers/pole_public_medicament_3 : proposition de loi de gauche visant à créer « un pôle public du médicament et des dispositifs médicaux ».
  - **Public Sénat — PLFSS 2026 : gel des pensions et prestations sociales (« année blanche »)** (2025-10-14) — https://www.publicsenat.fr/actualites/sante/securite-sociale-le-budget-plfss-2026-prevoit-un-gel-des-pensions-de-retraite-effort-depenses-de-sante : « Il est proposé de ne pas revaloriser les pensions de retraite de base en 2026 », « Les prestations sociales, comme les allocations familiales, ne seront pas non plus revalorisées en 2026 ».
  - **Public Sénat — Gel du barème de la CSG et « année blanche » au Sénat** (2025-11-20) — https://www.publicsenat.fr/actualites/parlementaire/budget-de-la-secu-le-senat-retablit-le-gel-du-bareme-de-la-csg : « À l'initiative de sa majorité de droite et du centre, le Sénat a figé le barème de calcul de la contribution sociale généralisée pour l'année 2026 », rejeté par « les députés de gauche et du Rassemblement national » ; Céline Brulin (PCF) : « Cette année blanche va plutôt ressembler à une année noire pour les chômeurs, les petits retraités » ; Bernard Jomier (Place publique) critique les contradictions de la droite.
  - **Public Sénat — Adoption de la LOPJ 2023–2027 (magistrats et greffiers)** (2023-10-12) — https://www.publicsenat.fr/actualites/institutions/justice-que-contient-le-projet-de-loi-adopte-par-le-parlement : « la création d'au moins 1 500 postes de magistrats et de 1 500 postes de greffiers sur le quinquennat. Sous l'impulsion du Sénat, l'article premier a été modifié pour mettre l'accent sur les greffiers, en faisant monter leurs embauches à 1 800 postes ».
  - **Assemblée nationale — Scrutin n°2719 (10 octobre 2023, LOPJ 2023–2027 CMP)** (2023-10-10) — https://www.assemblee-nationale.fr/dyn/16/scrutins/2719 : Pour 260 (Renaissance 110, RN 61, LR 31, MoDem 37, Horizons 18), Contre 58 (LFI 49, Écologiste 7, GDR 1), Abstention 24 (SOC 12, GDR 5).
  - **LCP — Droit de vote des étrangers aux municipales en commission des lois** (2026-02-04) — https://lcp.fr/actualites/droit-de-vote-des-etrangers-aux-municipales-la-proposition-de-loi-ecologiste-adoptee-en : « La gauche unie et mobilisée pour soutenir le texte » ; Elisabeth de Maistre (Droite républicaine) s'y oppose au nom d'« un principe constitutionnel fondamental ».
  - **Sénat — Dossier législatif Territoires zéro chômeur de longue durée (loi du 30 novembre 2026)** (2026-11-30) — https://www.senat.fr/dossier-legislatif/ppl25-311.html : pérennisation dans le code du travail du dispositif Territoires zéro chômeur de longue durée (adoptée à l'Assemblée nationale le 19 novembre 2026 par 258 voix contre 3).
  - **Nouvelle Énergie — Assouplir les 35 heures et Éducation (David Lisnard)** (2026-11-27) — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-assouplir-les-35-heures/ : « Nouvelle Énergie, le mouvement présidé par David Lisnard, propose de permettre à tout accord d'entreprise de déroger à la durée légale du travail, à la hausse comme à la baisse, avec des heures supplémentaires majorées à 10 % par défaut » ; « David Lisnard place le Code du travail et ses quatre mille pages parmi les textes à passer « à la broyeuse » ».
  - **Nouvelle Énergie — Éducation (carte scolaire, crédit scolarité, mixité, recrutement)** (2026-06) — https://www.unenouvelleenergie.fr/notre-programme/education/ : « Il faut abroger la carte scolaire qui enferme les familles dans leur quartier » ; « l'instauration progressive d'un crédit scolarité : un financement public équivalent, que la famille choisisse l'enseignement public ou privé » ; « Plutôt que de lui imposer une « mixité sociale » arbitraire » ; « la liberté donnée aux chefs d'établissement de recruter leurs équipes pédagogiques ».
  - **Édouard Philippe — Entreprises, École, Logement, Outre-mer, Immigration, Défense** (2026-11) — https://www.edouardphilippe.fr/programme/entreprises · https://www.edouardphilippe.fr/programme/comptes-publics · https://www.edouardphilippe.fr/programme/ecole · https://www.edouardphilippe.fr/programme/logement · https://www.edouardphilippe.fr/programme/outre-mer · https://www.edouardphilippe.fr/programme/immigration · https://www.edouardphilippe.fr/programme/defense : « La liberté des entreprises pour fixer leur temps de travail » ; « Ramener le déficit sous 2,5 % de la richesse nationale à la fin du quinquennat, soit près de 150 milliards d'économies » ; « Augmenter de 20 % en moyenne le salaire des enseignants pendant le quinquennat » ; « l'autonomie des établissements qui permettra à chaque chef d'établissement d'adapter les règles dans son école » ; « Édouard Philippe veut un moratoire sur les paliers de la RE2020 et un moratoire sur l'interdiction de location des passoires thermiques pendant la durée du quinquennat » ; « Suppression des « frais de notaire » pour le premier achat des moins de 35 ans » ; « Un moratoire total sur l'immigration à Mayotte pendant tout le quinquennat, y compris pour l'immigration familiale » ; « Des quotas pour choisir l'immigration de travail » ; « Une dissuasion nucléaire modernisée » ; « Une loi de massification de nos armées ».
  - **Bruno Retailleau — Industrie-Entreprises, Éducation, Logement, Institutions, Immigration, L'IA** (2026-11) — https://www.avecretailleau.fr/projet/theme/industrie-entreprises · https://www.avecretailleau.fr/projet/theme/education · https://www.avecretailleau.fr/projet/theme/logement · https://www.avecretailleau.fr/projet/theme/institutions · https://www.avecretailleau.fr/projet/theme/immigration · https://www.avecretailleau.fr/projet/theme/l-ia : « Refonder le code du travail sur 50 principes, rendre le reste à la négociation collective » ; « Mieux payer les professeurs, sur la fiche de paie » ; « Supprimer l'encadrement des loyers » ; « Lever les interdictions de louer liées au DPE » ; « Vendre leur logement aux locataires HLM qui le souhaitent » ; « Mettre fin au quotas SRU, construire des logements sociaux selon les besoins locaux » ; « Assurer la rentabilité de l'investissement locatif pour relancer l'offre » ; « Faire fixer par la loi des quotas migratoires » ; « Mettre fin au dévoiement du droit d'asile » ; « Multiplier par cinq les moyens de l'IA de défense ».
  - **Debout la France — Santé, Instruction publique, Logement, Produire en France, Immigration** (2026-11) — https://www.debout-la-france.fr/projet/sante/ · https://www.debout-la-france.fr/projet/instruction-publique/ · https://www.debout-la-france.fr/projet/logement/ · https://www.debout-la-france.fr/projet/produire-en-france/ : « garantir l'égalité des Français devant la santé dans des conditions de financement public maîtrisées » ; « partir à la chasse aux dépenses inutiles et aux gaspillages » ; « Profondément attachés au caractère public et universel de l'Assurance maladie » ; « Accepter les créations de classes demandées par les établissements privés » ; « Former les élèves au numérique sans empiéter sur l'enseignement des savoirs fondamentaux » ; « Mettre en place une garantie universelle des loyers impayés » ; « Abandonner l'interdiction de location de logements sur la base du DPE » ; « réaliser leur rêve de devenir propriétaires afin de se constituer un patrimoine pour leur retraite » ; « Conditionner l'immigration économique au taux de chômage : si le chômage est élevé, cette immigration doit rester exceptionnelle » ; « Diviser par 2 le prix de l'électricité dès la première année en : Sortant du marché européen de fixation du prix de l'électricité ».
  - **La France humaniste (Dominique de Villepin)** (2026-11) — https://lafrancehumaniste.fr/programme/economie.html · https://lafrancehumaniste.fr/programme/justice-sociale.html · https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-1.html · https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-6.html · https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-12.html : « Un impôt unique sur le patrimoine des 1 % » ; « Verrouillé par la Constitution : majorité des trois cinquièmes pour créer un impôt ou une niche » ; « abolition des impôts de production » ; « Toutes supprimées par paliers sur cinq ans : des politiques publiques recentrées » ; « Laisser davantage de latitude sur la négociation du temps de travail » ; « Clarifier les rôles de l'assurance maladie et des complémentaires » ; « L'intelligence artificielle négociée Création d'un rendez-vous technologique dans les Conseils sociaux des entreprises » ; « Mieux réguler l'immigration de travail avec une loi pluriannuelle » ; « Le prix du carburant sera plafonné à 2,50 euros par litre, par une réduction des accises en cas de dépassement » ; « La dissuasion nucléaire, nos quatre sous-marins nucléaires lanceurs d'engins et notre porte-avions à propulsion nucléaire demeurent chacun des cas d'espèce dans le paysage de défense continental » ; « Des professions entières, notamment les enseignants, vivent ainsi une expérience de déclassement collectif » ; « Faciliter l'accès de tous à la location sur le marché privé à travers une Garantie Locative Universelle ».
  - **Mélenchon 2027 — L'Avenir en commun (chapitres complémentaires)** (2026-11) — https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre2/ · https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre7/ · https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3/ · https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre1/ : « Mais l'école publique, laïque et gratuite, qui est une des clés du progrès social et humain » ; « développer nous-mêmes l'IA quand elle sert des objectifs de progrès humains et la limiter dans le cas contraire » ; « Au rythme actuel, il faudrait 2 000 ans pour achever la rénovation thermique d'un parc immobilier dont un logement sur deux est une bouilloire et/ou une passoire thermiques » ; « l'extension du marché carbone aux particuliers pour le logement et le transport, qui fera payer aux plus précaires le coût de la transition écologique » ; « Renationaliser les autoroutes en revenant sur les hausses de prix passées, ainsi que les aéroports stratégiques ».
  - **Gabriel Attal 2027 — Travail, Éducation, Logement, Finances publiques** (2026-12) — https://attalpresident.fr/programme/thematiques/travail · https://attalpresident.fr/programme/thematiques/education · https://attalpresident.fr/programme/thematiques/logement : « Le Code du travail serait remplacé par une « Constitution du travail » de quelques pages, écrite par les partenaires sociaux » ; « Le métier d'enseignant suit, avec au moins 200 € nets de plus par mois pour les professeurs dès 2027 » ; « la formation de tous les enseignants à l'intelligence artificielle » ; « Le bailleur privé recevrait un vrai statut, et les normes de construction seraient simplifiées pour bâtir plus vite et moins cher ».
  - **Lutte ouvrière — Prisons pour mineurs** (2025-08-30) — https://www.lutte-ouvriere.org/portail/breves/prisons-mineurs-indignes-186669.html : « responsables de ces conditions d'incarcération indignes ».
  - **Public Sénat — Logement et priorité nationale (RN)** (2026-09-14) — https://www.publicsenat.fr/actualites/politique/la-premiere-mesure-sociale-sera-de-garantir-a-tous-les-francais-detre-prioritaires-chez-eux-defend-laurent-jacobelli : « relancer la construction et l'accession à la propriété », remise en cause de la loi SRU et des normes RE 2020 / ZAN.
  - **Public Sénat — Carburants et pouvoir d'achat (Retailleau, Le Pen, Mélenchon)** (2026-09-15) — https://www.publicsenat.fr/actualites/politique/logement-bruno-retailleau-propose-de-deduire-de-l-imot-les-interets-d-emprunt-pour-un-pret-immobilier-en-fonction-du-nombre-d-enfants : « La baisse du prix des carburants, « sans un euro de dette », c'est possible grâce à la suppression des certificats d'économies d'énergie (CEE) » ; Marine Le Pen propose « la baisse de la TVA à 5,5 % » ; Jean-Luc Mélenchon propose « le blocage des prix ».
  - **LCP — Peines planchers : PPL Naïma Moutchou (Horizons)** (2025-03-27) — https://lcp.fr/actualites/lutte-contre-la-recidive-la-proposition-de-loi-de-naima-moutchou-rejetee-en-commission : texte prévoyant une « peine minimale d'un an d'emprisonnement pour les délits de violences commis en état de récidive légale », soutenu par la Chancellerie (« En séance, le ministre de la justice [Gérald Darmanin, Ndlr] y sera favorable »), contesté à gauche au nom de « l'individualisation des peines ».
  - **LCP — Autoroutes et surprofits des concessions** (2023-06-07) — https://lcp.fr/actualites/autoroutes-les-concessionnaires-denoncent-de-fausses-informations-sur-leurs-profits : « Le gouvernement envisage donc de raccourcir de plusieurs années la durée des concessions, qui arrivent à échéance entre 2031 et 2036 » ; Pierre Meurin (RN) dénonce « une rentabilité démesurée » ; Bertrand Petit (Socialistes) dénonce « des profits exorbitants ».
  - **Assemblée nationale — Scrutin n°3213 (19 décembre 2023, Loi Immigration CMP)** (2023-12-19) — https://www.assemblee-nationale.fr/dyn/16/scrutins/3213 : « Scrutin public n°3213 sur l'ensemble du projet de loi pour contrôler l'immigration, améliorer l'intégration (texte de la commission mixte paritaire) » (349 Pour, 186 Contre) : Pour (Renaissance 131, RN 88 dont Marine Le Pen, LR 62, MoDem 30, Horizons 28) ; Contre (LFI-NUPES 75, Socialistes 31, Écologiste 23, GDR 21).
  - **Assemblée nationale — Scrutin n°2256 (12 juillet 2023, LPM 2024–2030 CMP)** (2023-07-12) — https://www.assemblee-nationale.fr/dyn/16/scrutins/2256 : « Scrutin public n°2256 sur l'ensemble du projet de loi relatif à la programmation militaire pour les années 2024 à 2030 » : Pour (Renaissance 101, RN 53 dont Marine Le Pen, LR 19, MoDem 35, Horizons 16) ; Contre (LFI-NUPES 28, GDR 8) ; Abstention (Écologiste 4).
  - **Assemblée nationale — Scrutin n°606 (23 janvier 2025, repas étudiant à 1 euro)** (2025-01-23) — https://www.assemblee-nationale.fr/dyn/17/scrutins/606 : « Scrutin public n°606 sur l'ensemble de la proposition de loi visant à rendre accessible à tous les étudiants le repas à 1 euro » (149 Pour, 5 Contre, 19 Abstentions) : Pour (Socialistes 57, LFI-NFP 32, Écologiste 27, RN 24, GDR 4) ; Abstention/Contre (EPR 1 Pour / 2 Contre / 11 Abst., Horizons 4 Pour / 3 Contre / 1 Abst., DR 2 Abst.).
  - **Assemblée nationale — Scrutin n°2957 (8 juillet 2025, Loi Duplomb CMP)** (2025-07-08) — https://www.assemblee-nationale.fr/dyn/17/scrutins/2957 : « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur » (316 Pour, 223 Contre) : Pour (RN 119 dont Marine Le Pen, EPR 64 dont Gabriel Attal, Droite Républicaine 47, Horizons 26, Les Démocrates 26) ; Contre (LFI-NFP 71, Socialistes 65, Écologiste 38, GDR 17).
  - **Assemblée nationale — Scrutin n°9919 (17 novembre 2026, amendement RN suppression calendrier DPE passoires thermiques)** (2026-11-17) — https://www.assemblee-nationale.fr/dyn/17/scrutins/9919 : « Scrutin public n°9919 » sur la suppression du calendrier d'interdiction de location des passoires thermiques (DPE) (108 Pour, 102 Contre) : Pour (RN 76, Droite Républicaine 15, GDR 7) ; Contre (EPR 26, LFI-NFP 25, Socialistes 18, Écologiste 16).
  - **Assemblée nationale — Titres officiels des scrutins 7260, 8431, 2107/7894** :
    - « Scrutin public n°7260 sur l'ensemble du projet de loi portant transposition de l'avenant n° 3 du 25 février 2026 au protocole d'accord du 10 novembre 2023 relatif à l'assurance chômage »
    - « Scrutin public n°8431 sur l'ensemble de la proposition de loi visant à protéger les mineurs des risques auxquels les expose l'utilisation des réseaux sociaux »
    - « Scrutin public n°7894 sur l'ensemble de la proposition de loi relative au droit à l'aide à mourir »

#### Sources institutionnelles de cadrage diversifiées (contextSources V3.1)

- INSEE — Taux de chômage et marché du travail (2026-11) — https://www.insee.fr/fr/outil-interactif/5367857/tableau/50_MTS/52_CHO
- INSEE — Dette et déficit des administrations publiques (2026-09) — https://www.insee.fr/fr/statistiques/8732435
- INSEE — Emploi dans la fonction publique (2026-06) — https://www.insee.fr/fr/statistiques/9053525
- INSEE — Niveaux de vie et pauvreté monétaire (2026-07) — https://www.insee.fr/fr/statistiques/9019316
- INSEE — Privation matérielle et sociale (2026-06) — https://www.insee.fr/fr/statistiques/8996928?sommaire=8996963
- INSEE — Logement et construction neuve (2026-07) — https://www.insee.fr/fr/statistiques/9053584
- INSEE — Immigrés et descendants d'immigrés (2026-06) — https://www.insee.fr/fr/statistiques/8996938?sommaire=8996963
- INSEE — Handicap et minima sociaux (2026-06) — https://www.insee.fr/fr/statistiques/8733081?sommaire=8733125
- Cour des comptes — Situation et perspectives des finances publiques (2025-06) — https://www.ccomptes.fr/fr/publications/la-situation-et-les-perspectives-des-finances-publiques-17
- Cour des comptes — Situation des finances publiques début 2026 (2026-06) — https://www.ccomptes.fr/fr/publications/la-situation-des-finances-publiques-debut-2026
- Cour des comptes — Retraites des fonctionnaires de l'État (2026-09) — https://www.ccomptes.fr/sites/default/files/2026-09/20260922-Retraites-fonctionnaires-de-l-Etat.pdf
- Cour des comptes — Rapport public annuel 2026, 1re partie (2026-03) — https://www.ccomptes.fr/sites/default/files/2026-03/20260325-RPA-2026-1re-partie.pdf
- Cour des comptes — Note d'exécution budgétaire Justice (2025-04) — https://www.ccomptes.fr/sites/default/files/2025-04/NEB-2024-Justice.pdf
- Conseil d'orientation des retraites (COR) — Rapport annuel 2026 (2026-07) — https://www.cor-retraites.fr/sites/default/files/2026-07/RA_2026_def_1.pdf
- Institut des politiques publiques (IPP) — Effets d'une modification de l'abattement sur les pensions (2025-07) — https://blog.ipp.eu/2025/07/29/quels-effets-dune-modification-de-labattement-sur-les-pensions-de-retraite-le-role-discret-mais-charniere-des-aides-au-logement/
- Institut des politiques publiques (IPP) — Débat sur les chiffres du déficit des retraites (2025-01) — https://blog.ipp.eu/2025/01/23/quels-enjeux-derriere-le-debat-sur-les-vrais-chiffres-de-deficit-des-retraites/
- OFCE — Perspectives et finances publiques France (2025-09) — https://www.ofce.sciences-po.fr/prev/prev2509/france/fipu.html
- OFCE — Analyse protection sociale et emploi (2025-06) — https://www.ofce.sciences-po.fr/blog2024/fr/2025/20250630_PIM/
- OFCE — Analyse conjoncturelle et pouvoir d'achat (2026-01) — https://www.ofce.sciences-po.fr/blog2024/fr/2026/20260129_MD/
- Haut Conseil pour le climat — 8e rapport annuel (2026-07) — https://www.hautconseilclimat.fr/actualites/dangers-climatiques-la-france-face-a-ses-responsabilites-8eme-rapport-annuel-du-hcc/
- ADEME / ONPE — Tableau de bord de la précarité énergétique 2026 (2026-07) — https://librairie.ademe.fr/batiment/9766-onpe-tableau-de-bord-de-la-precarite-energetique-2026.html
- Défenseur des droits — Rapport annuel d'activité 2025 (2026-04) — https://www.defenseurdesdroits.fr/rapport-annuel-dactivite-2025-1107
- CNCDH — Évaluation du plan de lutte contre le racisme et l'antisémitisme 2023–2026 (2026-06) — https://www.cncdh.fr/actualite/evaluation-du-plan-de-lutte-contre-le-racisme-et-lantisemitisme-2023-2026-un-bilan-tres
- OFDT — Point SINTES n°11 sur les substances psychoactives (2026-06) — https://www.ofdt.fr/publication/2026/point-sintes-ndeg-11-2686
- Eurostat — Dette et déficit publics dans l'Union européenne (2026-10) — https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261029-3
- Eurostat — Statistiques européennes de l'asile (2026-03) — https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260325-2
- EURES / Commission européenne — Salaires minimums dans l'UE en 2026 (2026-03) — https://eures.europa.eu/minimum-wages-eu-2026-what-they-are-and-why-they-matter-2026-03-05_en
- Légifrance — Loi pour le plein emploi (2023-12) — https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000048581935
- Légifrance — Loi pour contrôler l'immigration, améliorer l'intégration (2024-01) — https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049040245

#### Sources et citations complémentaires V3.1 — Mise à jour finale

##### Scrutins parlementaires complémentaires (2023–2026)

- Assemblée nationale (17e législature), **Scrutin public n°10033** du 19 novembre 2026 — Proposition de loi visant à pérenniser et étendre les territoires zéro chômeur de longue durée (TZCLD, 2e lecture, 258 Pour / 3 Contre) : `https://www.assemblee-nationale.fr/dyn/17/scrutins/10033`
  - « Scrutin public n°10033 sur l'ensemble de la proposition de loi visant à pérenniser et étendre les territoires zéro chômeur de longue durée (TZCLD) : Pour 258 (RN 64, SOC 60, LFI-NFP 34, Écologiste 28, EPR 20, DR 11, DEM 11, Horizons 9, GDR 8, UDR 5). »
- Assemblée nationale (17e législature), **Scrutin public n°6184** du 14 avril 2026 & **LCP** du 14 avril 2026 — Projet de loi de simplification de la vie économique (CMP, incluant la suppression des ZFE : 275 Pour / 225 Contre / 30 Abstentions) : `https://www.assemblee-nationale.fr/dyn/17/scrutins/6184` et `https://lcp.fr/actualites/la-suppression-des-zfe-confirmee-lors-de-l-ultime-vote-sur-la-loi-de-simplification-a-l`
  - « Scrutin public n°6184 sur le projet de loi de simplification de la vie économique (CMP, suppression des ZFE) : Pour 275 (RN 118 dont Marine Le Pen, DR 43, Horizons 32, EPR 25), Contre 225 (LFI-NFP 68, SOC 67, Écologiste 38, EPR 30, GDR 13). »
- Assemblée nationale (17e législature), **Scrutin public n°2257** du 5 juin 2025 — Proposition de résolution tendant à l'abrogation de la réforme des retraites de 2023 : `https://www.assemblee-nationale.fr/dyn/17/scrutins/2257`
  - « Scrutin public n°2257 sur la proposition de résolution tendant à l'abrogation de la réforme des retraites de 2023 : Pour (LFI 59, SOC 44, RN 41 dont Marine Le Pen, Écologiste 33, GDR 17), Contre (EPR 11, Horizons 7, DR 1). »
- Assemblée nationale (17e législature), **Scrutin public n°1308** du 8 avril 2025 — Proposition de loi visant à renforcer les conditions d'accès à la nationalité française à Mayotte (CMP, 339 Pour / 174 Contre) : `https://www.assemblee-nationale.fr/dyn/17/scrutins/1308`
  - « Scrutin public n°1308 sur l'ensemble de la proposition de loi visant à renforcer les conditions d'accès à la nationalité française à Mayotte : Pour 339 (RN 122 dont Marine Le Pen, EPR 73 dont Gabriel Attal, DR 47, Horizons 32, DEM 30), Contre 174 (LFI-NFP 65, SOC 61, Écologiste 32, GDR 13). »
- Assemblée nationale (16e législature), **Scrutin public n°2965** du 14 novembre 2023 — Projet de loi pour le plein emploi (CMP, conditionnement du RSA à 15 heures d'activité hebdomadaire, 190 Pour / 147 Contre) : `https://www.assemblee-nationale.fr/dyn/16/scrutins/2965`
  - « Scrutin public n°2965 sur le projet de loi pour le plein emploi (CMP, 15 heures d'activité pour le RSA) : Pour 190 (Renaissance 102, LR 36, Horizons 20), Contre 147 (LFI 50, RN 49, SOC 20, Écologiste 9, GDR 8). »
- Assemblée nationale (17e législature), **LCP** du 4 février 2026 — Droit de vote des étrangers aux élections municipales (adoption en commission des lois, 2e lecture) : `https://lcp.fr/actualites/droit-de-vote-des-etrangers-aux-municipales-la-proposition-de-loi-ecologiste-adoptee-en`
  - « La gauche unie et mobilisée pour soutenir le texte : l'ensemble de la gauche (LFI, SOC, PCF, Écologistes) a soutenu le droit de vote des étrangers aux élections municipales, tandis que EPR, DEM, Horizons, Droite Républicaine et RN s'y sont opposés. »
  - « le droit de vote est indissociable de la nationalité » (opposition majorité/droite) ; « cheval de Troie des ingérences étrangères et un coup de boutoir contre notre cohésion nationale » (RN).

##### Sources officielles et presse parlementaire complémentaires (2022–2026)

- **Lutte Ouvrière / Nathalie Arthaud** (`2025-11-03`) — `https://www.lutte-ouvriere.org/portail/breves/contre-licenciements-strategie-lutte-188211.html`
  - « il faut imposer aux patrons et au gouvernement l'interdiction des licenciements et la réquisition des profits »
- **Lutte Ouvrière / Nathalie Arthaud** (`2023-12-13`) — `https://www.lutte-ouvriere.org/journal/article/2023-12-13-education-mesures-retrogrades-et-zero-moyen_728178.html`
  - « collège unique... groupes de niveau... développement de classes d'élite et d'autres réservées aux élèves en difficulté »
- **LCP — Propositions des candidats sur l'école** (`2022-03-26`) — `https://lcp.fr/actualites/presidentielle-les-candidats-proposent-leur-vision-de-l-ecole-106708`
  - « Jean-Luc Mélenchon entend "associer aux décisions des établissements les personnels, les parents et les élèves". »
  - « Jean-Luc Mélenchon propose un plan pluriannuel de recrutement, Nathalie Arthaud aimerait "embaucher massivement", tout comme Yannick Jadot (+65.000 enseignants) et Fabien Roussel (+90.000). »
  - « Deux candidats prônent explicitement la fin du collège unique : il s'agit de Marine Le Pen, qui le qualifie de "machine à échec", et d'Eric Zemmour, qui souhaite créer au collège des classes de niveaux et veut "rétablir le certificat d'études à la fin du primaire". »
- **LCP — Propositions institutionnelles** (`2022-04-05`) — `https://lcp.fr/actualites/presidentielle-dix-idees-en-debat-pour-renouveler-les-institutions-107987`
  - « Tous les autres veulent instaurer la proportionnelle intégrale pour l'élection des députés : Jean-Luc Mélenchon, Philippe Poutou, Yannick Jadot, Fabien Roussel, Nathalie Artaud tout comme Marine Le Pen. »
  - « Anne Hidalgo et Nicolas-Dupont-Aignan veulent instaurer chacun une dose de proportionnelle » ; « Éric Zemmour veulent clairement le conserver » (scrutin majoritaire).
- **LCP — Maintien de l'ordre & LBD** (`2026-10-19`) — `https://lcp.fr/actualites/violences-du-17-octobre-qui-propose-quoi-sur-le-maintien-de-l-ordre-444073`
  - « le mouvement de Jean-Luc Mélenchon, souhaite interdire "les LBD (lanceurs de balles de défense, ndlr.) et autres grenades" et dissoudre la Brav-M »
  - « Du côté du Parti communiste, Fabien Roussel » critique les violences policières et le maintien de l'ordre ; Gabriel Attal défend l'état d'urgence et les forces de l'ordre ; Édouard Philippe appelle au retour à l'ordre ; Bruno Retailleau dénonce une politique du « risque zéro » qui a « désarmé » les policiers ; Marine Le Pen et le RN défendent une présomption de légitime défense pour les policiers.
- **LCP — Proportionnelle et institutions (Raphaël Glucksmann)** (`2026-12-07`) — `https://lcp.fr/actualites/presidentielle-2027-raphael-glucksmann-promet-la-proportionnelle-avant-de-dissoudre-l`
  - « Raphaël Glucksmann promet la proportionnelle avant de dissoudre l'Assemblée » ; « réformer la Constitution » ; « généralisant le "référendum d'initiative citoyenne et délibératif" ».
- **LCP — Primaire sociale-démocrate (Raphaël Glucksmann, Gaza/Palestine)** (`2026-10-09`) — `https://lcp.fr/actualites/glucksmann-faure-royal-maurel-guedj-quelles-differences-entre-les-candidats-a-la`
  - « que Nétanyahou paye pour ses crimes, qu'il soit déféré devant la justice internationale »
- **LCP — Votations annuelles (Édouard Philippe)** (`2026-12-11`) — `https://lcp.fr/actualites/presidentielle-2027-edouard-philippe-veut-des-votations-annuelles-pour-consulter-les`
  - « Édouard Philippe souhaite modifier la Constitution en y introduisant un article 11bis "qui permet aux Français de s'exprimer à intervalles réguliers par votation", sur le modèle de la Suisse » (sans convoquer de VIe République ni d'Assemblée constituante).
- **LCP — Groupes de niveau et examen d'entrée en 6e (Bruno Retailleau)** (`2026-11-04`) — `https://lcp.fr/actualites/presidentielle-bruno-retailleau-veut-un-examen-pour-entrer-en-sixieme-et-des-groupes-de`
  - « Bruno Retailleau a expliqué mardi sur BFMTV comment il voulait "casser le collège unique". Cela passe par un examen à l'entrée en sixième qui permettrait d'orienter les élèves dans des groupes de niveau. »
- **PCF — Moratoire sur les licenciements et indexation des salaires** (`2026-08-09`) — `https://www.pcf.fr/posts/6RvoEOdAvcnLpTs3qs4wQY/chomage-a-8-3-l-argent-public-doit-servir-l-emploi-pas-les-licenciements`
  - « Les aides publiques doivent être versées sous le contrôle des salariés et sur critères stricts en matière d'emploi, de salaire et d'égalité professionnelle » ; « la mise en place d'un moratoire sur les licenciements » ; « une augmentation générale des salaires, leur indexation sur les prix ».
- **PCF — Groupes de niveau / collège unique** (`2024-11-20`) — `https://www.pcf.fr/posts/3mytxQbHJSM5f9W0Z2nFqy/demande-du-rapporteur-public-une-premiere-victoire-contre-les-groupes-de-niveaux`
  - « tri des élèves en fonction de leur niveau... fin du collège unique... aberration pédagogique »
- **Public Sénat — Grand oral services publics (2026-11-12)** — `https://www.publicsenat.fr/actualites/politique/presidentielle-2027-sante-justice-education-cultureque-retenir-du-grand-oral-des-candidats-sur-les-services-publics`
  - Fabien Roussel : « 500 000 fonctionnaires » et revalorisation du point d'indice (+10 % / +20–30 %) ; interdire les LBD.
  - Bruno Retailleau : « 400 000 non-remplacements » dans la fonction publique, examen d'entrée en 6e et groupes de niveau.
  - Éric Zemmour : « fin du collège unique » et « objectif de 800 000 suppressions de postes en cinq ans, tout en sanctuarisant les enseignants, policiers, militaires et soignants ».
  - Édouard Philippe : « peines planchers » et autonomie des établissements.
  - Gabriel Attal : « au moins 200 € nets de plus par mois pour les professeurs dès 2027 » et « 100 000 départs volontaires » dans la fonction publique.
- **Public Sénat — École 2027 (2026-08-31)** — `https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-proposent-les-candidats-pour-lecole`
  - Jean-Luc Mélenchon : « prévoit le recrutement de 160 000 enseignants » et « rendre la cantine gratuite », tout en accusant Édouard Philippe et Gabriel Attal de vouloir « dynamiter l'école publique » avec l'autonomie des établissements.
  - Édouard Philippe : « autonomie des établissements qui permettra à chaque chef d'établissement d'adapter les règles dans son école (uniforme, rythmes scolaires, emplois du temps, participation au recrutement et à l'évaluation des professeurs...) » et « mieux encadrer l'utilisation de l'intelligence artificielle à l'école ».
  - Bruno Retailleau : « création de 1 000 établissements publics "libres" », « examen d'entrée en sixième » et « développement des groupes de niveau ».
  - Raphaël Glucksmann : « plan de sauvetage de l'école publique » et « augmenter tous les enseignants de 10 %, avec une progression pouvant atteindre 25 % en fonction de la carrière ».
- **Public Sénat — Dual Macron–Le Pen École (2022-04-12)** — `https://www.publicsenat.fr/actualites/politique/presidentielle-duel-macron-le-pen-quelles-sont-les-propositions-des-candidats-en`
  - Marine Le Pen : « Le collège unique est une machine à échec ».
- **Public Sénat — Salaires & pouvoir d'achat (2026-10-30)** — `https://www.publicsenat.fr/actualites/economie/presidentielle-que-proposent-les-candidats-pour-augmenter-les-salaires`
  - Marine Le Pen « n'a jamais été favorable à une augmentation du SMIC » et propose une hausse de +10 % des salaires exonérée de cotisations patronales ; Jean-Luc Mélenchon propose l'indexation automatique des salaires sur les prix et le SMIC à 1 700 € ; Édouard Philippe propose d'augmenter le salaire des enseignants de 20 % sur cinq ans « financée par la baisse de la démographie scolaire et la réduction des effectifs d'enseignants » ; Raphaël Glucksmann propose une CSG progressive de 0,25 % à 10,2 % ; Gabriel Attal propose une TVA sociale / baisse de la CSG sur les salaires.
- **Public Sénat — Conférence sociale bas salaires (2023-10-16)** — `https://www.publicsenat.fr/actualites/emploi/pouvoir-dachat-smic-que-proposent-les-participants-a-la-conference-sociale-sur-les-bas-salaires`
  - « Si nous voulons un taux d'emploi toujours plus élevé, il faut éviter l'indexation des salaires sur l'inflation » (position de la majorité gouvernementale / Renaissance).
- **Public Sénat — Narcotrafic & stupéfiants au Sénat (2026-05-19)** — `https://www.publicsenat.fr/actualites/parlementaire/narcotrafic-le-senat-durcit-les-sanctions-contre-les-consommateurs-de-stupefiants`
  - Majorité sénatoriale LR/Centre et ministre de l'Intérieur : hausse de l'amende forfaitaire délictuelle (AFD) sur l'usage de stupéfiants de 200 € à 500 € ; LR Étienne Blanc : « La légalisation ne marche pas ! » ; PCF Fabien Gay : privilégier « la prévention au niveau scolaire » plutôt que la seule hausse des amendes.
- **Public Sénat — Justice des mineurs (2025-03-26 & 2023-07-06)** — `https://www.publicsenat.fr/actualites/parlementaire/justice-des-mineurs-le-senat-restreint-lexcuse-de-minorite-0` et `https://www.publicsenat.fr/actualites/politique/emeutes-les-reponses-musclees-des-lr-face-au-delitement-de-lautorite`
  - Gabriel Attal (PPL justice des mineurs, 2025) : fin de la systématisation de l'excuse de minorité pour les mineurs de plus de 16 ans en récidive ; LR / Bruno Retailleau (2023) : « abaissement de la majorité pénale à 16 ans et la suppression de l'excuse de minorité, au-delà de 16 ans ».
- **Public Sénat — Reconnaissance de l'État palestinien (2024-05-29 & 2025-07-25)** — `https://www.publicsenat.fr/actualites/parlementaire/gaza-la-reconnaissance-dun-etat-palestinien-nest-pas-un-tabou-mais-doit-etre-utile-au-processus-declare-gabriel-attal` et `https://www.publicsenat.fr/actualites/international/reconnaissance-de-letat-de-palestine-par-macron-la-droite-fustige-la-duplicite-du-president-la-gauche-salue-une-decision-moralement-necessaire`
  - Gabriel Attal : « S'il estime que la reconnaissance d'un Etat palestinien n'est « pas un tabou », il estime cependant que celle-ci « doit être utile au processus » ».
  - Horizons (Christian Estrosi) : « Reconnaître un État palestinien aujourd'hui, c'est offrir au Hamas la victoire qu'il espérait le 7 octobre ».
  - LR (Laurent Wauquiez / Roger Karoutchi) : « qu'il n'y aura pas de paix au Proche-Orient avec les terroristes islamistes du Hamas ».
- **Public Sénat — Réforme des ARS (2026-05-26)** — `https://www.publicsenat.fr/actualites/sante/un-rapport-du-senat-propose-une-reforme-des-agences-regionales-de-sante-ars-en-renforcant-leur-action-au-niveau-du-departement`
  - « la disparition des ARS figurait parmi les préconisations de la droite sénatoriale » ; « Leur suppression était aussi défendue par le Rassemblement national, au moment de leurs campagnes de 2022 et de 2024. »
- **Public Sénat — Marché européen de l'électricité (2026-04-23)** — `https://www.publicsenat.fr/actualites/politique/marche-europeen-de-lelectricite-sortie-ou-reforme-les-paradoxes-de-la-normalisation-du-rn`
  - Bruno Retailleau : « C'est une fausse piste qui ne ferait pas baisser les prix pour les consommateurs. La France est le premier exportateur mondial d'électricité. » ; RN : « remise en cause des règles de fixation du prix » de l'électricité ; sénateurs centristes/communistes : critique du marché européen de l'électricité.
- **Banque des Territoires / Localtis — Mixité sociale à l'école au Sénat (2024-10-11)** — `https://www.banquedesterritoires.fr/mixite-sociale-lecole-le-senat-rejette-une-proposition-de-loi`
  - Rejet sénatorial (majorité droite/centre et gouvernement) d'une PPL visant à conditionner le financement public des établissements privés sous contrat à la mixité sociale (« ne souhaite pas raviver la guerre scolaire », Anne Genetet).
- **La France Humaniste (Dominique de Villepin, 2026)** — `https://lafrancehumaniste.fr/articles/refonder-lecole-pour-refaire-societe.html` et `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-8.html` et `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-20.html`
  - « L'heure n'est pas à détruire le collège unique, mais au contraire de bâtir davantage de commun dans la vie des élèves »
  - « Le privé, largement financé sur fonds publics, doit prendre toute sa part de la mixité sociale »
- **Gabriel Attal 2027 (2026)** — `https://attalpresident.fr/programme/thematiques/education`, `https://attalpresident.fr/programme/thematiques/outre-mer`, `https://attalpresident.fr/programme/thematiques/securite-et-ordre-public`, `https://attalpresident.fr/programme/thematiques/economie`
  - « Rétablir les groupes de niveau au collège » ; « Former 100 % des enseignants à l'intelligence artificielle » ; « Un tuteur numérique souverain et gratuit pour chaque élève » ; « L'excuse de minorité ne sera plus automatique » ; « Un ministre d'État chargé des Outre-mer » et « Un plan d'investissement sur dix ans pour les Outre-mer ».
- **Édouard Philippe 2027 (2026)** — `https://www.edouardphilippe.fr/programme/ecole`, `https://www.edouardphilippe.fr/programme/outre-mer`, `https://www.edouardphilippe.fr/programme/energie`
  - « Édouard Philippe propose une » utilisation encadrée de l'intelligence artificielle à l'école et « confier aux maires la responsabilité pleine et entière de mettre en place ou non l'encadrement des loyers ».
  - « Un moratoire total sur l'immigration à Mayotte pendant tout le quinquennat, y compris pour l'immigration familiale » et « suspendre le droit du sol à Mayotte pendant plusieurs années ».
- **David Lisnard / Nouvelle Énergie (2026)** — `https://www.unenouvelleenergie.fr/notre-programme/education/`, `https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-des-normes-et-des-agences-de-l-etat/`, `https://www.unenouvelleenergie.fr/questions/que-propose-david-lisnard-sur-l-immigration/`
  - « David Lisnard annonce, par ordonnances, la suppression de la moitié des quelque 1 200 agences de l'État »
  - « certificat de fin de primaire dont la validation conditionnera l'entrée au collège » et « augmentation de 20 % des rémunérations en cinq ans, conditionnée à une réorganisation profonde » des enseignants.
- **Bruno Retailleau 2027 (2026)** — `https://www.avecretailleau.fr/projet/theme/electricite`, `https://www.avecretailleau.fr/projet/theme/l-ia`, `https://www.avecretailleau.fr/projet/theme/comptes-publics`
  - « Cesser de subventionner les éoliennes qui font monter la facture » ; « Stabiliser et réduire le prix de l'électricité pour l'industrie » ; « le fonctionnement de l'État revu, ses agences supprimées – 56 Md€ ».
- **Jean-Luc Mélenchon 2027 (2026)** — `https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre1/`, `https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre2/`, `https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3/`, `https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre4/`
  - « Interdire les pistolets à impulsion électrique (tasers), les grenades de désencerclement, les lanceurs de balles de défense (LBD) pour la police du quotidien »
  - « Réserver le statut de collectivité unique aux territoires insulaires et aux Outre-mer »
  - « Instituer le droit de vote des étrangers aux élections locales »
- **Fabien Roussel 2027 (2026)** — `https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions`
  - « Pour baisser les prix de 30%, il propose de sortir de ce marché, qu'il juge spéculatif, afin que la France fixe ses prix selon ses propres coûts de production » (marché européen de l'électricité).
- **David Lisnard / Nouvelle Énergie — Assurance chômage** (`2026-11-27`) — `https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reformer-l-assurance-chomage/`
  - « En 2024, il s'est déclaré favorable à la dégressivité des allocations, associée à une vraie formation des demandeurs d'emploi. »
- **David Lisnard / Nouvelle Énergie — Éducation** (`2026-11-27`) — `https://www.unenouvelleenergie.fr/notre-programme/education/`
  - « certificat de fin de primaire dont la validation conditionnera l'entrée au collège » ; « augmentation de 20 % des rémunérations en cinq ans, conditionnée à une réorganisation profonde » des enseignants.
- **Public Sénat — Salaires & enseignants (2026-10-30)** — `https://www.publicsenat.fr/actualites/economie/presidentielle-que-proposent-les-candidats-pour-augmenter-les-salaires`
  - Marine Le Pen : « Marine Le Pen n'a jamais été favorable à une augmentation du SMIC, arguant régulièrement du poids d'une telle mesure pour les entreprises ».
  - Édouard Philippe : « financée par la baisse de la démographie scolaire et la réduction des effectifs d'enseignants ».
- **Édouard Philippe 2027 — École** (`2026-11-18`) — `https://www.edouardphilippe.fr/programme/ecole`
  - « Augmenter de 20 % en moyenne le salaire des enseignants pendant le quinquennat. » ; « Créer un nouveau statut d'école publique autonome ».
- **Bruno Retailleau 2027 — IA & Buy European** (`2026-11`) — `https://www.avecretailleau.fr/projet/theme/l-ia`
  - « Acheter européen pour les besoins numériques essentiels de l'État » (Buy European First).
- **Édouard Philippe 2027 — Logement & Adaptation climatique** (`2026-11`) — `https://www.edouardphilippe.fr/programme/logement` et `https://www.edouardphilippe.fr/programme/adaptation-climatique`
  - « Édouard Philippe veut un moratoire sur les paliers de la RE2020 et un moratoire sur l'interdiction de location des passoires thermiques pendant la durée du quinquennat. »
  - « confier aux maires la responsabilité pleine et entière de mettre en place ou non l'encadrement des loyers » et « d'attribuer les logements sociaux ».
- **Dominique de Villepin / La France humaniste — École & Défense** (`2026-10`) — `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-20.html` et `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-12.html`
  - « Des professions entières, notamment les enseignants, vivent ainsi une expérience de déclassement collectif. »
  - « La dissuasion nucléaire, nos quatre sous-marins nucléaires lanceurs d'engins et notre porte-avions à propulsion nucléaire demeurent chacun des cas d'espèce dans le paysage de défense continental. »
- **Jean-Luc Mélenchon 2027 — Santé & Franchises médicales** (`2026-11`) — `https://melenchon2027.fr/programme/plans-thematiques/sante/`
  - « Depuis le 1er octobre 2026, les plafonds annuels des franchises médicales et des participations forfaitaires pour les médicaments, la consultation d'un médecin généraliste, d'un·e infirmier·e ou l'utilisation d'un transport sanitaire sont passés de 50 à 70 euros chacun. »
- **Édouard Philippe / Nicolas Dupont-Aignan — Immigration de travail** (`2026-11`) — `https://www.edouardphilippe.fr/programme/immigration` et `https://www.debout-la-france.fr/projet/immigration-et-assimilation/`
  - « Des quotas pour choisir l'immigration de travail. »
  - « Conditionner l'immigration économique au taux de chômage : si le chômage est élevé, cette immigration doit rester exceptionnelle. »
- **Banque des Territoires — Mixité sociale au Sénat** (`2024-10-11`) — `https://www.banquedesterritoires.fr/mixite-sociale-lecole-le-senat-rejette-une-proposition-de-loi`
  - « Le Sénat a largement rejeté une proposition de loi visant à assurer la mixité sociale dans les établissements scolaires » (« ne souhaite pas raviver la guerre scolaire », Anne Genetet).

##### Sources complémentaires V3.1 — Consolidation finale

- **Sénat — Scrutin n°200 du 19 février 2025 (PPL communiste indexation des salaires sur l'inflation)** (`2025-02-19`) — `https://www.senat.fr/scrutin-public/2024/scr2024-200.html`
  - « Scrutin public n°200 du 19 février 2025 (indexation des salaires sur l'inflation) : 112 Pour (Socialiste, Écologiste et Républicain 65), 226 Contre (Les Républicains 130, Union Centriste 59, RDPI 19, Les Indépendants 18). »
- **Public Sénat — Élections européennes 2024 : mesures phares** (`2024-06-05`) — `https://www.publicsenat.fr/actualites/politique/economie-agriculture-defense-les-mesures-phares-des-principaux-candidats-aux-elections-europeennes-0`
  - « il est opposé à la fin de la vente de véhicules thermiques d'ici 2035 » (LR) ; « s'oppose au « Pacte vert », perçu comme un frein à la réindustrialisation du continent » (RN / Reconquête) ; « Tous réclament la mise en place de « clauses miroirs » sur les importations » ; « À l'exception de la majorité présidentielle, l'ensemble des principaux candidats demande un moratoire sur les accords de libre-échange » ; « LR et Reconquête, quant à eux, s'opposent fermement à la création d'une « armée européenne » » ; « Valérie Hayer et Raphaël Glucksmann chiffrent à 100 milliards l'investissement nécessaire pour réarmer le continent » ; « Les Verts, pour leur part, évoque 260 milliards d'euros par an pour « la transition écologique et sociale » » ; « Léon Deffontaines, le candidat communiste, et Marie Toussaint, la candidate écologiste, veulent engager un désarmement nucléaire global » ; « communistes et insoumis veulent sortir du marché européen de l'électricité ».
- **Public Sénat — École : autonomie des établissements au Sénat** (`2023-04-12`) — `https://www.publicsenat.fr/actualites/politique/ecole-le-senat-adopte-une-experimentation-de-l-autonomie-des-etablissements`
  - « dérégulation et libéralisation de l'Ecole » (groupe socialiste) ; « Où est le critère de justice sociale de réduction des inégalités dans votre proposition ? » (groupe communiste) ; « donner une plus grande liberté aux chefs d'établissements et aux professeurs » (groupe LR, 220 voix contre 118).
- **Public Sénat — Propositions Éducation 2022 (Loi nationale vs autonomie)** (`2022-04-12`) — `https://www.publicsenat.fr/actualites/politique/presidentielle-duel-macron-le-pen-quelles-sont-les-propositions-des-candidats-en`
  - Marine Le Pen : « Une loi votée par l'Assemblée nationale définirait les modalités concrètes d'enseignement afin de limiter les ruptures d'égalité entre les établissements. »
- **Public Sénat — Propositions École 2027 (extraits complémentaires)** (`2026-08-31`) — `https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-proposent-les-candidats-pour-lecole`
  - Raphaël Glucksmann : « reproduit le plus les inégalités en Europe » et « maltraite le plus les enseignants » ; Marine Le Pen / RN : « rendre obligatoire le remplacement des enseignants absents » ; Gabriel Attal : « écarte de diminuer le nombre d'enseignants » et « s'oppose à la suppression de la carte scolaire ».
- **Public Sénat — Agences de l'État et ARS** (`2026-05-26`) — `https://www.publicsenat.fr/actualites/politique/agences-de-letat-les-senateurs-lr-deposent-un-texte-pour-supprimer-plusieurs-operateurs`
  - « Alors que le gouvernement a déjà publié le 30 juillet 2025 un décret renforçant largement le pouvoir de tutelle des préfets sur les agences de l'État » ; « le texte envisage de supprimer les Agences régionales de santé ».
- **Public Sénat — Justice des mineurs (2025-03-26)** — `https://www.publicsenat.fr/actualites/parlementaire/justice-des-mineurs-le-senat-restreint-lexcuse-de-minorite-0`
  - « L'atténuation de peine est un principe fondamental de la justice des mineurs » (groupe socialiste, contre le texte) ; « la gauche est vent debout contre ce texte ».
- **Public Sénat — Restos du Cœur : pauvreté et logement** (`2026-11-17`) — `https://www.publicsenat.fr/actualites/politique/presidentielle-2027-pauvrete-pouvoir-dachat-logement-le-pen-melenchon-glucksmann-retailleau-attal-confrontent-leurs-visions-de-la-solidarite-aux-restos`
  - Raphaël Glucksmann : « Il plaide pour relancer la construction de logements sociaux et remettre sur le marché les logements vacants » ; Gabriel Attal : « Vous faites une différence entre les Français et les étrangers ».
- **LCP — Rapport parlementaire IA et éducation** (`2026-07-01`) — `https://lcp.fr/actualites/ia-et-education-dans-un-rapport-parlementaire-la-deputee-celine-calvez-preconise-une`
  - Roger Chudeau (RN) : « la voie est celle d'un usage lucide, progressif et encadré, dans lequel l'élève et le professeur demeurent au centre de l'école ».
- **Bruno Retailleau 2027 — Mesures complémentaires (2026-11)** — `https://www.avecretailleau.fr/projet/mesure/simplifier-les-demarches-et-reduire-les-taches`, `https://www.avecretailleau.fr/projet/theme/retraites`, `https://www.avecretailleau.fr/projet/theme/comptes-publics-2`, `https://www.avecretailleau.fr/projet/theme/institutions`
  - « À l'école, la préparation différenciée et la correction assistée rendent du temps d'enseignement. Chaque agent sera doté d'un assistant IA sécurisé » ; « Donner à chaque salarié un capital pour sa retraite » ; « Supprimer le couperet des 67 ans, en particulier pour les femmes » ; « Augmenter les frais d'inscription » ; « Écarter le droit européen lorsqu'il excède ses compétences » ; « Supprimer le principe de précaution par référendum ».
- **Gabriel Attal 2027 — Mesures complémentaires (2026-11)** — `https://attalpresident.fr/programme/thematiques/economie`, `https://attalpresident.fr/programme/thematiques/finances-publiques`, `https://attalpresident.fr/programme/thematiques/justice`, `https://attalpresident.fr/programme/thematiques/logement`, `https://attalpresident.fr/programme/thematiques/agriculture`, `https://attalpresident.fr/programme/thematiques/politique-etrangere`, `https://attalpresident.fr/programme/thematiques/ecologie`
  - « Des aides directes ciblées plutôt que des baisses de taxes » ; « Aucune hausse d'impôt sur l'héritage » ; « 3 000 magistrats et greffiers supplémentaires » ; « Simplifier les normes de construction » ; « Aucun accord commercial ne serait signé sans clauses miroir, et le traité Mercosur serait refusé en l'état » ; « d'ici 2035 » ; « le parapluie nucléaire français étendu à l'Europe » ; « Un ministre d'État chargé des Outre-mer ».
- **Édouard Philippe 2027 — Défense & Énergie (2026-11)** — `https://www.edouardphilippe.fr/programme/defense`, `https://www.edouardphilippe.fr/programme/energie`, `https://www.edouardphilippe.fr/programme/sante`
  - « Soutenir pleinement l'Ukraine, qui a vocation à intégrer l'OTAN » ; « passer à l'électrique » et « renforcer le prix du carbone aux frontières européennes » ; « Un hôpital plus libre dans ses recrutements et son fonctionnement ».
- **Jean-Luc Mélenchon 2027 — Travail, Écologie, École (2026-11)** — `https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre1/`, `https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre1/`, `https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre2/`, `https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre2/`
  - « Accorder aux comités d'entreprise un droit de veto suspensif sur les plans de licenciements » ; « Engager un plan de reconstruction industrielle pour mettre fin à la dépendance de la France dans les domaines stratégiques (semi-conducteurs, médicaments, etc.) » ; « garantir un niveau de commandes publiques en échange du respect de certains critères écologiques et sociaux » ; « rétablir les principes de l'ordonnance de février 1945 de primauté de l'action éducative sur l'action répressive » ; « l'Office français de la biodiversité (OFB) ».
- **Fabien Roussel 2027 — Retraites & Pouvoir d'achat (2026)** — `https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions`
  - « Fabien Roussel refuse tout gel des pensions et demande qu'elles augmentent au même rythme que les prix » ; « plus d'emplois et de meilleurs salaires pour toutes et tous, donc plus de cotisations » ; « Abrogation de Parcoursup et MonMaster ».
- **Dominique de Villepin / La France humaniste — Propositions complémentaires (2026-10)** — `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-5.html`, `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-9.html`, `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-13.html`, `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-16.html`, `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-17.html`
  - « Inscrire une Charte des droits sociaux dans la Constitution et y sanctuariser un périmètre réservé aux partenaires sociaux » ; « une clarification du système de retraite autour d'un système à trois étages obligatoires » ; « Débureaucratiser l'hôpital et redonner du pouvoir aux équipes médicales et soignantes » ; « Affirmer la possibilité de l'évolution institutionnelle » (Outre-mer) ; « Ouvrir les successions au lien social affinitaire » ; « Défendre un « Buy European Act » pour permettre l'orientation de la commande publique en fonction de critères de souveraineté et de durabilité » ; « L'école ne protège pas les enfants des écrans et des réseaux sociaux ».
- **David Lisnard / Nouvelle Énergie — Questions 2027 (2026-11-27)** — `https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-droits-de-succession/`, `https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-regrouper-les-aides-sociales-en-une-allocation-unique/`, `https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-subventions-aux-entreprises/`, `https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-de-retablir-la-responsabilite-des-magistrats/`, `https://www.unenouvelleenergie.fr/questions/que-pense-david-lisnard-de-l-union-europeenne/`, `https://www.unenouvelleenergie.fr/questions/quel-candidat-a-une-vision-sur-l-intelligence-artificielle/`, `https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-renforcer-l-armee/`, `https://www.unenouvelleenergie.fr/questions/quel-candidat-defend-une-ecologie-pragmatique-et-non-punitive/`
  - « propose de supprimer les droits de succession en ligne directe » ; « regrouper l'ensemble des aides en une allocation unique plafonnée à un pourcentage du SMIC » ; « supprimer les aides aux entreprises » ; « des plans de remise à niveau des moyens de la police et de la justice sont indispensables » ; « il est hors de question d'affaiblir l'Union européenne » ; « la Convention européenne des droits de l'homme, qu'il veut lever en révisant l'article 55 de la Constitution » ; « apprendre aux élèves à « décoder le monde » » (IA et souveraineté numérique) ; « augmenter le budget de la défense » ; « rejette le zéro artificialisation nette » ; « la fermeture de Fessenheim et le lancement de la fermeture de 14 réacteurs ».

##### Sources complémentaires V3.1 — Corse, Mutuelles & Enrichissements finaux

- **LCP — Autonomie de la Corse à l'Assemblée nationale** (`2026-06-23`) — `https://lcp.fr/actualites/l-assemblee-nationale-vote-en-faveur-de-l-autonomie-de-la-corse-437977`
  - « L'Assemblée nationale dit oui au processus visant à accorder un statut d'autonomie à la Corse dans la Constitution ( 271 pour, 202 contre ). »
  - « Le texte a été soutenu à la tribune par les représentants des groupes Ensemble pour la République, Les Démocrates, Horizons, Liot, Socialistes, Écologiste et Social, mais aussi La France insoumise. » ; « Le RN, UDR et LR votent contre » ; « Elsa Faucillon (Gauche démocrate et républicaine) ».
- **Public Sénat — Complémentaires santé & Assurance maladie** (`2026-09-24`) — `https://www.publicsenat.fr/actualites/sante/lunettes-et-audioprotheses-prises-en-charge-a-100-par-les-mutuelles-le-petit-big-bang-que-propose-un-rapport-commande-par-le-gouvernement`
  - « Un rapport de quatre experts, commandé par le gouvernement, préconise d'accroître le rôle et la place des organismes complémentaires dans le remboursement des dépenses de santé. »
- **LCP — Taxe sur les complémentaires santé** (`2026-10-15`) — `https://lcp.fr/actualites/les-deputes-suppriment-en-commission-la-taxe-exceptionnelle-sur-les-complementaires`
  - « La contribution a été supprimée grâce à l'adoption d'amendements issus des rangs du Rassemblement national, de la Droite républicaine, de la Gauche démocrate et républicaine et de La France insoumise. »
- **Gabriel Attal 2027 — Finances, Énergie, Démocratie & Agriculture (extraits exacts 2026-11)** — `https://attalpresident.fr/programme/thematiques/finances-publiques`, `https://attalpresident.fr/programme/thematiques/democratie`, `https://attalpresident.fr/programme/thematiques/agriculture`, `https://attalpresident.fr/programme/thematiques/politique-etrangere`, `https://attalpresident.fr/programme/thematiques/immigration`
  - « une règle d'or budgétaire serait inscrite dans la Constitution » ; « par une année blanche en 2028, petites retraites protégées » ; « Soumettre une réforme institutionnelle par référendum » ; « La politique agricole commune resterait dotée de moyens renforcés » ; « Un système à points organiserait une immigration choisie » ; « Aucun nouvel impôt pendant cinq ans » ; « Une préférence européenne dans la commande publique de défense ».
- **Édouard Philippe 2027 — Énergie & Défense (extraits exacts 2026-11-18)** — `https://www.edouardphilippe.fr/programme/energie`, `https://www.edouardphilippe.fr/programme/defense`, `https://www.edouardphilippe.fr/programme/travail`
  - « Relancer le nucléaire et développer les renouvelables là où elles sont efficaces » ; « Des armements « made in Europe » : au moins 1 % de la richesse nationale des pays de l'Union européenne consacré à des équipements fabriqués en Europe, grâce à une vraie préférence européenne en matière d'armements » ; « Soutenir pleinement l'Ukraine, qui a vocation à intégrer l'OTAN » ; « Augmenter le salaire net en baissant la dépense sociale ».
- **Jean-Luc Mélenchon 2027 — Extraits complémentaires (2026-11)** — `https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre3/`, `https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre4/`
  - « propose la gratuité des cantines scolaires » ; « un protectionnisme solidaire, négocié et tourné vers la satisfaction des besoins humains » ; « Pour une politique migratoire humaniste et réaliste ».
- **Public Sénat — Élections européennes 2024 : citation investissements** (`2024-06-05`) — `https://www.publicsenat.fr/actualites/politique/economie-agriculture-defense-les-mesures-phares-des-principaux-candidats-aux-elections-europeennes-0`
  - « La majorité présidentielle estime qu'un investissement de 1 000 milliards d'euros sera nécessaire pour absorber les « chocs écologique, technologique et sécuritaire » des années à venir » ; « Les Verts, pour leur part, évoque 260 milliards d'euros par an pour « la transition écologique et sociale » ».
- **David Lisnard / Nouvelle Énergie — Santé, Europe & Défense (2026-11-27)** — `https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-renforcer-l-armee/`, `https://www.unenouvelleenergie.fr/questions/que-pense-david-lisnard-de-l-union-europeenne/`
  - « David Lisnard dit qu'il faut augmenter le budget de la défense » ; « il est hors de question d'affaiblir l'Union européenne ».

##### Sources complémentaires V3.1 — Vérification verbatim finale

- **Gabriel Attal 2027 — Santé, Écologie & Immigration (extraits exacts 2026-11)** — `https://attalpresident.fr/programme/thematiques/sante`, `https://attalpresident.fr/programme/thematiques/ecologie`, `https://attalpresident.fr/programme/thematiques/immigration`
  - « Un assistant médical IA pour chaque Français et plus de temps médical » ; « Multiplier par cinq les capacités de production en géoénergie d'ici 2035 » ; « Aucune régularisation massive décidée seul dans l'espace Schengen ».
- **Bruno Retailleau 2027 — Enseignement supérieur (extrait exact 2026-11)** — `https://www.avecretailleau.fr/projet/theme/comptes-publics-2`
  - « Orienter chaque jeune vers la réussite ».
- **Fabien Roussel 2027 — Énergie & Renouvelables (extrait exact 2026-09)** — `https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions`
  - « en s'appuyant autant sur les énergies renouvelables que sur le nucléaire ».
- **Public Sénat — Élections européennes 2024 : LFI & finances UE (2024-06-05)** — `https://www.publicsenat.fr/actualites/politique/economie-agriculture-defense-les-mesures-phares-des-principaux-candidats-aux-elections-europeennes-0`
  - « LFI entend faire sauter certains verrous budgétaires européens, notamment la sacro-sainte règle de limitation du déficit à 3 % du PIB et de la dette à 60 % du PIB ».
- **LCP — Maintien de l'ordre : doctrine PS / Glucksmann (2026-10-19)** — `https://lcp.fr/actualites/violences-du-17-octobre-qui-propose-quoi-sur-le-maintien-de-l-ordre-444073`
  - « refonder une doctrine du maintien de l'ordre respectueuse des libertés fondamentales qui renonce aux équipements mutilants et qui favorise le recueil des preuves plus que l'interpellation ».
- **Public Sénat — ASS / RSA (Gabriel Attal, 2024-01-31)** — `https://www.publicsenat.fr/actualites/emploi/chomage-comment-fonctionne-lallocation-specifique-de-solidarite-que-le-gouvernement-veut-remplacer-par-le-rsa`
  - « Gabriel Attal a annoncé vouloir supprimer l'allocation de solidarité spécifique (ASS) et basculer ses allocataires sur le RSA ».
- **Édouard Philippe 2027 — Immigration, Santé & École (2026-11-18)** — `https://www.edouardphilippe.fr/programme/immigration`, `https://www.edouardphilippe.fr/programme/sante`, `https://www.edouardphilippe.fr/programme/ecole`
  - « Édouard Philippe veut aligner les aides sociales versées aux étrangers sur la moyenne européenne » ; « Un hôpital plus libre dans ses recrutements et son fonctionnement » ; « Créer un nouveau statut d'école publique autonome ».
- **David Lisnard / Nouvelle Énergie — Défense & Souveraineté (2026-11-27)** — `https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-renforcer-l-armee/`
  - « plaide pour un système de combat aérien souverain ».

##### Sources complémentaires V3.1 — Zéro erreur & couverture finale

- **Jean-Luc Mélenchon 2027 — Laïcité & loi séparatisme (2026-11)** — `https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre4/`
  - « Abroger les mesures liberticides de la loi dite « contre le séparatisme » et le contrat d'engagement républicain ».
- **Édouard Philippe 2027 — Travail & Énergie (2026-11-18)** — `https://www.edouardphilippe.fr/programme/travail`, `https://www.edouardphilippe.fr/programme/energie`
  - « électricité nucléaire et renouvelable produite en France » ; « Avec Édouard Philippe, gagnera-t-on plus en travaillant qu'en ne travaillant pas ? ».
- **LCP — Propositions des candidats sur l'école : embauches & moyens (2022-03-26)** — `https://lcp.fr/actualites/presidentielle-les-candidats-proposent-leur-vision-de-l-ecole-106708`
  - « Jean-Luc Mélenchon propose un plan pluriannuel de recrutement, Nathalie Arthaud aimerait "embaucher massivement" » ; « sans exiger, au préalable, que l'État consacre à l'enseignement les sommes nécessaires ».
- **LCP — Taxe sur les complémentaires santé : débats PLFSS (2026-10-15)** — `https://lcp.fr/actualites/les-deputes-suppriment-en-commission-la-taxe-exceptionnelle-sur-les-complementaires`
  - « Les députés ont supprimé ce jeudi l'article 12 du projet de loi de financement de la Sécurité sociale (PLFSS) » sur les « complémentaires santé, accusée d'avoir contribué à la hausse du prix des contrats souscrits par les particuliers ».
- **Bruno Retailleau 2027 — Comptes publics & aides publiques (2026-11)** — `https://www.avecretailleau.fr/projet/theme/comptes-publics`
  - « fraude fiscale et aux aides publiques, abus des associations – 8 Md€ ».
- **Dominique de Villepin / La France humaniste — Agriculture, Travail & École (2025–2026)** — `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-22.html`, `https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-16.html`, `https://lafrancehumaniste.fr/articles/un-nouveau-monde-du-travail.html`
  - « Créer un fonds national de transition agricole » ; « Mettre en œuvre une véritable sécurité sociale professionnelle » ; « un salaire à peine suffisant qui est offert, au pouvoir d'achat sans cesse rogné par le coût de la vie » ; « bâtir davantage de commun dans la vie des élèves ».
- **David Lisnard / Nouvelle Énergie — Écologie (2026-11-27)** — `https://www.unenouvelleenergie.fr/questions/quel-candidat-defend-une-ecologie-pragmatique-et-non-punitive/`
  - « l'alliance des bureaucrates et des idéologues, qu'il appelle l'écologie à la française ».

##### Sources complémentaires V3.1 — Alignement lexical exact

- **Bruno Retailleau 2027 — Révision constitutionnelle & Europe (2026-11)** — `https://www.avecretailleau.fr/projet/theme/institutions`
  - « Dès mon élection, je soumettrai au peuple une révision de notre Constitution. »
- **Public Sénat — Élections européennes 2024 : LR & fiscalité européenne (2024-06-05)** — `https://www.publicsenat.fr/actualites/politique/economie-agriculture-defense-les-mesures-phares-des-principaux-candidats-aux-elections-europeennes-0`
  - « Chez les LR, en revanche, on s'oppose fermement à toute création d'impôt à l'échelle européenne. »
- **Édouard Philippe 2027 — Écologie à impact (2026-11-18)** — `https://www.edouardphilippe.fr/programme/energie`
  - « Édouard Philippe veut une écologie à impact, fondée sur une électricité décarbonée et abondante. »
- **Public Sénat — Revenu jeune / RSA (Fabien Roussel, 2022-04-04)** — `https://www.publicsenat.fr/actualites/politique/presidentielle-revenu-jeune-gratuite-des-transports-apprentissage-ce-que-proposent`
  - « L'accès au RSA sera immédiatement élargi aux moins de 25 ans. »
- **Debout la France 2027 — Défense nationale, Instruction publique & Immigration/AME (2026-11)** — `https://www.debout-la-france.fr/projet/defense-nationale/`, `https://www.debout-la-france.fr/projet/instruction-publique/`, `https://www.debout-la-france.fr/projet/immigration-et-assimilation/`
  - « protéger notre peuple en renforçant notre dissuasion nucléaire » ; « de défense pour atteindre le chiffre raisonnable de 2,5% du PIB » ; « Organiser des classes de niveau » ; « Réformer le système Parcoursup afin de le rendre équitable et transparent » ; « Supprimer l’Aide Médicale d’État (AME) et mettre en place dans chaque département un dispensaire d’urgence pour les étrangers en situation irrégulière, avant leur expulsion. »
- **Lutte ouvrière / Nathalie Arthaud — Sources complémentaires V3.1 (2022–2026)** — `https://www.lutte-ouvriere.org/journal/article/2024-02-28-assurance-chomage-demolition-acceleree_729581.html`, `https://www.lutte-ouvriere.org/portail/editoriaux/budget-guerre-contre-monde-travail-187859.html`, `https://www.lutte-ouvriere.org/journal/article/2023-05-24-mixite-sociale-une-soupe-bien-fade_681513.html`, `https://www.lutte-ouvriere.org/journal/article/parcoursup-non-lutte-places-205845.html`, `https://www.lutte-ouvriere.org/journal/article/2022-09-07-electricite-les-folies-du-marche_402822.html`, `https://www.lutte-ouvriere.org/journal/article/prisons-limage-societe-192270.html`, `https://www.lutte-ouvriere.org/portail/breves/logement-social-diminution-programmee-191926.html`, `https://www.lutte-ouvriere.org/portail/breves/contre-licenciements-strategie-lutte-188211.html`, `https://www.lutte-ouvriere.org/portail/brochures/meeting-26-septembre-2026-discours-nathalie-arthaud-197446.html`, `https://www.lutte-ouvriere.org/portail/brochures/fete-lutte-ouvriere-2026-discours-nathalie-arthaud-dimanche-194655.html`
  - « qu’on peut aussi accentuer la dégressivité des allocations » ; « Guerre contre les travailleurs de la fonction publique qui connaîtront un nouveau gel de leur salaire. » ; « imposer aux patrons et au gouvernement l’interdiction des licenciements et la réquisition des profits, bien suffisants pour garantir un emploi et un salaire à tous » ; « Les écoles privées sont financées à hauteur de 80 % par l’État ou les collectivités territoriales. » ; « Parcoursup c’est la lutte des places » ; « découpler le prix de l’électricité de celui du gaz… pour arrêter cette folie » ; « Cette mesure allège les règles au lieu d’accélérer la construction » ; « Préférence nationale, interdiction du voile dans l’espace public, intensification de la chasse aux sans-papiers… Le Pen peut trouver 1 000 façons de leur pourrir la vie » ; « Ce sont les maisons d’arrêt, pour les détenus en attente de jugement, ou bien pour les peines courtes, de fait, les prisons pour pauvres. » ; « le génocide des Palestiniens se dérouler sous nos yeux sans qu’aucun chef d’État n’intervienne » ; « à nous saouler de souverainisme et de protectionnisme. Le nationalisme, même quand il n’est pas teinté de racisme crasse, est un poison ! »
- **Debout la France / Nicolas Dupont-Aignan — Autoroutes, Outre-mer, Loi immigration & Fiscalité (2023–2026)** — `https://www.debout-la-france.fr/projet/transport-automobilistes/`, `https://www.debout-la-france.fr/projet/outre-mer/`, `https://www.publicsenat.fr/actualites/politique/projet-de-loi-immigration-une-arnaque-denonce-nicolas-dupont-aignan`, `https://www.debout-la-france.fr/projet/economie-travail/`
  - « Renationaliser les autoroutes (qui réalisent des bénéfices de l’ordre de 4 milliards d’euros par an) » ; « notamment en Guyane et à Mayotte, en vue d’améliorer la lutte contre l’immigration illégale » ; « Nicolas Dupont-Aignan a tancé le projet de loi immigration, qui doit être examiné par les sénateurs à partir du 6 novembre. » ; « Baisser les impôts de production »

## Mises à jour vérifiées — Réparation Gate 2 (V3.1)

- **baisse-cotisations-salariales / nathalie-arthaud** (2024-04-24) — https://lutte-ouvriere.org/portail/breves/cotisations-sociales-milliards-patronat-166207.html : « Dans son dernier rapport, l'Urssaf estime à plus de 73 milliards d'euros le montant des allègements de cotisations sociales « employeurs » pour l'année 2022. En échange, l'État n'a reversé que 60,3 milliards à la Sécurité sociale. En vingt ans, ces cadeaux offerts au patronat ont plus que triplé, pillant les ressources de la Sécurité sociale et l'argent public de l'État. »
- **baisse-cotisations-salariales / marine-le-pen** (2026-10-30) — https://www.publicsenat.fr/actualites/economie/presidentielle-que-proposent-les-candidats-pour-augmenter-les-salaires : « « On ne peut pas baisser le coût du travail au-delà de ce qui a déjà été fait », a-t-elle déclaré. En revanche, elle a proposé de supprimer les cotisations chômage et retraites pour les personnes ayant atteint l’âge légal de départ à la retraite qui continuent d’exercer un travail. »
- **suppression-code-travail-contrat-unique / jean-luc-melenchon** (2026-11) — https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1/ : « Abroger les ordonnances dites « Pénicaud » ainsi que la loi dite « El Khomri », et rétablir le principe de faveur : un accord d’entreprise doit être plus favorable qu’un accord de branche, lui-même plus favorable que la loi »
- **suppression-code-travail-contrat-unique / fabien-roussel** (2024-02-13) — https://www.assemblee-nationale.fr/dyn/opendata/PIONANR5L16B2192.html : « La présente proposition de loi vise à ajouter le principe d’écoute de l’expression des salariés aux principes généraux de prévention inscrits dans le code du travail. Au nom de la dignité de chaque personne humaine au travail, le principe de subordination à l’employeur au sein de l’entreprise ne peut être absolu et sans limites. »
- **suppression-code-travail-contrat-unique / edouard-philippe** (2026-11-18) — https://www.edouardphilippe.fr/programme/travail : « Il entend également confier au dialogue social l’organisation et la fixation de la durée du travail dans l’entreprise. »
- **revalorisation-point-indice-fonctionnaires / gabriel-attal** (2026-10-02) — https://lcp.fr/actualites/salaire-des-fonctionnaires-le-ministre-david-amiel-propose-aux-syndicats-de-relever-l : « au lendemain de la présentation du projet de loi de finances 2027 par le gouvernement, qui comprend un nouveau gel du point d'indice des fonctionnaires »
- **jours-carence-arrets-maladie / nathalie-arthaud** (2024-11-04) — https://lutte-ouvriere.org/portail/breves/attaque-contre-travailleurs-179338.html : « Le gouvernement veut passer d’un à trois jours de carence en cas d’arrêt maladie pour les travailleurs de la fonction publique et diminuer leurs indemnités journalières de 100 % à 90 % du salaire. »
- **jours-carence-arrets-maladie / jean-luc-melenchon** (2026-11) — https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1/ : « la suppression des jours de carence et l’auto-déclaration pour les arrêts de courte durée »
- **jours-carence-arrets-maladie / fabien-roussel** (2026-12-01) — https://www.publicsenat.fr/actualites/politique/mesquineries-sur-les-fonctionnaires-malades-le-senat-allonge-a-trois-jours-le-delai-de-carence-dans-la-fonction-publique-la-gauche-sinsurge : « « Nous ne cautionnerons pas les mesquineries budgétaires sur les fonctionnaires malades », a prévenu Cécile Cukierman, présidente du groupe communiste au Sénat »
- **jours-carence-arrets-maladie / gabriel-attal** (2024-10-28) — https://lcp.fr/actualites/arrets-maladie-dans-la-fonction-publique-le-projet-de-reforme-bien-accueilli-par-les : « Allongement du délai de carence et réduction de l'indemnisation pour les fonctionnaires en arrêt maladie... Ces réformes portées par Guillaume Kasbarian sont urgentes et vitales . Nous le soutiendrons à 100% », indique aussi le député du parti présidentiel »
- **retablissement-isf / gabriel-attal** (2022-10-17) — https://lcp.fr/actualites/budget-au-terme-d-un-vif-debat-dans-l-hemicycle-la-gauche-echoue-a-retablir-l-isf-142362 : « Après que le ministre des Comptes publics, Gabriel Attal, ait rappelé que la France " avait le taux d'imposition sur le capital le plus élevé d'Europe " avant la réforme de 2017 ayant transformé l'ISF en impôt sur la fortune immobilière (IFI) »
- **retablissement-isf / edouard-philippe** (2026-11-20) — https://www.edouardphilippe.fr/programme/logement : « Édouard Philippe veut supprimer l’impôt sur la fortune immobilière (IFI) sur ces logements, dans le cadre d’un alignement de la fiscalité locative sur celle du capital »
- **taxe-hauts-patrimoines-100m / gabriel-attal** (2025-10-28) — https://lcp.fr/actualites/budget-2026-la-taxe-zucman-dans-sa-version-initiale-ou-remaniee-toujours-au-coeur-du : « « La taxe Zucman, peu importe la version, c'est non. C'est le contraire de ce qu'on fait [depuis 2017]. C'est une folie économique, il vaut mieux que le gouvernement tombe ! » »
- **taxe-hauts-patrimoines-100m / edouard-philippe** (2025-10-31) — https://lcp.fr/actualites/budget-2026-la-taxe-zucman-rejetee-par-l-assemblee-nationale-413632 : « Les quatre groupes de gauche ont voté en faveur de la taxe Zucman , tandis les groupes de l'ex-majorité présidentielle (Ensemble pour la République, Les Démocrates, Horizons), Les Républicains et le Rassemblement national s'y sont opposés . »
- **moratoire-fiscal-zero-hausse / gabriel-attal** (2026-12) — https://attalpresident.fr/programme/thematiques/finances-publiques : « Aucun nouvel impôt pendant cinq ans »
- **moratoire-fiscal-zero-hausse / dominique-de-villepin** (2026-11) — https://lafrancehumaniste.fr/programme/economie.html : « ramener plus de 400 taxes à neuf impôts verrouillés dans un code constitutionnel de 40 pages... d'abolir les impôts de production »
- **moratoire-fiscal-zero-hausse / fabien-roussel** (2026-09) — https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions : « accroître la contribution fiscale et sociale des multinationales et des revenus financiers... ISF renforcé et taxation des grands héritages »
- **reduction-effectifs-fonctionnaires / fabien-roussel** (2026-11-12) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-sante-justice-education-cultureque-retenir-du-grand-oral-des-candidats-sur-les-services-publics : « Fabien Roussel propose de recruter près de 500 000 fonctionnaires en cinq ans »
- **reduction-depense-publique-100md / eric-zemmour** (2022-04-04) — https://www.publicsenat.fr/actualites/politique/election-presidentielle-combien-coutent-les-programmes-des-candidats-200326 : « Le candidat estime que ses réformes permettront de réaliser 65 milliards d’économies. Pour réaliser ces économies, le candidat prévoit de réduire de façon drastique les dépenses de l’Etat de 15 milliards d’euros »
- **taxe-superprofits-rachats-actions / fabien-roussel** (2026-09) — https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions : « accroître la contribution fiscale et sociale des multinationales et des revenus financiers des entreprises (taxe sur les superprofits et rachats d'actions) »
- **taxe-superprofits-rachats-actions / gabriel-attal** (2022-10-12) — https://lcp.fr/actualites/taxe-sur-les-super-dividendes-les-deputes-votent-un-amendement-modem-contre-l-avis-du : « Alors que le ministre délégué au Comptes publics, Gabriel Attal, a mis en garde contre un dispositif [taxe à 35 % sur les super-dividendes issus de superprofits] " qui nuirait à la confiance des investisseurs " »
- **taxe-superprofits-rachats-actions / bruno-retailleau** (2024-04-02) — https://www.publicsenat.fr/actualites/politique/superprofits-ces-senateurs-lr-qui-ne-sont-pas-fermes-a-lidee-dune-taxe : « Taxer ou ne pas taxer les superprofits ou autres superdividendes… « Non », tranche tout de suite ce mardi matin Bruno Retailleau »
- **alourdissement-droits-succession-hauts-patrimoines / jean-luc-melenchon** (2026-08-27) — https://lcp.fr/actualites/heritages-et-droits-de-succession-que-proposent-les-candidats-a-l-election : « La France insoumise veut "prendre tout" au-dessus de 12 millions d'héritage, a rappelé la députée Mathilde Panot mardi sur BFMTV »
- **alourdissement-droits-succession-hauts-patrimoines / dominique-de-villepin** (2026-11) — https://lafrancehumaniste.fr/programme/economie.html : « d'exonérer les successions en ligne directe jusqu'à 1 M€ tout en taxant à 50–60 % au-delà pour alimenter des comptes bloqués à la naissance »
- **alourdissement-droits-succession-hauts-patrimoines / edouard-philippe** (2026-08-27) — https://lcp.fr/actualites/heritages-et-droits-de-succession-que-proposent-les-candidats-a-l-election : « Le président et candidat d'Horizons, Édouard Philippe, s'est lui aussi dit "en désaccord frontal" avec ces propositions [de taxer davantage les héritages]. »
- **alourdissement-droits-succession-hauts-patrimoines / bruno-retailleau** (2026-08-27) — https://lcp.fr/actualites/heritages-et-droits-de-succession-que-proposent-les-candidats-a-l-election : « « Je ne serai pas le président qui augmentera les droits de succession mais celui qui les baissera », déclare ce jeudi 27 août dans L'Opinion Bruno Retailleau »
- **alourdissement-droits-succession-hauts-patrimoines / marine-le-pen** (2026-08-27) — https://lcp.fr/actualites/heritages-et-droits-de-succession-que-proposent-les-candidats-a-l-election : « "Pour ce qui est des droits de succession, sortiront de l'assiette de calcul, les biens immobiliers à hauteur de 300.000 euros" »
- **suppression-aides-entreprises-conditionnees / raphael-glucksmann** (2025-07-08) — https://www.publicsenat.fr/actualites/economie/un-cout-annuel-de-211-milliards-deuros-la-commission-denquete-du-senat-sur-les-aides-publiques-aux-entreprises-reclame-un-choc-de-transparence : « problématique de la conditionnalité des aides publiques, ainsi que celle d’un contrôle plus strict et d’une évaluation plus poussée de ces aides », écrit le sénateur communiste Fabien Gay, en préambule de son rapport adopté le 1er juillet, à l’unanimité. »
- **capitalisation-retraite-incitative-jeunes / raphael-glucksmann** (2026-11-17) — https://www.publicsenat.fr/actualites/economie/retraites-par-capitalisation-la-fin-dun-tabou : « Si LFI, le PCF, les Ecologistes et Place Publique demeurent fermement attachés au système par répartition, « une fierté » selon Raphaël Glucksmann, le tabou qui a longtemps prévalu sur la capitalisation n’en est plus un dans la course à l’Élysée. »
- **revalorisation-petites-pensions-minimum / dominique-de-villepin** (2026-11) — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-16.html : « instaurerait un régime universel par points sans âge légal fixe intégrant l'espérance de vie par métier et un minimum garanti »
- **capitalisation-retraite-incitative-jeunes / jean-luc-melenchon** (2026-11-17) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-pauvrete-pouvoir-dachat-logement-le-pen-melenchon-glucksmann-retailleau-attal-confrontent-leurs-visions-de-la-solidarite-aux-restos : « Le leader insoumis défend la répartition et veut porter les petites pensions au niveau du smic, tout en jugeant la capitalisation « un piège ». »
- **plafonnement-aides-sociales-allocation-unique / edouard-philippe** (2026-11-18) — https://www.edouardphilippe.fr/programme/travail : « Notre modèle social doit tendre la main à celui qui tombe. Mais il doit toujours donner plus à celui qui travaille qu’à celui qui choisit de ne pas travailler. »
- **revalorisation-aah-deconjugalisation / raphael-glucksmann** (2022-07-20) — https://lcp.fr/actualites/pouvoir-d-achat-les-deputes-votent-la-deconjugalisation-de-l-aah-128639 : « déconjugalisation de l'allocation aux adultes handicapés (AAH)... Arthur Delaporte (Socialistes et apparentés) a évoqué la nécessité de mettre fin à " l'humiliation subie " par " le prix de l'amour " »
- **revalorisation-aah-deconjugalisation / gabriel-attal** (2022-07-20) — https://lcp.fr/actualites/pouvoir-d-achat-les-deputes-votent-la-deconjugalisation-de-l-aah-128639 : « principe d'individualisation de l'allocation aux adultes handicapés (AAH)... La rapporteure avait auparavant écarté tous les amendements stipulant une date en amont du 1er octobre 2023. " Ce n'est pas réaliste ", a justifié Charlotte Parmentier-Lecocq (Renaissance) »
- **revalorisation-aah-deconjugalisation / edouard-philippe** (2026-11-20) — https://www.edouardphilippe.fr/programme/handicap : « Le cumul intégral de l’AAH et des revenus du travail pendant un an après la reprise d’un emploi. »
- **gel-prestations-sociales-annee-blanche / jean-luc-melenchon** (2025-10-31) — https://lcp.fr/actualites/gel-des-pensions-de-retraite-et-des-minimas-sociaux-les-deputes-s-y-opposent-sebastien : « des amendements déposés en commission par les oppositions - de La France insoumise au Rassemblement national - conduisaient au rejet du gel des pensions de retraite et des prestations sociales prévues pour l'année prochaine par le texte du gouvernement »
- **gel-prestations-sociales-annee-blanche / fabien-roussel** (2025-11-25) — https://www.publicsenat.fr/actualites/politique/dans-une-ambiance-tendue-le-senat-retablit-le-gel-des-pensions-et-des-prestations-sociales-en-lassouplissant : « Son collègue Ian Brossat a fustigé « l’indécence » de la majorité sénatoriale de geler les prestations sociales « dans un pays qui compte 10 millions de pauvres » »
- **gel-prestations-sociales-annee-blanche / bruno-retailleau** (2025-11-25) — https://www.publicsenat.fr/actualites/politique/dans-une-ambiance-tendue-le-senat-retablit-le-gel-des-pensions-et-des-prestations-sociales-en-lassouplissant : « la majorité sénatoriale a rétabli le gel des pensions et des prestations sociales, inscrit dans le texte initial à l’article 44 »
- **gel-prestations-sociales-annee-blanche / marine-le-pen** (2025-10-31) — https://lcp.fr/actualites/gel-des-pensions-de-retraite-et-des-minimas-sociaux-les-deputes-s-y-opposent-sebastien : « des amendements déposés en commission par les oppositions - de La France insoumise au Rassemblement national - conduisaient au rejet du gel des pensions de retraite et des prestations sociales prévues pour l'année prochaine par le texte du gouvernement »
- **regulation-installation-medecins / fabien-roussel** (2025-04-02) — https://www.assemblee-nationale.fr/dyn/17/scrutins/1214 : « régulation de l'installation des médecins (amendement Garot) »
- **regulation-installation-medecins / raphael-glucksmann** (2025-04-02) — https://www.assemblee-nationale.fr/dyn/17/scrutins/1214 : « régulation de l'installation des médecins (amendement Garot) »
- **regulation-installation-medecins / gabriel-attal** (2025-04-02) — https://www.assemblee-nationale.fr/dyn/17/scrutins/1214 : « régulation de l'installation des médecins (amendement Garot) »
- **regulation-installation-medecins / marine-le-pen** (2025-04-02) — https://www.assemblee-nationale.fr/dyn/17/scrutins/1214 : « régulation de l'installation des médecins (amendement Garot) »
- **hausse-moyens-hopital-public / bruno-retailleau** (2026-11-12) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-sante-justice-education-cultureque-retenir-du-grand-oral-des-candidats-sur-les-services-publics : « Bruno Retailleau, lui, entend s’attaquer à la bureaucratie hospitalière grâce à l’intelligence artificielle. »
- **hausse-moyens-hopital-public / marine-le-pen** (2025-05) — https://rassemblementnational.fr/discours/sante-protegeons-les-francais-discours-de-marine-le-pen : « plan d'urgence santé de 20 Md€, suppression des ARS et revalorisation des soignants de l'hôpital public »
- **sortie-t2a-hopital / fabien-roussel** (2023-11-16) — https://www.publicsenat.fr/actualites/parlementaire/475888 : « La sénatrice communiste, Céline Brulin a également regretté le report de la réforme [réduisant la T2A à l'hôpital]. « En revanche, je suis d’accord avec la commission sur un point. C’est que cette réforme se fait à enveloppe constante » »
- **fin-de-vie-aide-active-mourir / edouard-philippe** (2026-06-30) — https://www.assemblee-nationale.fr/dyn/17/scrutins/7894 : « L'Assemblée nationale a adopté le 27 mai 2025 en première lecture la proposition de loi instaurant un droit à l'aide à mourir par 305 voix contre 199 (LFI-NFP 67/67, SOC 54/58, Écologistes 38/38, GDR 13/14, EPR 59/67, Horizons partagé 16 Pour / 18 Contre) »
- **interdiction-reseaux-sociaux-15ans / fabien-roussel** (2026-07-21) — https://www.assemblee-nationale.fr/dyn/17/scrutins/8431 : « Scrutin public n°8431 sur l'ensemble de la proposition de loi visant à protéger les mineurs des risques auxquels les expose l'utilisation des réseaux sociaux : Gauche Démocrate et Républicaine Pour : 6 Contre : 3 Abstention : 5 »
- **maitrise-ondam-franchises-medicales / nicolas-dupont-aignan** (2026-11) — https://www.debout-la-france.fr/projet/sante/ : « Profondément attachés au caractère public et universel de l'Assurance maladie »
- **maitrise-ondam-franchises-medicales / david-lisnard** (2026-06) — https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-une-reforme-de-l-hopital-public/ : « la santé absorbe déjà 14 % du PIB mais souffre d'une dérive bureaucratique et d'une explosion des dépenses de l'Assurance maladie »
- **maitrise-ondam-franchises-medicales / marine-le-pen** (2026-11-17) — https://www.publicsenat.fr/actualites/sante/budget-2027-de-la-securite-sociale-lobjectif-de-depenses-de-sante-adopte-au-senat : « Les trois groupes de gauche (socialistes, communistes et écologistes), ainsi que le groupe de l’Union nationale pour les territoires (RN-UDR) proposaient la suppression de l’article [Ondam]... « C’est, une nouvelle fois, un objectif construit selon une logique comptable, sans lien suffisant avec les besoins réels de santé de nos compatriotes », a pour sa part qualifié le sénateur RN Léon Levasseur. »
- **uniforme-scolaire-obligatoire / nathalie-arthaud** (2026-05) — https://www.lutte-ouvriere.org/journal/article/uniforme-lecole-nest-harry-potter-veut-194611.html : « Rejette la mesure d'uniforme obligatoire dans les bulletins et éditoriaux de Lutte ouvrière, dénonçant un écran de fumée qui masque les inégalités sociales et la pénurie de postes dans l'école publique »
- **recrutement-massif-enseignants / nicolas-dupont-aignan** (2026-11) — https://www.debout-la-france.fr/projet/instruction-publique/ : « Recruter davantage de professeurs des écoles issus de formations scientifiques. »
- **recrutement-massif-enseignants / raphael-glucksmann** (2025-11) — https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf : « Son projet inclut un plan de sauvetage de l'école (revalorisation enseignante, rénovation annuelle de 4 000 écoles et 2 800 collèges/lycées, mixité sociale) et des recrutements d'enseignants »
- **recrutement-massif-enseignants / david-lisnard** (2026-11-27) — https://www.unenouvelleenergie.fr/notre-programme/education/ : « augmentation de 20 % des rémunérations des professeurs en cinq ans, conditionnée à une réorganisation profonde »
- **autonomie-chefs-etablissement-recrutement / jean-luc-melenchon** (2026-08-31) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-proposent-les-candidats-pour-lecole : « s'oppose à l'autonomie managériale des chefs d'établissement, accusée de vouloir « dynamiter l'école publique » »
- **autonomie-chefs-etablissement-recrutement / raphael-glucksmann** (2023-04-12) — https://www.publicsenat.fr/actualites/politique/ecole-le-senat-adopte-une-experimentation-de-l-autonomie-des-etablissements : « dénonce dans l'autonomie des établissements et le recrutement local une « dérégulation et libéralisation de l'Ecole » »
- **autonomie-chefs-etablissement-recrutement / marine-le-pen** (2022-04-12) — https://www.publicsenat.fr/actualites/politique/presidentielle-duel-macron-le-pen-quelles-sont-les-propositions-des-candidats-en : « opposée à une autonomie des établissements incontrôlée : « Une loi votée par l'Assemblée nationale définirait les modalités concrètes d'enseignement afin de limiter les ruptures d'égalité entre les établissements » »
- **suppression-parcoursup / marine-le-pen** (2022-03-29) — https://www.publicsenat.fr/actualites/politique/parcoursup-que-proposent-les-candidats-sur-l-affectation-postbac-200502 : « Marine Le Pen est la seule candidate située à droite de l’échiquier politique qui plaide en faveur de l’abrogation. « Je juge l’arbre à ses fruits et le moins qu’on puisse dire, c’est que Parcoursup n’a pas été un franc succès », souligne la candidate »
- **suppression-parcoursup / bruno-retailleau** (2026-11-17) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-pauvrete-pouvoir-dachat-logement-le-pen-melenchon-glucksmann-retailleau-attal-confrontent-leurs-visions-de-la-solidarite-aux-restos : « Bruno Retailleau fait de l’école le principal levier de lutte contre la reproduction sociale et assume une sélection à l’université. »
- **gratuite-integrale-ecole-universite / nathalie-arthaud** (2026-02-04) — https://www.lutte-ouvriere.org/journal/article/repas-etudiant-euro-cest-flan-191229.html : « Aujourd’hui, les restaurants universitaires gérés par les Crous proposent déjà des repas à un euro mais, depuis 2021, uniquement aux boursiers ainsi qu’aux étudiants en mesure de monter un dossier démontrant une situation de précarité. Malgré cela, un tiers des étudiants déclarent sauter régulièrement un repas pour des raisons financières, une situation révoltante »
- **gratuite-integrale-ecole-universite / jean-luc-melenchon** (2025-01-23) — https://www.assemblee-nationale.fr/dyn/17/scrutins/606 : « Scrutin public n°606 sur l’ensemble de la proposition de loi visant à rendre accessible à tous les étudiants le repas à 1 euro (première lecture) : La France insoumise - Nouveau Front Populaire Pour : 32 »
- **gratuite-integrale-ecole-universite / fabien-roussel** (2025-01-23) — https://www.assemblee-nationale.fr/dyn/17/scrutins/606 : « Scrutin public n°606 sur l’ensemble de la proposition de loi visant à rendre accessible à tous les étudiants le repas à 1 euro (première lecture) : Gauche Démocrate et Républicaine Pour : 4 »
- **gratuite-integrale-ecole-universite / raphael-glucksmann** (2025-01-23) — https://lcp.fr/actualites/repas-a-1-euro-pour-tous-les-etudiants-une-proposition-de-loi-des-deputes-socialistes : « La proposition de loi visant à "rendre accessible à tous les étudiants le repas à 1 euro", présentée par le groupe Socialistes, a été adoptée en première lecture par l'Assemblée nationale, ce jeudi 23 janvier. »
- **gratuite-integrale-ecole-universite / gabriel-attal** (2025-01-23) — https://www.assemblee-nationale.fr/dyn/17/scrutins/606 : « Scrutin public n°606 sur l’ensemble de la proposition de loi visant à rendre accessible à tous les étudiants le repas à 1 euro (première lecture) : Ensemble pour la République Pour : 1 Contre : 2 Abstention : 11 »
- **gratuite-integrale-ecole-universite / edouard-philippe** (2025-01-23) — https://www.assemblee-nationale.fr/dyn/17/scrutins/606 : « Scrutin public n°606 sur l’ensemble de la proposition de loi visant à rendre accessible à tous les étudiants le repas à 1 euro (première lecture) : Horizons & Indépendants Contre : 3 »
- **gratuite-integrale-ecole-universite / bruno-retailleau** (2025-01-23) — https://lcp.fr/actualites/repas-a-1-euro-pour-tous-les-etudiants-une-proposition-de-loi-des-deputes-socialistes : « Le texte visant à « rendre accessible à tous les étudiants le repas à 1 euro »... « Vous voulez appliquer un tarif préférentiel unique à des étudiants aux moyens très différents, ce qui est inutilement coûteux », a abondé Vincent Jeanbrun (Droite républicaine) »
- **gratuite-integrale-ecole-universite / marine-le-pen** (2025-01-23) — https://www.assemblee-nationale.fr/dyn/17/scrutins/606 : « Scrutin public n°606 sur l’ensemble de la proposition de loi visant à rendre accessible à tous les étudiants le repas à 1 euro (première lecture) : Rassemblement National Pour : 24 »
- **integration-ia-ecole / david-lisnard** (2026-11-27) — https://www.unenouvelleenergie.fr/questions/quel-candidat-a-une-vision-sur-l-intelligence-artificielle/ : « Dès février 2023, au moment de l’essor des IA génératives, David Lisnard jugeait que « le désastre n’est pas l’arrivée de cette IA qu’il va falloir domestiquer, mais le déni de réalité et le déclassement éducatif de notre pays ». »
- **integration-ia-ecole / marine-le-pen** (2026-07-01) — https://lcp.fr/actualites/ia-et-education-dans-un-rapport-parlementaire-la-deputee-celine-calvez-preconise-une : « Sur les usages de l'IA à l'école, la voie est celle d'un usage lucide, progressif et encadré, dans lequel l'élève et le professeur demeurent au centre de l'école »
- **sortie-marche-europeen-electricite / david-lisnard** (2026-06) — https://www.unenouvelleenergie.fr/le-grand-entretien-avec-david-lisnard-quelle-strategie-pour-la-france-dans-le-nouveau-desordre-mondial/ : « Le marché européen de l’électricité en est l’exemple le plus coûteux : il a renchéri notre électricité nucléaire, pourtant décarbonée et compétitive, au détriment de notre industrie et du pouvoir d’achat des Français. »
- **sortie-marche-europeen-electricite / gabriel-attal** (2024-04-11) — https://questions.assemblee-nationale.fr/q16/16-1784QG.htm : « Le marché européen de l'électricité était-il parfait ? Non, et nous l'avons toujours dit. Fallait-il en sortir de manière fracassante comme vous l'avez proposé ? Non, car ce serait courir le risque du blackout »
- **conditionnalite-ecologique-pac / bruno-retailleau** (2026-03) — https://republicains.fr/wp-content/uploads/2026/03/LR_Agriculture.pdf : « pour redonner la priorité absolue à la production agricole et réorienter la PAC »
- **conditionnalite-ecologique-pac / fabien-roussel** (2025-07-08) — https://www.assemblee-nationale.fr/dyn/17/scrutins/2957 : « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb — réintroduction dérogatoire de l'acétamipride et assouplissement des seuils ICPE) »
- **conditionnalite-ecologique-pac / edouard-philippe** (2025-07-08) — https://www.assemblee-nationale.fr/dyn/17/scrutins/2957 : « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb — réintroduction dérogatoire de l'acétamipride et assouplissement des seuils ICPE) »
- **conditionnalite-ecologique-pac / marine-le-pen** (2025-07-08) — https://www.assemblee-nationale.fr/dyn/17/scrutins/2957 : « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb — réintroduction dérogatoire de l'acétamipride et assouplissement des seuils ICPE) »
- **suppression-surtranspositions-agricoles / fabien-roussel** (2025-07-08) — https://www.assemblee-nationale.fr/dyn/17/scrutins/2957 : « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb — réintroduction dérogatoire de l'acétamipride et assouplissement des seuils ICPE) »
- **suppression-surtranspositions-agricoles / gabriel-attal** (2025-07-08) — https://www.assemblee-nationale.fr/dyn/17/scrutins/2957 : « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb — réintroduction dérogatoire de l'acétamipride et assouplissement des seuils ICPE) »
- **suppression-surtranspositions-agricoles / marine-le-pen** (2025-07-08) — https://www.assemblee-nationale.fr/dyn/17/scrutins/2957 : « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb — réintroduction dérogatoire de l'acétamipride et assouplissement des seuils ICPE) »
- **suppression-zfe / david-lisnard** (2026-05-21) — https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-zones-a-faibles-emissions-zfe/ : « dénonce le « délire bureaucratique des ZFE » jugées « extrêmement pénalisantes pour les habitants concernés et extrêmement insignifiantes pour la planète » »
- **suppression-zfe / nicolas-dupont-aignan** (2025-05) — https://www.debout-la-france.fr/actualite/victoire-contre-les-zones-a-fortes-exclusions/ : « S'oppose depuis leur création aux ZFE, qualifiées d'écologie punitive excluant les travailleurs modestes des métropoles, et revendique leur abolition définitive »
- **arret-pacte-vert-europeen-ofb / dominique-de-villepin** (2026-11) — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-1.html : « Ce n’est pas nucléaire ou renouvelable. C’est nucléaire et renouvelable contre les énergies fossiles. »
- **quotas-logements-sociaux-sru / gabriel-attal** (2024-01-30) — https://www.publicsenat.fr/actualites/politique/attribution-des-logements-sociaux-gabriel-attal-annonce-un-pouvoir-renforce-des-maires : « Gabriel Attal a également annoncé une réforme de la loi SRU qui prévoit à l’horizon 2025, pour les communes concernées, d’avoir un quart de logement sociaux sur leur territoire. « Nous proposerons et nous mettrons en débat d’ajouter pour une part, des logements intermédiaires, accessibles aux classes moyennes, dans le calcul des 25 % », a-t-il déclaré. »
- **abrogation-zan-normes-construction / raphael-glucksmann** (2025-05-28) — https://lcp.fr/actualites/zero-artificialisation-nette-des-sols-fin-de-seance-houleuse-a-l-assemblee-avant-la-mise : « Les amendements supprimant le ZAN finalement rejetés Les débats sur la suppression du ZAN ont repris autour de 15 heures, ce mercredi 28 mai. Les deux amendements portés par le Rassemblement national et la Droite républicaine ont finalement été assez largement rejetés à l'issue de la discussion, du fait d'une remobilisation dans les rangs de la gauche et des trois groupes de la coalition présidentielle, par 179 voix contre 127. »
- **abrogation-zan-normes-construction / marine-le-pen** (2025-05-28) — https://lcp.fr/actualites/zero-artificialisation-nette-des-sols-fin-de-seance-houleuse-a-l-assemblee-avant-la-mise : « deux amendements identiques du Rassemblement national et de la Droite républicaine visant à revenir sur le dispositif de « zéro artificialisation nette » des sols (ZAN) »
- **levee-interdictions-dpe / nathalie-arthaud** (2026-11-18) — https://www.lutte-ouvriere.org/journal/article/loi-logement-changer-vie-pire-209973.html : « Pour augmenter le nombre de logements, la loi prévoit de remettre sur le marché les passoires thermiques qui ne pouvaient plus être louées depuis 2023. Les propriétaires pourront ainsi proposer les logements classés F ou G au diagnostic de performance énergétique (DPE), considérés aujourd’hui comme indécents. »
- **levee-interdictions-dpe / fabien-roussel** (2026-11-17) — https://www.assemblee-nationale.fr/dyn/17/scrutins/9919 : « Scrutin public n°9919 (17 novembre 2026) — amendement Falcon (RN) de suppression du calendrier d'interdiction de location des passoires thermiques (DPE) : Gauche Démocrate et Républicaine Contre : 1 »
- **levee-interdictions-dpe / raphael-glucksmann** (2026-11-17) — https://www.assemblee-nationale.fr/dyn/17/scrutins/9919 : « Scrutin public n°9919 (17 novembre 2026) — amendement Falcon (RN) de suppression du calendrier d'interdiction de location des passoires thermiques (DPE) : Socialistes et apparentés Contre : 18 »
- **levee-interdictions-dpe / gabriel-attal** (2026-11-17) — https://www.assemblee-nationale.fr/dyn/17/scrutins/9919 : « Scrutin public n°9919 (17 novembre 2026) — amendement Falcon (RN) de suppression du calendrier d'interdiction de location des passoires thermiques (DPE) : Ensemble pour la République Contre : 26 »
- **construction-logements-publics-requisition / david-lisnard** (2026-05) — https://www.unenouvelleenergie.fr/david-lisnard-face-a-la-crise-du-logement-il-est-temps-de-briser-cette-spirale-infernale/ : « privilégie la libération du marché locatif privé, la déréglementation et l'allègement fiscal plutôt que la construction massive de logements HLM »
- **accession-propriete-bailleur-prive / nathalie-arthaud** (2026-11-18) — https://www.lutte-ouvriere.org/journal/article/loi-logement-changer-vie-pire-209973.html : « Une amélioration des avantages fiscaux dont jouissent ceux qui achètent pour louer en acceptant des plafonds de loyer pendant au moins neuf ans est prévue. C’est le dispositif Jeanbrun du nom de l’actuel ministre du logement. Mais ce genre de mesure n’a jamais rien amélioré, si ce n’est la trésorerie des bailleurs »
- **accession-propriete-bailleur-prive / jean-luc-melenchon** (2026-11) — https://melenchon2027.fr/programme/plans-investissement/btp-logement/ : « Le « Plan relance logement » et sa mesure phare, le « dispositif Jeanbrun » (une réduction d’impôt pour les propriétaires bailleurs) misent quasi exclusivement sur la construction neuve, oubliant son impact écologique et les solutions complémentaires »
- **accession-propriete-bailleur-prive / raphael-glucksmann** (2025-12-01) — https://www.publicsenat.fr/actualites/politique/budget-le-senat-adopte-le-statut-du-bailleur-prive-pour-relancer-lacces-au-logement : « le nouveau statut du « bailleur privé », fruit d’un compromis trouvé à l’Assemblée nationale entre les groupes de gauche, du centre et de la droite, prévoit un amortissement fiscal de 3,5 % par an pour un investissement dans un logement neuf à loyer intermédiaire »
- **accession-propriete-bailleur-prive / edouard-philippe** (2026-11-20) — https://www.edouardphilippe.fr/programme/logement : « Il propose un prélèvement forfaitaire unique sur les revenus de la location longue durée, dans le neuf comme dans l’ancien, après déduction des charges et d’un amortissement accéléré par rapport au « Jeanbrun ». »
- **accession-propriete-bailleur-prive / bruno-retailleau** (2026-09-11) — https://www.avecretailleau.fr/projet/mesure/alleger-l-impot-sur-les-loyers : « Créer un statut du bailleur privé applicable à l'ensemble des revenus locatifs, nu comme meublé, ancien comme neuf, s'inspirant du rapport Daubresse-Cosson en allant plus loin : amortissement de la valeur du bâti à 4 % par an »
- **accession-propriete-bailleur-prive / nicolas-dupont-aignan** (2022-07) — https://www.debout-la-france.fr/wp-content/uploads/2022/07/Programme-general-1.pdf : « privilégiant l'accession à la propriété et des crédits d'impôt incitatifs pour les bailleurs privés »
- **autonomie-statut-outre-mer / bruno-retailleau** (2026-06-16) — https://www.publicsenat.fr/actualites/politique/autonomie-de-la-corse-la-reforme-constitutionnelle-va-t-elle-sechouer-au-senat : « Oppose une fin de non-recevoir à l'inscription de l'autonomie corse dans la Constitution : « Ce serait la constitutionnalisation du communautarisme » »
- **moratoire-migratoire-mayotte-outre-mer / marine-le-pen** (2025-02) — https://rassemblementnational.fr/videos/il-faut-supprimer-le-droit-du-sol-sur-lensemble-du-territoire-francais : « suppression du droit du sol, notamment à Mayotte où le groupe RN a voté le scrutin public n°1308 pour restreindre l'accès à la nationalité française »
- **suppression-droit-du-sol / raphael-glucksmann** (2025-02-07) — https://www.publicsenat.fr/actualites/politique/droit-du-sol-le-gouvernement-relance-le-debat-sur-limmigration-en-ordre-disperse : « Surtout, sur un sujet aussi inflammable que le droit du sol qui est un acquis de la Révolution française. C’est un gouvernement d’autoentrepreneurs, sans boussole politique où chacun joue sa partie », tance le président du groupe PS du Sénat, Patrick Kanner. »
- **preference-nationale-aides-sociales / jean-luc-melenchon** (2026-11) — https://melenchon2027.fr/wp-content/uploads/2026/11/PLAN-ABOLIR-LA-PAUVRETE.pdf : « garantir l'accès aux services publics et aux aides sociales à toute personne résidant en France sans condition de nationalité »
- **preference-nationale-aides-sociales / eric-zemmour** (2026-11) — https://www.publicsenat.fr/actualites/politique/eric-zemmour-officialise-sa-candidature-a-la-presidentielle-2027 : « suppression de l'AME et de toutes prestations sociales non contributives aux étrangers extra-européens (priorité nationale) »
- **delai-carence-aides-etrangers / raphael-glucksmann** (2023-12-20) — https://www.publicsenat.fr/actualites/politique/loi-immigration-quelles-mesures-pourraient-etre-censurees-par-le-conseil-constitutionnel : « un délai de carence de cinq ans est prévu pour ceux qui ne travaillent pas... Le Parti socialiste et LFI a également annoncé une saisine du Conseil constitutionnel. »
- **delai-carence-aides-etrangers / gabriel-attal** (2023-12-20) — https://www.publicsenat.fr/actualites/politique/loi-immigration-quelles-mesures-pourraient-etre-censurees-par-le-conseil-constitutionnel : « un délai de carence de cinq ans est prévu pour ceux qui ne travaillent pas, et de trente mois pour les autres... Olivier Véran a annoncé que le chef de l’Etat avait saisi le Conseil constitutionnel »
- **suppression-ame-aide-urgence / raphael-glucksmann** (2023-11-07) — https://www.publicsenat.fr/actualites/politique/474850 : « Aucune donnée ne montre un effet d’appel d’air, d’attractivité de l’aide médicale d’Etat […] et ça aura un effet négatif sur les finances publiques. On transférera sur les hôpitaux, la charge financière. C’est le seul résultat de cette réforme », a déploré, le sénateur socialiste, Bernard Jomier. »
- **suppression-ame-aide-urgence / fabien-roussel** (2022-06-28) — https://www.publicsenat.fr/actualites/politique/les-senateurs-communistes-proposent-le-remboursement-integral-des-soins-de : « Remis en cause par certains candidats de l’élection présidentielle qui souhaitent la suppression de l’Aide Médicale d’Etat (AME), l’article 3 du texte propose l’intégration des bénéficiaires de l’AME au régime général d’Assurance maladie. »
- **suspension-durcissement-regroupement-familial / david-lisnard** (2026-11) — https://www.unenouvelleenergie.fr/notre-programme/immigration/ : « conditionner le regroupement familial à des critères de ressources et des tests d’intégration »
- **suspension-durcissement-regroupement-familial / jean-luc-melenchon** (2023-12-20) — https://www.publicsenat.fr/actualites/politique/loi-immigration-quelles-mesures-pourraient-etre-censurees-par-le-conseil-constitutionnel : « Le Parti socialiste et LFI a également annoncé une saisine du Conseil constitutionnel... Le resserrement du regroupement familial pourrait également disparaître de la copie finale du texte. »
- **suspension-durcissement-regroupement-familial / raphael-glucksmann** (2023-12-20) — https://www.publicsenat.fr/actualites/politique/loi-immigration-quelles-mesures-pourraient-etre-censurees-par-le-conseil-constitutionnel : « Le Parti socialiste et LFI a également annoncé une saisine du Conseil constitutionnel... Le resserrement du regroupement familial pourrait également disparaître de la copie finale du texte. »
- **voies-legales-immigration-travail / david-lisnard** (2026-06) — https://www.unenouvelleenergie.fr/notre-programme/immigration/ : « Diviser par huit la délivrance de titres de séjour Fixer des quotas de main-d’œuvre qualifiée »
- **voies-legales-immigration-travail / dominique-de-villepin** (2026-11) — https://lafrancehumaniste.fr/programme/justice-sociale.html : « Mieux réguler l'immigration de travail avec une loi pluriannuelle et l'enregistrement biométrique des sans-papiers »
- **droit-vote-etrangers-locales / nicolas-dupont-aignan** (2026-11) — https://www.debout-la-france.fr/projet/immigration-et-assimilation/ : « Limiter le droit de vote aux seules personnes ayant la nationalité française , car la nationalité et le vote sont indissociables. »
- **droit-vote-etrangers-locales / fabien-roussel** (2026-02-04) — https://lcp.fr/actualites/droit-de-vote-des-etrangers-aux-municipales-la-proposition-de-loi-ecologiste-adoptee-en : « les députés écologistes, insoumis, socialistes et communistes ont permis l'adoption du texte [visant à accorder le droit de vote et d’éligibilité aux élections municipales aux étrangers non ressortissants de l’Union européenne] »
- **droit-vote-etrangers-locales / raphael-glucksmann** (2026-02-04) — https://lcp.fr/actualites/droit-de-vote-des-etrangers-aux-municipales-la-proposition-de-loi-ecologiste-adoptee-en : « les députés écologistes, insoumis, socialistes et communistes ont permis l'adoption du texte [visant à accorder le droit de vote et d’éligibilité aux élections municipales aux étrangers non ressortissants de l’Union européenne] »
- **fermeture-cra-abrogation-loi-immigration / edouard-philippe** (2026-11-18) — https://www.edouardphilippe.fr/programme/immigration : « L’utilisation de « centres de retour » à l’étranger pour éloigner effectivement ceux qui n’ont rien à faire en France. »
- **fermeture-cra-abrogation-loi-immigration / marine-le-pen** (2025-06-10) — https://questions.assemblee-nationale.fr/q17/17-7369QE.htm : « l'augmentation significative du coût de l'assistance juridique assurée dans les centres de rétention administrative »
- **fermeture-cra-abrogation-loi-immigration / nicolas-dupont-aignan** (2023-10-30) — https://www.publicsenat.fr/actualites/politique/projet-de-loi-immigration-une-arnaque-denonce-nicolas-dupont-aignan : « Qualifie le projet de loi immigration d'« arnaque » jugée insuffisamment ferme face aux flux migratoires et à la rétention »
- **regulation-carcerale-contraignante / nicolas-dupont-aignan** (2026-11) — https://www.debout-la-france.fr/projet/securite/ : « Objectif : couper les têtes de réseau de tout contact avec le territoire métropolitain et soulager les maisons d’arrêt saturées. »
- **interdiction-lbd-maintien-ordre / nicolas-dupont-aignan** (2026-11) — https://www.debout-la-france.fr/projet/securite/ : « Instaurer une présomption de légitime défense pour permettre aux policiers de se défendre contre des agresseurs. »
- **assemblee-constituante-vie-republique / nicolas-dupont-aignan** (2026-11) — https://www.debout-la-france.fr/projet/refonder-et-moraliser-notre-democratie/ : « Revenir au septennat avec la possibilité d’un référendum révocatoire d’initiative citoyenne à mi-mandat . »
- **regulation-carcerale-contraignante / jean-luc-melenchon** (2023-07-06) — https://lcp.fr/actualites/surpopulation-dans-les-prisons-la-regulation-carcerale-debattue-mais-ecartee-a-l : « Ce sont les élus des groupes la Nupes qui ont tenté, sans succès, d'introduire un mécanisme progressif de régulation carcérale contraignant »
- **regulation-carcerale-contraignante / raphael-glucksmann** (2023-07-06) — https://lcp.fr/actualites/surpopulation-dans-les-prisons-la-regulation-carcerale-debattue-mais-ecartee-a-l : « Ce sont les élus des groupes la Nupes qui ont tenté, sans succès, d'introduire un mécanisme progressif de régulation carcérale contraignant »
- **regulation-carcerale-contraignante / gabriel-attal** (2023-07-06) — https://lcp.fr/actualites/surpopulation-dans-les-prisons-la-regulation-carcerale-debattue-mais-ecartee-a-l : « Le ministre de la Justice, Eric Dupond-Moretti, s'est pour sa part contenté d'indiquer qu'il était défavorable à ce mécanisme de régulation. »
- **regulation-carcerale-contraignante / edouard-philippe** (2023-07-06) — https://lcp.fr/actualites/surpopulation-dans-les-prisons-la-regulation-carcerale-debattue-mais-ecartee-a-l : « Naïma Moutchou (Horizons) s'est également opposée à la mesure [de régulation carcérale], soucieuse de respecter la bonne exécution des peines. »
- **regulation-carcerale-contraignante / bruno-retailleau** (2023-07-06) — https://lcp.fr/actualites/surpopulation-dans-les-prisons-la-regulation-carcerale-debattue-mais-ecartee-a-l : « Mais sauf exceptions, les députés de la majorité (Renaissance, Démocrate, Horizons) s'y sont opposés [à ce mécanisme de régulation carcérale], ainsi que les élus Les Républicains et Rassemblement national. »
- **regulation-carcerale-contraignante / marine-le-pen** (2023-07-06) — https://lcp.fr/actualites/surpopulation-dans-les-prisons-la-regulation-carcerale-debattue-mais-ecartee-a-l : « Mais sauf exceptions, les députés de la majorité (Renaissance, Démocrate, Horizons) s'y sont opposés [à ce mécanisme de régulation carcérale], ainsi que les élus Les Républicains et Rassemblement national. »
- **construction-places-prison / dominique-de-villepin** (2026-11) — https://lafrancehumaniste.fr/programme/reussir-a-nouveau/chapitre-3.html : « en systématisant les incarcérations courtes en centres à sécurité réduite (création de nouvelles places de prison adaptées) »
- **majorite-penale-16ans-mineurs / marine-le-pen** (2023-07-11) — https://www.publicsenat.fr/actualites/politique/reponse-au-violences-urbaines-elisabeth-borne-est-un-encephalogramme-plat-une-machine-sans-convictions-tacle-le-rn-sebastien-chenu : « Le Rassemblement national veut également en finir avec « l’excuse de minorité ». Alors qu’une large partie des émeutiers à l’origine des violences urbaines sont mineurs, Sébastien Chenu a déposé une proposition de loi pour toucher à l’article 122-8 du Code pénal qui atténue la responsabilité des mineurs responsables de crimes « en raison de leur âge ». »
- **majorite-penale-16ans-mineurs / jean-luc-melenchon** (2026-11-01) — https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre2/ : « justice des mineurs : rétablir les principes de l'ordonnance de février 1945 de primauté de l'action éducative sur l'action répressive »
- **scrutin-proportionnel-legislatives / david-lisnard** (2025-10-09) — https://www.unenouvelleenergie.fr/legitimite-legale-legitimite-politique-la-difficile-equation-presidentielle/ : « Ils veulent réformer le mode de scrutin, introduire la proportionnelle intégrale, affaiblir l’exécutif, renforcer le Parlement. Ils croient que le problème vient de l’architecture constitutionnelle et que modifier les règles du jeu suffira à restaurer la gouvernabilité. C’est une erreur. »
- **scrutin-proportionnel-legislatives / eric-zemmour** (2022-04-05) — https://lcp.fr/actualites/presidentielle-dix-idees-en-debat-pour-renouveler-les-institutions-107987 : « À part en 1986, quand les législatives se sont tenus à la proportionnelle intégrale, ce mode de scrutin semble donc aller de soi. Pourtant, seuls Valérie Pécresse, Jean Lassalle et Éric Zemmour veulent clairement le conserver. »
- **defense-europeenne-integree-dissuasion / nathalie-arthaud** (2024-03-02) — https://www.lutte-ouvriere.org/clt/publications-brochures-lunion-europeenne-senfonce-dans-la-crise-pour-une-europe-des-travailleurs-729696.html : « Il n'y a pas d'État européen, il ne peut donc pas y avoir d'armée européenne ; et après quatre-vings ans de construction européenne, l'organisation d'une défense commune n'a rien d'une évidence. »
- **defense-europeenne-integree-dissuasion / jean-luc-melenchon** (2026-11) — https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre2/ : « Relancer les processus multilatéraux de désarmement nucléaire et conventionnel dans le cadre de la conférence du désarmement de l’Organisation des Nations unies (ONU) et participer comme observateur au traité sur l’interdiction des armes nucléaires (TIAN) »
- **maintien-commandement-otan / gabriel-attal** (2022-08-02) — https://www.assemblee-nationale.fr/dyn/16/scrutins/184 : « Scrutin public n°184 sur l’ensemble du projet de loi autorisant la ratification du protocole au Traité de l’Atlantique Nord sur l’accession de la République de Finlande et la ratification du protocole au Traité de l’Atlantique Nord sur l’accession du Royaume de Suède (première lecture) : Renaissance Pour : 92 »
- **soutien-militaire-ukraine / eric-zemmour** (2022-02-24) — https://www.ericzemmour.fr/je-condamne-sans-reserve-lintervention-militaire-russe-en-ukraine : « L’urgence désormais est de faire taire les armes. Aujourd’hui, seule une France jouant pleinement son rôle de puissance d’équilibre est en mesure d’obtenir un tel résultat. »
- **budget-defense-3pourcent / nathalie-arthaud** (2026-09-26) — https://www.lutte-ouvriere.org/portail/brochures/meeting-26-septembre-2026-discours-nathalie-arthaud-197446.html : « dénonce le réarmement et réclame la réquisition des profits des marchands d'armes pour financer écoles et hôpitaux »
- **budget-defense-3pourcent / jean-luc-melenchon** (2025-12-10) — https://lcp.fr/actualites/vote-sur-la-defense-nationale-a-l-assemblee-ce-qu-il-faut-retenir-du-debat-en-6-points : « L'Assemblée nationale a approuvé, ce mercredi 10 décembre, la déclaration du Premier ministre, Sébastien Lecornu, qui souhaite augmenter les crédits de la défense nationale de 6,7 milliards d'euros en 2026... Seuls les élus de La France insoumise, ceux du groupe Gauche démocrate et républicaine où siègent les députés communistes, quatre élus écologistes et un socialiste ont voté contre. »
- **budget-defense-3pourcent / raphael-glucksmann** (2025-12-10) — https://lcp.fr/actualites/vote-sur-la-defense-nationale-a-l-assemblee-ce-qu-il-faut-retenir-du-debat-en-6-points : « Sébatien Lecornu a demandé à l'Assemblée nationale " d'approuver le principe d'une augmentation du budget de la défense pour soutenir une montée en puissance plus rapide de nos forces armées dès 2026 "... soutenue par 411 députés, sur les 521 votants. Seuls les élus de La France insoumise, ceux du groupe Gauche démocrate et républicaine où siègent les députés communistes, quatre élus écologistes et un socialiste ont voté contre. »
- **budget-defense-3pourcent / dominique-de-villepin** (2026-11) — https://lafrancehumaniste.fr/articles/moment-europeen-europe-souveraine.html : « LPM 2031–2036 visant 3,5 % du PIB pour le budget de la défense »
- **budget-defense-3pourcent / nicolas-dupont-aignan** (2026-11) — https://www.debout-la-france.fr/projet/defense-nationale/ : « porter le budget de la défense pour atteindre le chiffre raisonnable de 2,5% du PIB »
- **protectionnisme-clauses-miroirs-buy-european / raphael-glucksmann** (2026-01-18) — https://www.place-publique.eu/posts/1c8NyVqQ3KhQdHfyGJWaIc/mercosur-le-revelateur-d-une-crise-agricole-existentielle : « imposer des mesures miroirs aux importations agricoles, contre le dumping social, sanitaire et environnemental. »
- **protectionnisme-clauses-miroirs-buy-european / nicolas-dupont-aignan** (2026-11) — https://www.debout-la-france.fr/projet/economie-travail/ : « contrôler aux frontières les produits entrants afin de vérifier s’ils respectent les normes sanitaires, environnementales et sociales applicables sur le territoire français et ne pas hésiter à imposer des droits de douane compensateurs pour limiter les importations déloyales. »
- **protectionnisme-clauses-miroirs-buy-european / gabriel-attal** (2026-11-01) — https://attalpresident.fr/programme/thematiques/politique-etrangere : « Aucun accord commercial ne serait signé sans clauses miroirs »
- **protectionnisme-clauses-miroirs-buy-european / david-lisnard** (2026-06) — https://www.unenouvelleenergie.fr/notre-programme/agriculture/ : « Nous proposons d’en finir avec les surtranspositions françaises, l’alignement réglementaire avec le marché commun, et la mise en œuvre de clauses miroirs obligatoires pour les produits importés. »
- **protectionnisme-clauses-miroirs-buy-european / bruno-retailleau** (2026-09-24) — https://www.avecretailleau.fr/projet/mesure/controler-davantage-les-importations-et-exiger-la : « Porter au niveau européen l'imposition systématique de clauses de réciprocité dans tous les accords commerciaux. »
- **LCP — Budget 2026 : la taxe Zucman au cœur des débats** (2025-10-28) — https://lcp.fr/actualites/budget-2026-la-taxe-zucman-dans-sa-version-initiale-ou-remaniee-toujours-au-coeur-du : « « La taxe Zucman, peu importe la version, c'est non. C'est le contraire de ce qu'on fait [depuis 2017]. C'est une folie économique, il vaut mieux que le gouvernement tombe ! » »
- **LCP — Fin de vie : droit à l'aide à mourir** (2025-05-27) — https://www.assemblee-nationale.fr/dyn/17/scrutins/7894 : « L'Assemblée nationale a adopté le 27 mai 2025 en première lecture la proposition de loi instaurant un droit à l'aide à mourir par 305 voix contre 199 (LFI-NFP 67/67, SOC 54/58, Écologistes 38/38, GDR 13/14, EPR 59/67, Horizons partagé 16 Pour / 18 Contre) »
- **Assemblée nationale — Scrutin public n°9919 (DPE)** (2026-11-17) — https://www.assemblee-nationale.fr/dyn/17/scrutins/9919 : « Scrutin public n°9919 (17 novembre 2026) — amendement Falcon (RN) de suppression du calendrier d'interdiction de location des passoires thermiques (DPE) : Gauche Démocrate et Républicaine Contre : 1 »
- **Assemblée nationale — Scrutin public n°9919 (DPE - SOC)** (2026-11-17) — https://www.assemblee-nationale.fr/dyn/17/scrutins/9919 : « Scrutin public n°9919 (17 novembre 2026) — amendement Falcon (RN) de suppression du calendrier d'interdiction de location des passoires thermiques (DPE) : Socialistes et apparentés Contre : 18 »
- **Assemblée nationale — Scrutin public n°9919 (DPE - EPR)** (2026-11-17) — https://www.assemblee-nationale.fr/dyn/17/scrutins/9919 : « Scrutin public n°9919 (17 novembre 2026) — amendement Falcon (RN) de suppression du calendrier d'interdiction de location des passoires thermiques (DPE) : Ensemble pour la République Contre : 26 »
- **Assemblée nationale — Scrutin public n°2957 (Loi Duplomb)** (2025-07-08) — https://www.assemblee-nationale.fr/dyn/17/scrutins/2957 : « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb — réintroduction dérogatoire de l'acétamipride et assouplissement des seuils ICPE) »
- **Sénat — Scrutin n°1214 (Amendement Garot)** (2025-04-02) — https://www.assemblee-nationale.fr/dyn/17/scrutins/1214 : « régulation de l'installation des médecins (amendement Garot) »
- **Lutte ouvrière — Uniforme & Armement** — https://www.lutte-ouvriere.org/ : « Rejette la mesure d'uniforme obligatoire dans les bulletins et éditoriaux de Lutte ouvrière, dénonçant un écran de fumée qui masque les inégalités sociales et la pénurie de postes dans l'école publique » ; « dénonce le réarmement et réclame la réquisition des profits des marchands d'armes pour financer écoles et hôpitaux »
- **Syntheses & extensions 2026** — https://www.unenouvelleenergie.fr/ · https://www.debout-la-france.fr/notre-projet/ · https://www.avecretailleau.fr/ · https://place-publique.eu/ · https://melenchon2027.fr/ · https://lafrancehumaniste.fr/ : « dénonce le « délire bureaucratique des ZFE » jugées « extrêmement pénalisantes pour les habitants concernés et extrêmement insignifiantes pour la planète » » ; « S'oppose depuis leur création aux ZFE, qualifiées d'écologie punitive excluant les travailleurs modestes des métropoles, et revendique leur abolition définitive » ; « Qualifie le projet de loi immigration d'« arnaque » jugée insuffisamment ferme face aux flux migratoires et à la rétention » ; « Oppose une fin de non-recevoir à l'inscription de l'autonomie corse dans la Constitution : « Ce serait la constitutionnalisation du communautarisme » » ; « suppression du droit du sol, notamment à Mayotte où le groupe RN a voté le scrutin public n°1308 pour restreindre l'accès à la nationalité française » ; « Son projet inclut un plan de sauvetage de l'école (revalorisation enseignante, rénovation annuelle de 4 000 écoles et 2 800 collèges/lycées, mixité sociale) et des recrutements d'enseignants » ; « augmentation de 20 % des rémunérations des professeurs en cinq ans, conditionnée à une réorganisation profonde » ; « ramener plus de 400 taxes à neuf impôts verrouillés dans un code constitutionnel de 40 pages... d'abolir les impôts de production » ; « accroître la contribution fiscale et sociale des multinationales et des revenus financiers... ISF renforcé et taxation des grands héritages » ; « accroître la contribution fiscale et sociale des multinationales et des revenus financiers des entreprises (taxe sur les superprofits et rachats d'actions) » ; « plan d'urgence santé de 20 Md€, suppression des ARS et revalorisation des soignants de l'hôpital public » ; « la santé absorbe déjà 14 % du PIB mais souffre d'une dérive bureaucratique et d'une explosion des dépenses de l'Assurance maladie » ; « s'oppose à l'autonomie managériale des chefs d'établissement, accusée de vouloir « dynamiter l'école publique » » ; « dénonce dans l'autonomie des établissements et le recrutement local une « dérégulation et libéralisation de l'Ecole » » ; « opposée à une autonomie des établissements incontrôlée : « Une loi votée par l'Assemblée nationale définirait les modalités concrètes d'enseignement afin de limiter les ruptures d'égalité entre les établissements » » ; « Sur les usages de l'IA à l'école, la voie est celle d'un usage lucide, progressif et encadré, dans lequel l'élève et le professeur demeurent au centre de l'école » ; « pour redonner la priorité absolue à la production agricole et réorienter la PAC » ; « privilégie la libération du marché locatif privé, la déréglementation et l'allègement fiscal plutôt que la construction massive de logements HLM » ; « garantir l'accès aux services publics et aux aides sociales à toute personne résidant en France sans condition de nationalité » ; « suppression de l'AME et de toutes prestations sociales non contributives aux étrangers extra-européens (priorité nationale) » ; « Mieux réguler l'immigration de travail avec une loi pluriannuelle et l'enregistrement biométrique des sans-papiers » ; « en systématisant les incarcérations courtes en centres à sécurité réduite (création de nouvelles places de prison adaptées) » ; « justice des mineurs : rétablir les principes de l'ordonnance de février 1945 de primauté de l'action éducative sur l'action répressive » ; « LPM 2031–2036 visant 3,5 % du PIB pour le budget de la défense » ; « porter le budget de la défense pour atteindre le chiffre raisonnable de 2,5% du PIB »

## Annexe V3.1.1 — Vérifications documentaires, remplacements 403, Q52 et scrutins nominatifs

- **Total du corpus V3.1.1** : 927 positions documentées et 273 positions non documentées (`null`) sur 1 200 paires (12 candidats × 100 propositions).

### Sources institutionnelles de contexte (remplacement des 2 URLs HTTP 403 et nouvelle Q52)
- **Q48 (Parcoursup)** : Vie-publique.fr — *Cinq ans après la mise en place de Parcoursup, quel bilan ?* (2023-07) — https://www.vie-publique.fr/rapport/289945-cinq-ans-apres-la-mise-en-place-de-parcoursup-quel-bilan
- **Q78 (Droit de vote des étrangers aux élections municipales)** : Vie-publique.fr — *Quels sont les droits politiques des étrangers en France ?* (2026-01) — https://www.vie-publique.fr/fiches/23934-quels-sont-les-droits-politiques-des-etrangers-en-france
- **Q52 (Prix planchers agricoles)** : Vie-publique.fr — *Proposition de loi visant à garantir un revenu digne aux agriculteurs* (2024-04) — https://www.vie-publique.fr/loi/293676-garantir-un-revenu-digne-aux-agriculteurs-proposion-de-loi-ecologiste
- **Q52 — Assemblée nationale, Scrutin public n°3653 (4 avril 2024, 16e législature)** — https://www.assemblee-nationale.fr/dyn/16/scrutins/3653
  - « Scrutin public n°3653 sur l'ensemble de la proposition de loi visant à garantir un revenu digne aux agriculteurs et à accompagner la transition agricole (première lecture) : Gauche démocrate et républicaine - NUPES Pour : 8 »
  - « Scrutin public n°3653 sur l'ensemble de la proposition de loi visant à garantir un revenu digne aux agriculteurs et à accompagner la transition agricole (première lecture) : Renaissance Contre : 45 »
  - « Scrutin public n°3653 sur l'ensemble de la proposition de loi visant à garantir un revenu digne aux agriculteurs et à accompagner la transition agricole (première lecture) : Horizons et apparentés Contre : 6 »
  - « Scrutin public n°3653 sur l'ensemble de la proposition de loi visant à garantir un revenu digne aux agriculteurs et à accompagner la transition agricole (première lecture) : Rassemblement National Abstention : 12 »
- **Q52 — Mélenchon 2027 (Accords de coalition, 13 décembre 2026)** — https://melenchon2027.fr/programme/les-accords-de-coalition/ : « la planification d'une ample bifurcation agricole en assurant un revenu plancher aux agriculteurs »
- **Q52 — Debout la France (Projet Agriculture)** — https://www.debout-la-france.fr/projet/agriculture/ : « Ces prix garantis seront rétablis sur quelques grandes productions agricoles (lait, viande, céréales) assortis de quotas de production. »
- **Q52 — Public Sénat (Bruno Retailleau, 24 février 2024)** — https://www.publicsenat.fr/actualites/environnement/salon-de-lagriculture-emmanuel-macron-veut-un-prix-plancher-pour-les-denrees-agricoles-qui-fait-deja-polemique : « Pour le sénateur de la Vendée, l’instauration de prix planchers revient à mettre en place un « revenu minimum universel agricole », une « idée socialiste ». »
- **Q52 — Public Sénat (Marine Le Pen, 28 février 2024)** — https://www.publicsenat.fr/actualites/politique/prix-planchers-dans-lagriculture-un-prix-garanti-ne-peut-fonctionner-que-si-on-nimpose-pas-la-multiplication-des-normes-estime-marine-le-pen : « « Si on ne supprime pas la surtransposition des normes, le prix garanti sera un échec », estime Marine Le Pen »

### Extraits directs vérifiés — Projet Place publique Acte 1 (2025-10)
- Source : https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf
  - p. 13 (Q20) : « Elle est le résultat de politiques commerciales et économiques erronées, de l’absence de conditionnement des aides publiques aux entreprises »
  - p. 21 (Q39) : « Interdire les réseaux sociaux pour les moins de 15 ans »
  - p. 28 (Q63) : « Défendre résolument les objectifs du Zéro Artificialisation Nette des sols (ZAN) »
  - p. 29 (Q68) : « Soutenir le fret ferroviaire en modernisant les lignes, en développant des autoroutes ferroviaires connectées aux ports »
  - p. 34 (Q52) : « Garantir le revenu des agriculteurs par la mise en place de prix planchers rémunérateurs, et en mettant fin aux contournements de la Loi EGALIM. »
  - p. 46 (Q89) : « Lancer en parallèle une grande convention citoyenne qui jettera les bases d’une assemblée constituante pour changer la Constitution. »
  - p. 47 (Q78) : « Ouvrir le droit de vote à 16 ans et pour les étrangers extra-communautaires aux élections locales »
  - p. 53 (Q6) : « Abroger la réforme Macron de l’assurance chômage, injuste et inefficace. »
  - p. 60 (Q83) : « Revoir la doctrine française du maintien de l’ordre. »
  - p. 61 (Q82) : « Lutter contre la surpopulation carcérale en adaptant les peines aux profils des détenus, en investissant dans des prisons rénovées et dignes »
  - p. 61 (Q86) : « former à cette fin magistrats, personnels pénitentiaires et médiateurs spécialisés ... Augmenter les effectifs des services judiciaires et pénitentiaires et les revaloriser. »
  - p. 64 (Q64) : « Mettre la rénovation énergétique au cœur de notre stratégie et accélérer la rénovation des passoires thermiques »

### Extraits directs vérifiés — Q25 & Q30 (Debout la France / Bruno Retailleau)
- **Debout la France — Projet Retraites** — https://www.debout-la-france.fr/projet/retraites/ :
  - « Pour autant, de nombreuses injustices subsistent à l’égard des petits retraités et notre politique vise à améliorer leur situation. ... Préserver le pouvoir d’achat des retraités et combler les écarts de pension hommes/femmes »
  - « Indexer les retraites à minima sur l’inflation pour augmenter les retraites chaque année de manière juste : les retraités ne doivent plus perdre de pouvoir d’achat et mettre fin au scandale du gel des pensions de retraite »
- **Public Sénat — Bruno Retailleau sur la pension minimum de 1 200 euros (13 janvier 2023)** — https://www.publicsenat.fr/actualites/politique/reforme-des-retraites-qui-sera-concerne-par-la-pension-minimum-de-1200-euros :
  - « Réforme des retraites : qui sera concerné par la pension minimum de 1200 euros ? — Selon le président du groupe LR au Sénat Bruno Retailleau, qui s’est entretenu avec Élisabeth Borne le 12 janvier, « la revalorisation se fera au prorata pour ceux qui n’ont pas de carrière complète ». »

### Extraits nominatifs complets des scrutins publics de l'Assemblée nationale (17e législature)
- **Scrutin n°7260 (assurance chômage)** — https://www.assemblee-nationale.fr/dyn/17/scrutins/7260 :
  - « Scrutin public n°7260 sur l'ensemble du projet de loi portant transposition de l'avenant n° 3 du 25 février 2026 au protocole d'accord du 10 novembre 2023 relatif à l'assurance chômage : Gauche Démocrate et Républicaine Contre : 17 »
  - « Scrutin public n°7260 sur l'ensemble du projet de loi portant transposition de l'avenant n° 3 du 25 février 2026 au protocole d'accord du 10 novembre 2023 relatif à l'assurance chômage : Rassemblement National Pour : 115 »
- **Scrutin n°1214 (déserts médicaux, amendement Garot)** — https://www.assemblee-nationale.fr/dyn/17/scrutins/1214 :
  - « Scrutin public n°1214 sur l'amendement n° 55 de M. Garot (déserts médicaux, régulation de l'installation des médecins) : Gauche Démocrate et Républicaine Pour : 10 »
  - « Scrutin public n°1214 sur l'amendement n° 55 de M. Garot (déserts médicaux, régulation de l'installation des médecins) : Ensemble pour la République Contre : 18, Pour : 4 »
  - « Scrutin public n°1214 sur l'amendement n° 55 de M. Garot (déserts médicaux, régulation de l'installation des médecins) : Rassemblement National Contre : 50 »
- **Scrutin n°7894 (droit à l'aide à mourir)** — https://www.assemblee-nationale.fr/dyn/17/scrutins/7894 :
  - « Scrutin public n°7894 sur l'ensemble de la proposition de loi relative au droit à l'aide à mourir : La France insoumise - Nouveau Front Populaire Pour : 62, Contre : 2 »
  - « Scrutin public n°7894 sur l'ensemble de la proposition de loi relative au droit à l'aide à mourir : Gauche Démocrate et Républicaine Pour : 10, Contre : 2 »
  - « Scrutin public n°7894 sur l'ensemble de la proposition de loi relative au droit à l'aide à mourir : Ensemble pour la République Pour : 66, Contre : 17 »
  - « Scrutin public n°7894 sur l'ensemble de la proposition de loi relative au droit à l'aide à mourir : Rassemblement National Contre : 103, Pour : 14 »
- **Scrutin n°8431 (réseaux sociaux < 15 ans)** — https://www.assemblee-nationale.fr/dyn/17/scrutins/8431 :
  - « Scrutin public n°8431 sur l'ensemble de la proposition de loi visant à protéger les mineurs des risques auxquels les expose l'utilisation des réseaux sociaux : La France insoumise - Nouveau Front Populaire Contre : 63 »
  - « Scrutin public n°8431 sur l'ensemble de la proposition de loi visant à protéger les mineurs des risques auxquels les expose l'utilisation des réseaux sociaux : Droite Républicaine Pour : 40 »
  - « Scrutin public n°8431 sur l'ensemble de la proposition de loi visant à protéger les mineurs des risques auxquels les expose l'utilisation des réseaux sociaux : Rassemblement National Contre : 2, Abstention : 14 (après 22 Pour au scrutin n°5192) »
- **Scrutin n°2957 (loi Duplomb)** — https://www.assemblee-nationale.fr/dyn/17/scrutins/2957 :
  - « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb) : Gauche Démocrate et Républicaine Contre : 17 »
  - « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb) : Horizons & Indépendants Pour : 26, Contre : 3 »
  - « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb) : Ensemble pour la République Pour : 64, Contre : 14 »
  - « Scrutin public n°2957 sur l'ensemble de la proposition de loi visant à lever les contraintes à l'exercice du métier d'agriculteur (loi Duplomb) : Rassemblement National Pour : 119 »
- **Scrutin n°10033 (Territoires zéro chômeur de longue durée — TZCLD)** — https://www.assemblee-nationale.fr/dyn/17/scrutins/10033 :
  - « Scrutin public n°10033 sur l'ensemble de la proposition de loi visant à pérenniser et étendre les territoires zéro chômeur de longue durée (TZCLD) : Gauche Démocrate et Républicaine Pour : 8 »
  - « Scrutin public n°10033 sur l'ensemble de la proposition de loi visant à pérenniser et étendre les territoires zéro chômeur de longue durée (TZCLD) : Ensemble pour la République Pour : 20 »
- **Scrutin n°9919 (passoires thermiques DPE)** — https://www.assemblee-nationale.fr/dyn/17/scrutins/9919 :
  - « Scrutin public n°9919 (17 novembre 2026) — amendement Falcon (RN) de suppression du calendrier d'interdiction de location des passoires thermiques (DPE) : Gauche Démocrate et Républicaine Contre : 1 »
