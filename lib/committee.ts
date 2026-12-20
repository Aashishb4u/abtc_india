export type Member = {
  name: string;
  role: string;
  note: string;
  icon: string;
  /** Omit to show the themed placeholder. */
  src?: string;
  /** Short bio shown on the card and at the top of the popup. Omit with no details: no "Show more". */
  intro?: string;
  facts?: readonly (readonly [label: string, value: string])[];
  lists?: readonly { title: string; items: readonly string[] }[];
};

const IMG = "/commitee_members/";

export const BOARD: readonly Member[] = [
  {
    name: "Anjali Joshi",
    role: "Chairperson",
    note: "Governing Chair",
    icon: "gavel",
    src: `${IMG}anjali_joshi.jpeg`,
    intro:
      "Anjali Joshi is a distinguished beauty industry leader and educator with over 25 years of pioneering contribution to India's professional beauty and wellness sector. As Founder and Director of Midas Touch International Hair & Beauty Institute, Pune, she has built one of India's most respected beauty education institutions, shaping generations of skilled professionals across skincare, haircare, spa therapy, and media makeup. A globally certified beauty educator and examiner, she serves as Chairperson of ABTC (India), holds prestigious international credentials from CIDESCO and CIBTAC, and represents Indian beauty education in ambassadorial and advisory capacities to universities and industry bodies across the USA and Europe. Her career is distinguished by state and national honours, sustained advocacy for women's empowerment, and an unwavering commitment to elevating beauty education standards across urban and rural India.",
    facts: [
      ["Designation", "Chairperson, ABTC India"],
      ["Institute", "Founder & Director, Midas Touch International Hair & Beauty Institute, Pune"],
      ["Experience", "25+ years"],
    ],
  },
  {
    name: "Smita Deo",
    role: "President",
    note: "ABTC Executive Council",
    icon: "badge",
    src: `${IMG}smita_deo.jpeg`,
    intro:
      "Founder of Blaze Beauty International Beauty Academy, Spa & Salon, Pune, a CIDESCO internationally affiliated academy. Started as a beautician in a small home salon in Mumbai in 1983 and moved to Pune in 1986. Internal examiner for the CIDESCO International post-graduation exam, she has assisted internationally recognised examiners for the last 10 years.",
    facts: [
      ["Designation", "President, ABTC India"],
      ["Academy", "Blaze Beauty Salon, Spa & Academy, Pune"],
      ["Main branch", "Kshitij Apartment, Bharatkunj Society, Erandwane, Pune 411004"],
      ["Other branch", "26, Chintamani Society, Prashant Apartment, Ground Floor, Karvenagar, Pune 411052"],
    ],
    lists: [
      {
        title: "Qualifications & training",
        items: [
          "BSc, Mumbai",
          "Basic and advanced beauty courses – ABTC, BUTIC",
          "ABTC examination passed, 1988",
          "CIBTAC (British Association of Beauty Therapy and Cosmetology), 1989 – International",
          "CIDESCO Beauty, graduate, 1992",
          "CIDESCO Spa, post-graduation, 2009",
          "CIDESCO Aroma, specialised diploma, 2011",
          "CIDESCO Media Make-up, 2019",
          "CIDESCO Examiner – on probation",
          "Electrolysis (BABTAC), 1994 – passed with credit, A grade – International",
          "Master Class, Morris – hair cutting specialisation, 1995, Singapore",
          "Hair cutting specialisation – Jasbir and Nishita's Institute",
          "Trained at L'Oréal, Habib's, Wella and Matrix institutes for hair and colour",
          "Make-up specialisation, Film Institute of Pune – media, bridal, stage, screen; hair styling",
          "Aroma therapy – practising for the last 10 years",
        ],
      },
      {
        title: "CIDESCO examiners assisted",
        items: [
          "Madam Reiberth Elders (two times)",
          "Madam Baljeet Suri (two times)",
          "Madam Collene Brown",
          "Madam Pamella Adkins and M. Vaslo",
          "Madam Joe Wacket",
          "Norleesa Lee & Cornilia Groth",
        ],
      },
      {
        title: "CIDESCO International Congresses attended",
        items: [
          "Hong Kong, 2001",
          "Baden-Baden, Germany, 2007",
          "Japan, 2009",
          "Stockholm, Sweden, 2010 and 2018",
          "Wuhan, China, 2013",
          "Athens, Greece, 2014",
          "Johannesburg, South Africa, 2015",
          "Ireland, 2016",
          "Mumbai, 2017",
          "Chicago, USA, 2019",
        ],
      },
    ],
  },
  {
    name: "Vandana Jagtap",
    role: "Secretary",
    note: "National Secretariat",
    icon: "assignment",
    src: `${IMG}Vandana_Jagtap.jpeg`,
    intro:
      "An accomplished Beauty and Aesthetic Education professional with over 28 years of industry experience in beauty therapy, cosmetology, skin and hair care, professional make-up, training, salon management, and client consultation. A CIDESCO internationally qualified professional, holding diplomas in Beauty Therapy and Media Make-up from Zurich, Switzerland. Currently serving as Secretary of ABTC, having previously held the position of Education In-Charge, contributing to professional education, training, and skill development within the beauty industry. Also serving as Owner and Director of Saundarya Sparsh Beauty Clinic, with extensive experience in staff supervision, student training, professional seminars, and beauty education. Brings together international qualifications, technical expertise, leadership, and a strong commitment to advancing professional standards in beauty and aesthetic education.",
    facts: [
      ["Current designation", "Secretary, ABTC | Owner and Director, Saundarya Sparsh Beauty Clinic"],
      ["Association with ABTC", "Since 2005"],
      ["Industry experience", "28+ years (since February 1998)"],
    ],
  },
  {
    name: "Namrata Goud",
    role: "Treasurer",
    note: "Financial Administration",
    icon: "account_balance_wallet",
    src: `${IMG}namrata_gaud.jpeg`,
    intro:
      "Director of Viva Beauty Clinic and Training Institute, Camp, Pune, with 40 years of work experience in beauty and wellness. Member of the Association of Beauty Therapy and Cosmetology and presently serving as Treasurer of ABTC (India).",
    facts: [
      ["Current designation", "Treasurer, ABTC India"],
      ["Director", "Viva Beauty Clinic and Training Institute, Camp, Pune"],
      ["Experience", "40 years in beauty and wellness"],
    ],
    lists: [
      {
        title: "Roles held at ABTC (India)",
        items: ["Public Relations Officer", "Programme In-charge", "Education In-charge", "Treasurer (present)"],
      },
      {
        title: "International diplomas",
        items: ["CIDESCO Body Therapy", "CIDESCO Beauty", "CIDESCO Spa Therapy", "CIDESCO Media Makeup"],
      },
    ],
  },
  {
    name: "Deepaa Bhagwat",
    role: "Education In-charge",
    note: "Education incharge & school co-ordinator",
    icon: "menu_book",
    src: `${IMG}deepaa_bhagwat.jpeg`,
    intro:
      "Founder & Director of Sandhyadeep Beauty Parlour & Institute, Ahmednagar, Maharashtra, established in May 1993. Associated with ABTC since 1990, with over 22 years of experience as an Examiner. Beauty Therapy & Aesthetics Examiner, ABTC India, and former Education In-charge.",
    facts: [
      ["Current designation", "Education In-charge, ABTC India"],
      ["Institute", "Sandhyadeep Beauty Parlour & Institute, Ahmednagar (est. May 1993)"],
      ["Association with ABTC", "Since 1990"],
      ["Examiner experience", "22+ years"],
    ],
    lists: [
      {
        title: "Professional education & qualifications",
        items: [
          "ABTAC – Beauty Therapy Diploma, India (1991)",
          "CIBTAC – International Diploma, London (1997)",
          "CIDESCO – International Diploma, Zurich (1999)",
          "Maharashtra Board of Vocational Examination – Beauty Therapy (1999)",
          "COSMOPROF – Diploma in Makeup Artistry, Singapore (2016)",
          "CIDESCO – International Diploma in Media Makeup, Zurich (2017)",
          "ADCT – Advanced Diploma in Aesthetics, IICAN Institute, Pune",
          "National Trade Certificate (ITI) – Hair & Skin Care",
          "Aesthetic Skin Technician – NSQF Level 4, CEDP Skill Institute (2024)",
        ],
      },
      {
        title: "Professional certifications & advanced training",
        items: [
          "Certified Assessor, Grade B – Beauty & Wellness Sector Skill Council (BWSSC), India. Qualification Pack: Aesthetic Skin Technician (BWS/Q0504), NSQF Level 4 (2026–2028)",
          "Advanced PRO Semi-Permanent Makeup (SPMU) Training, Naturopathy Touch DMCC, Dubai, UAE – 48 hours (January 2026), KHDA QR attestation",
        ],
      },
    ],
  },
  {
    name: "Beena Chetty",
    role: "Education In-charge",
    note: "Education incharge & school co-ordinator",
    icon: "school",
    src: `${IMG}beena_chetty_new.jpeg`,
    intro:
      "Beauty and Aesthetic Education professional with extensive experience across cosmetology, beauty therapy, aesthetic training, salon operations, client consultation, assessment, recruitment, and business development. Currently working as Education In-Charge with ABTC, responsible for designing and strengthening aesthetic education programmes and training both current and upcoming aestheticians. Combines technical beauty knowledge with training coordination, curriculum development, staff development, examination support, and operational management.",
    facts: [
      ["Current designation", "Education In-charge, ABTC India | Group Project Coordinator, Sharma Group of Industries"],
      ["Association with ABTC", "Since 2016"],
      ["Industry experience", "20 years"],
    ],
  },
  {
    name: "Rashmi Naik-Tapkir",
    role: "Programme In-charge",
    note: "Program in charge",
    icon: "event_seat",
    src: `${IMG}rashmi_naik_tapkir.jpeg`,
    intro:
      "Founder of Silk Beauty Parlour & Institute, Nigdi, Pune. ABTC committee member serving as Programme In-charge, with 15 years of experience in the beauty field and over 1000 students trained in hair, beauty and make-up.",
    facts: [
      ["Designation", "Programme In-charge, ABTC committee member"],
      ["Institute", "Silk Beauty Parlour & Institute, Nigdi, Pune"],
      ["Beauty field experience", "15 years"],
      ["Students trained", "1000+ in 15 years (hair, beauty, make-up)"],
      ["ABTC examinations", "Approx. 170+ students appeared"],
      ["Instagram", "92K genuine followers"],
    ],
    lists: [
      {
        title: "Qualifications & training",
        items: [
          "ABTC",
          "CIDESCO Beauty",
          "ADCT – I2Can",
          "Hair cutting & chemical course – Jawed Habib",
          "Make-up – Viva Academy, Kothrud",
        ],
      },
    ],
  },
  {
    name: "Geeta Pardeshi",
    role: "Programme In-charge",
    note: "Program in charge",
    icon: "campaign",
    src: `${IMG}geeta_pardeshi.jpeg`,
    intro:
      "Makeup artist, skin aesthetic technician and hair chemical specialist. Programme In-charge, ABTC India, and an ABTC Aesthetic and Skin & Beauty Examiner.",
    lists: [
      {
        title: "Records & awards",
        items: ["London Book of Records award", "Guinness Book of World Records – makeup", "National award – all sections"],
      },
      {
        title: "Qualifications & certifications",
        items: [
          "Skin diploma",
          "Aesthetic technician",
          "ABTC Aesthetic Examiner",
          "ABTC Skin & Beauty Examiner",
          "ABTC Skin – completed",
          "CIDESCO – Sanitization & Sterilization completed",
          "Skill India – NSDC certified",
        ],
      },
      {
        title: "Training",
        items: [
          "Makeup by Anastasia Samrudhina, Russia",
          "International makeup artist – Kennedy Hoffman Makeup",
          "PMU – Jagruti Parmar, Ahmedabad",
          "Hair chemical – trained in Delhi",
        ],
      },
      {
        title: "Practice",
        items: ["Aroma therapist", "Spa therapist", "PMU artist", "ISO certified salon"],
      },
    ],
  },
];

export const SUB: readonly Member[] = [
  {
    name: "Nisha Bhandari",
    role: "Subcommittee member",
    note: "Subcommittee member, ABTC India",
    icon: "groups",
    src: `${IMG}nisha_bhandari.jpeg`,
  },
  {
    name: "Rakhi Rathod",
    role: "Sub committee member",
    note: "Sub committee member, ABTC India",
    icon: "groups",
    src: `${IMG}rakhee_rathod.jpeg`,
  },
];

export const hasDetails = (m: Member) => !!(m.intro || m.facts || m.lists);
