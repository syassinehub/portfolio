// ============================================
// CONTENU DU SITE
// ============================================
// Tout le contenu affiché est ici : modifier ce fichier, puis publier.
// - L'ordre des éléments dans chaque liste est l'ordre d'affichage.
// - Un champ optionnel vide peut simplement être omis.
// - Images : chemin local (assets/…) ou URL https.
// - Collaborateurs : position sur le globe = lat/lng si fournis, sinon institution
//   connue (INSTITUTION_COORDS dans js/globe.js), sinon centre du pays (COUNTRY_COORDS).
// - Enseignement : `link` (optionnel) ajoute un lien « Learn more ».
// - Médiation : `video` (YouTube ou Vimeo) devient un lecteur intégré ; `link` = lien « Learn more »
//   (s'il n'y a pas de `video`, un `link` YouTube/Vimeo sert aussi de lecteur).
// - Description : une ligne vide (\n\n) sépare les paragraphes ; seul le premier
//   est affiché avant « Read more ».

const CONTENT = {
    publications: [
        {
            title: "Catchment scale impact on nitrogen retention processes: a modelling approach",
            authors: "Wafa Malik, Patrick Durand & François Oehler",
            journal: "Submitted manuscript · preprint on SSRN",
            link: "https://doi.org/10.2139/ssrn.5853522",
            image: "assets/publications/catchment-nitrogen-retention.webp",
        },
        {
            title: "Enhancing territorial life cycle assessment with integrated assessment modeling of agricultural landscapes: insights from a French cropping region",
            authors: "Wafa Malik, Julie Auberger, Manon Dardonville, Nirina Ratsimba, Olivier Therond & Eléonore Loiseau",
            journal: "Science of the Total Environment",
            year: "2025",
            link: "https://doi.org/10.1016/j.scitotenv.2025.180951",
            image: "assets/publications/territorial-lca-2025.webp",
        },
        {
            title: "Nitrogen mitigation scenarios to reduce coastal eutrophication",
            authors: "Wafa Malik, François Oehler, Lea Sgro & Patrick Durand",
            journal: "Agrosystems, Geosciences & Environment",
            year: "2022",
            link: "https://doi.org/10.1002/agg2.20319",
            image: "assets/publications/coastal-eutrophication-2022.webp",
        },
        {
            title: "Coupled DSSAT-SWAT models to reduce off-site N pollution in Mediterranean irrigated watershed",
            authors: "Wafa Malik, Maite Jiménez-Aguirre & Farida Dechmi",
            journal: "Science of the Total Environment",
            year: "2020",
            link: "https://doi.org/10.1016/j.scitotenv.2020.141000",
            image: "assets/publications/dssat-swat-2020.webp",
        },
        {
            title: "Modelling agricultural nitrogen losses to enhance the environmental sustainability under Mediterranean conditions",
            authors: "Wafa Malik & Farida Dechmi",
            journal: "Agricultural Water Management",
            year: "2020",
            link: "https://doi.org/10.1016/j.agwat.2019.105966",
        },
        {
            title: "DSSAT modelling for best irrigation management practices assessment under Mediterranean conditions",
            authors: "Wafa Malik & Farida Dechmi",
            journal: "Agricultural Water Management",
            year: "2019",
            link: "https://doi.org/10.1016/j.agwat.2019.01.017",
            image: "assets/publications/dssat-irrigation-2019.webp",
        },
        {
            title: "DSSAT-CERES-maize modelling to improve irrigation and nitrogen management practices under Mediterranean conditions",
            authors: "Wafa Malik, Ramon Isla & Farida Dechmi",
            journal: "Agricultural Water Management",
            year: "2019",
            link: "https://doi.org/10.1016/j.agwat.2018.10.022",
        },
        {
            title: "Modelización y propuesta normativa para mejorar acotar la problemática de la contaminación por nitratos y fósforo",
            authors: "Farida Dechmi, Wafa Malik, Ignacio Clavería, Maria Balcells & Daniel Isidoro",
            journal: "Riegos del Alto Aragón",
            year: "2019",
            link: "https://dialnet.unirioja.es/servlet/articulo?codigo=6735729",
        },
        {
            title: "Adapting the CROPGRO model to simulate alfalfa growth and yield",
            authors: "Wafa Malik, Kenneth J. Boote, Gerrit Hoogenboom, José Cavero & Farida Dechmi",
            journal: "Agronomy Journal",
            year: "2018",
            link: "https://doi.org/10.2134/agronj2017.12.0680",
        },
        {
            title: "Gestión agronómica y medioambiental del regadío del Valle Medio del Ebro: evaluación de las buenas prácticas en el maíz",
            authors: "Wafa Malik, Ramon Isla & Farida Dechmi",
            journal: "Tierras",
            year: "2018",
            link: "https://zaguan.unizar.es/record/87649/files/texto_completo.pdf",
        },
    ],
    collaborators: [
        {
            name: "Dr. Imen Khouni",
            title: "Researcher",
            institution: "Water Research and Technology Center",
            country: "Tunisia",
            link: "https://www.researchgate.net/profile/Imen-Khouni",
            image: "assets/collaborators/imen-khouni.jpg",
        },
        {
            name: "Dr. Carlos Bautista-Capetillo",
            title: "Professor",
            institution: "Universidad Autónoma de Zacatecas",
            country: "Mexico",
            link: "https://mcpi.uaz.edu.mx/wp-content/uploads/2021/03/Dr.-Carlos-Bautista-Capetillo.pdf",
            image: "assets/collaborators/carlos-bautista-capetillo.jpg",
        },
        {
            name: "Dr. Octavio Robles Rovelo",
            title: "Assistant professor",
            institution: "Universidad Autónoma de Zacatecas",
            country: "Mexico",
            link: "https://lumat.uaz.edu.mx/wp-content/uploads/2022/05/Formato_Datos_LCyTA-propuesta-2.pdf",
            image: "https://sciprofiles.com/profiles/646499/Cruz_Octavio_Rovelo_Robles.jpg?1764177181",
        },
        {
            name: "Dr. Patrick Durand",
            title: "Senior Scientist",
            institution: "INRAE",
            country: "France",
            link: "https://www6.rennes.inrae.fr/umrsas/Annuaire/DURAND-Patrick",
            image: "https://umrsas.rennes.hub.inrae.fr/var/hub_internet_c30_sas/storage/images/media/images/durandp-0/35742-1-fre-FR/DurandP-0.jpg",
        },
        {
            name: "Dr. François Oehler",
            title: "Scientific landscape director",
            institution: "Scheme Modelling & Environment",
            country: "France",
            link: "http://www.scheme-rd.fr/node/39?language=en",
            image: "https://www.scheme-rd.fr/sites/default/files/styles/large/public/field/image/Fanch.jpg?itok=bmGtj9YC",
        },
        {
            name: "Dr. Farida Dechmi",
            title: "Researcher",
            institution: "CITA",
            country: "Spain",
            link: "https://www.cita-aragon.es/investigador/dechmi-farida/",
            image: "https://cita-aragon.es/wp-content/uploads/fotos_investigadores/X2164789Y.jpg",
        },
        {
            name: "Dr. Ramon Isla Climente",
            title: "Researcher",
            institution: "CITA",
            country: "Spain",
            link: "https://www.cita-aragon.es/personal/ramon-isla-climente/",
            image: "assets/collaborators/ramon-isla-climente.jpg",
        },
        {
            name: "Dr. Jose Cavero Campo",
            title: "Researcher",
            institution: "CSIC",
            country: "Spain",
            link: "https://www.csic.es/es/investigaci%C3%B3n/investigadoresjose-cavero-campo",
            image: "assets/collaborators/jose-cavero-campo.jpg",
        },
        {
            name: "Dr. Hanna Poffenbarger",
            title: "Assistant Professor",
            institution: "University of Kentucky",
            country: "USA",
            link: "https://pss.ca.uky.edu/person/hanna-poffenbarger",
            image: "https://pss.mgcafe.uky.edu/sites/pss.ca.uky.edu/files/poffenbarger_hanna_portrait.jpg",
        },
        {
            name: "Dr. Montse Salmeron",
            title: "Assistant Professor",
            institution: "University of Kentucky",
            country: "USA",
            link: "https://pss.ca.uky.edu/person/montse-salmeron",
            image: "https://pss.mgcafe.uky.edu/sites/pss.ca.uky.edu/files/salmeron_montse.jpg",
        },
        {
            name: "Prof. Ole Wendroth",
            title: "Professor",
            institution: "University of Kentucky",
            country: "USA",
            link: "https://pss.ca.uky.edu/person/ole-wendroth-ole-wendroth",
            image: "assets/collaborators/ole-wendroth.jpg",
        },
        {
            name: "Prof. Hoogenboom Gerrit",
            title: "Professor",
            institution: "University of Florida",
            country: "USA",
            link: "https://abe.ufl.edu/people/faculty/gerrit-hoogenboom/",
            image: "https://abe.ufl.edu/media/abeufledu/images/faculty/500x500/Hoogenboom_G-500x500.JPG",
        },
        {
            name: "Prof. Kenneth Boote",
            title: "Professor emeritus",
            institution: "University of Florida",
            country: "USA",
            link: "https://africa.ufl.edu/people/faculty/emeritus-faculty/boote-2/",
            image: "assets/collaborators/kenneth-boote.jpg",
        },
        {
            name: "Prof. Mohamed Hachicha",
            title: "Professor",
            institution: "National Institute for Research in Rural Engineering, Water and Forests",
            country: "Tunisia",
            link: "https://www.linkedin.com/in/mohamed-hachicha-a3677624/?originalSubdomain=tn",
        },
        {
            name: "Dr. Maite Jimenez",
            title: "-",
            institution: "TRASGA",
            country: "Spain",
        },
        {
            name: "Prof. Lamia Gheza",
            title: "Professor",
            institution: "Higher School of Agriculture of Mogran",
            country: "Tunisia",
            link: "https://www.linkedin.com/in/lamia-ghezal-38245257/?originalSubdomain=tn",
        },
        {
            name: "Prof. Grabi Ahmed",
            title: "Professor",
            institution: "Water Research and Technology Center",
            country: "Tunisia",
        },
        {
            name: "Lea Sgro",
            title: "Conseillère agronomie",
            institution: "Chambre d'agriculture de d'Eure-et-Loir",
            country: "France",
        },
    ],
    teaching: [
        {
            title: "As a student at IAMZ",
            description: "International Master in Integrated Planning for Rural Development and Environmental Management.",
            institution: "IAMZ (CIHEAM Zaragoza)",
            location: "Zaragoza, Spain",
            image: "assets/teaching/iamz-student.webp",
        },
        {
            title: "As a guest lecturer at IAMZ",
            description: "International Master in Sustainable Water Management and Governance in Natural and Agricultural Environments.",
            institution: "IAMZ (CIHEAM Zaragoza)",
            location: "Zaragoza, Spain",
            link: "http://www.masterwatermanagement.com/",
            image: "assets/teaching/iamz-guest-lecturer.webp",
        },
        {
            title: "Catchment transfers and water quality",
            description: "Lecture « Transferts dans les bassins versants et qualité de l'eau » (in French).",
            institution: "University of Rennes",
            location: "Rennes, France",
        },
        {
            title: "Stratification and mixing of water masses (fresh and marine waters)",
            description: "Tutorial « TD stratification et mélange des masses d'eau », co-taught with Alexandrine Pannard (in French).",
            institution: "University of Rennes",
            location: "Rennes, France",
            image: "assets/teaching/rennes-stratification.webp",
        },
        {
            title: "Assessment of best irrigation management practices using the DSSAT model",
            institution: "Universidad Autónoma de Zacatecas",
            location: "Zacatecas, Mexico",
            image: "assets/teaching/zacatecas-dssat.webp",
        },
        {
            title: "How can crop models be used in nutrient management and environmental quality?",
            institution: "University of Kentucky",
            location: "Kentucky, USA",
        },
        {
            title: "Climate change workshop facilitator: from knowledge to action",
            institution: "UMR SAS & Institut Agro Rennes-Angers",
            location: "Rennes, France",
        },
    ],
    outreach: [
        {
            title: "Podcast: Nitrogen mitigation to reduce coastal eutrophication with Drs. Wafa Malik and Patrick Durand | Field, Lab, Earth",
            description: "Eutrophication is a state of overgrowth of aquatic plants, such as algae and seaweeds, in water bodies due to the excessive pouring of nutrients from different sources like agriculture, industry, and human settlements, causing disturbances to the ecosystems. Coastal eutrophication is a major issue worldwide due to the increasing discharge of nutrient emissions from agricultural activities into coastal ecosystems. Several efforts have been made to reduce eutrophication, achieving up to 35–40% reduction, but these measures are not sufficient to eliminate the problem. For more sustainable and effective solutions, the root causes of the nutrient emissions, especially nitrogen, need to be addressed in current agricultural practices. In this episode, Drs. Wafa Malik and Patrick Durand share their research on the reduction of coastal eutrophication in Brittany, France, focusing on changing cropping systems and reducing the sources through modeling the effectiveness of different approaches and taking into consideration the interests of farmers and the local community.\n\nTune in to learn more about\n· How eutrophication happens?\n· What are the causes and consequences of coastal eutrophication?\n· What are the agricultural impacts of eutrophication?\n· How we can change cropping systems to reduce eutrophication?\n· What mitigation challenges exist in reducing coastal eutrophication?",
            video: "https://youtu.be/1X2FdPoNct8",
            link: "https://fieldlabearth.libsyn.com/mitigating-coastal-eutrophication-with-drs-wafa-malik-and-patrick-durand",
        },
    ],
};
