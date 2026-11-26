import { guideTitles, mergedSections } from "./guide-pages";

export const relatedPages = {
  "international-marriage": "International Marriage",
  "cross-border-marriage": "Cross-Border Marriage",
  "foreign-national-marriage": "Foreign National Marriage",
  "marriage-recognition": "Marriage Recognition Abroad",
  "online-marriage": "Online Marriage",
  "remote-marriage": "Remote Marriage",
  "proxy-marriage": "Proxy Marriage",
  "online-nikah": "Online Nikah",
  "marriage-by-video-conference": "Marriage by Video Conference",
  "court-marriage": "Court Marriage",
  "court-marriage-in-pakistan": "Court Marriage in Pakistan",
  "court-marriage-in-karachi": "Court Marriage in Karachi",
  "court-marriage-in-lahore": "Court Marriage in Lahore",
  "court-marriage-in-islamabad": "Court Marriage in Islamabad",
  "court-marriage-in-rawalpindi": "Court Marriage in Rawalpindi",
  "court-marriage-in-faisalabad": "Court Marriage in Faisalabad",
  "court-marriage-for-overseas-pakistanis":
    "Court Marriage for Overseas Pakistanis",
  "marriage-documentation": "International Marriage Documentation",
  "marriage-certificate": "Marriage Certificate Services",
  "apostille-attestation": "Apostille and Attestation",
  "marriage-registration": "Marriage Registration",
  "certified-translation": "Certified Marriage Document Translation",
  "interfaith-marriage-in-pakistan": "Interfaith Marriage in Pakistan",
  ...guideTitles,
};

const commonSteps = [
  [
    "Review the countries involved",
    "Identify where each party lives, their nationality and the jurisdiction connected with the proposed marriage.",
  ],
  [
    "Assess the intended route",
    "Consider attendance, consent, witnesses, identity checks, ceremony format and the available registration route.",
  ],
  [
    "Prepare the evidence",
    "Create a case-specific document checklist rather than relying on a generic list found online.",
  ],
  [
    "Plan registration and later use",
    "Consider the certificate, translation, attestation and recognition questions before the documents are needed abroad.",
  ],
];

const commonDocuments = [
  "Valid identity and nationality evidence for both parties",
  "Proof of current address or residence where relevant",
  "Evidence of present marital status and any prior divorce or death",
  "Photographs, declarations, authority documents or witness details where required",
  "Marriage record or certificate issued through the relevant procedure",
  "Certified translation, apostille, legalisation or consular attestation where applicable",
];

function createPage({
  slug,
  shortTitle,
  eyebrow,
  heading,
  intro,
  overviewTitle,
  overview,
  considerations,
  faqFocus,
  related,
  areaServed = "Worldwide",
}) {
  const title = `${shortTitle} Services | E-Marriages`;
  const description = `${intro} Learn the procedure, documents, registration and international recognition questions that may apply.`;
  return {
    slug,
    shortTitle,
    eyebrow,
    heading,
    intro,
    title,
    description,
    overviewTitle,
    overview,
    considerations,
    startWith: [
      "Both parties’ present countries and nationalities",
      "Current marital status and ability to attend in person",
      "The country where the marriage documents will be used",
    ],
    steps: commonSteps,
    documents: commonDocuments,
    related,
    relatedPages,
    areaServed,
    faqs: [
      [
        `Is ${faqFocus} legally valid?`,
        `There is no universal answer. Validity depends on the law connected with the ceremony or registration, the legal capacity and consent of both parties, compliance with required formalities and the jurisdiction where recognition is later requested.`,
      ],
      [
        `Can ${faqFocus} be used for immigration?`,
        `Immigration acceptance is a separate assessment. The relevant authority may examine the validity of the marriage, the way it was completed, registration, supporting evidence and whether the relationship satisfies its immigration rules.`,
      ],
      [
        "Do both parties have to be physically present?",
        "Physical presence rules vary. Some procedures require both parties, some may permit a representative or remote participation, and others may not recognise those methods. The proposed jurisdiction must be checked before proceeding.",
      ],
      [
        "Which documents are normally required?",
        "Identity, nationality, address and marital-status evidence are commonly requested, but the exact list depends on the parties, the chosen procedure, previous marriages and the intended use of the final documents.",
      ],
      [
        "Will the marriage be recognised in every country?",
        "No responsible service should promise universal recognition. A marriage may be valid where completed yet still require registration, evidence, translation, legalisation or a separate recognition analysis elsewhere.",
      ],
      [
        "How long does the process take?",
        "Timing depends on document readiness, local appointments, identity verification, witnesses, registration and any later attestation or translation. A case-specific review is needed before giving a realistic estimate.",
      ],
    ],
  };
}

function createCourtMarriageCityPage(city, relatedCitySlugs) {
  const citySlug = city.toLowerCase();
  return createPage({
    slug: `court-marriage-in-${citySlug}`,
    shortTitle: `Court Marriage in ${city}`,
    eyebrow: `Court Marriage services in ${city}`,
    heading: `Court Marriage In ${city} With Lawyer-Assisted Documentation And Registration.`,
    intro: `Arrange your Court Marriage in ${city} through a confidential Pakistan-based service covering free consent, Nikah, witnesses, Nikahnama preparation and official registration.`,
    overviewTitle: `A Complete Court Marriage Service For Couples In ${city}.`,
    overview: `E-Marriages assists adult couples in ${city}, Pakistan, who wish to marry through free consent and complete the required documents correctly. For Muslim couples, the marriage is solemnised through Nikah by an authorised Nikah Khawan; a judge does not ordinarily perform the marriage. Our service focuses on identity checks, lawful consent, witnesses, accurate Nikahnama particulars, supporting declarations where appropriate, and the route to registration with the competent Pakistani authority and issuance of the official marriage record.`,
    considerations: [
      [
        "Free Consent And Legal Capacity",
        "Both parties must marry voluntarily and provide reliable identity, age and marital-status information before the Nikah is arranged.",
      ],
      [
        "Nikah, Witnesses And Dower",
        "The Nikah is completed with offer and acceptance, eligible witnesses, agreed dower and an authorised Nikah Khawan.",
      ],
      [
        "Nikahnama And Supporting Documents",
        "Names, CNIC or passport details, addresses, marital status and agreed terms should be recorded accurately to prevent registration problems.",
      ],
      [
        `${city} Registration Process`,
        `The completed marriage record is prepared for registration with the competent authority serving ${city} so the couple can obtain official documentary proof.`,
      ],
    ],
    faqFocus: `court marriage in ${city}`,
    related: [
      "court-marriage-in-pakistan",
      ...relatedCitySlugs,
      "marriage-registration",
    ],
    areaServed: `${city}, Pakistan`,
  });
}

export const pages = {
  "international-marriage": createPage({
    slug: "international-marriage",
    shortTitle: "International Marriage",
    eyebrow: "International marriage services",
    heading:
      "International marriage services for couples whose lives cross borders.",
    intro:
      "Understand the ceremony, documentation and recognition questions that arise when nationality, residence and future plans connect more than one country.",
    overviewTitle:
      "International marriage begins with jurisdiction—not distance alone.",
    overview:
      "The place of celebration, each party’s legal capacity, local registration and the country where the certificate will be used can all matter. A sound plan considers the complete journey before a ceremony is arranged.",
    considerations: [
      [
        "Legal capacity",
        "Age, consent, marital status and any restrictions must be reviewed for both parties.",
      ],
      [
        "Place and form",
        "The law connected with the ceremony may determine which formalities create a valid marriage.",
      ],
      [
        "Registration",
        "A ceremony and an official civil record are not always the same thing.",
      ],
      [
        "Recognition abroad",
        "Later use may require proof, translation, attestation or further legal analysis.",
      ],
    ],
    faqFocus: "an international marriage",
    related: [
      "cross-border-marriage",
      "online-marriage",
      "marriage-documentation",
    ],
  }),
  "cross-border-marriage": createPage({
    slug: "cross-border-marriage",
    shortTitle: "Cross-Border Marriage",
    eyebrow: "Cross-border marriage services",
    heading: "Cross-border marriage services built around both jurisdictions.",
    intro:
      "Plan a marriage involving different countries with careful attention to legal capacity, ceremony requirements, registration and later use of the marriage record.",
    overviewTitle: "A cross-border case has more than one legal touchpoint.",
    overview:
      "Nationality, residence, the place of marriage and the destination of the final documents can create different questions. The aim is to identify conflicts early and build a coherent documentary route.",
    considerations: [
      [
        "Nationality rules",
        "A party’s national law may affect documents or capacity evidence.",
      ],
      [
        "Residence rules",
        "Current residence can affect notices, appointments or documentary requirements.",
      ],
      [
        "Ceremony jurisdiction",
        "The place and method of celebration may determine formal validity.",
      ],
      [
        "Destination use",
        "Immigration, civil registration or family records may apply different standards.",
      ],
    ],
    faqFocus: "a cross-border marriage",
    related: [
      "international-marriage",
      "foreign-national-marriage",
      "marriage-recognition",
    ],
  }),
  "foreign-national-marriage": createPage({
    slug: "foreign-national-marriage",
    shortTitle: "Foreign National Marriage",
    eyebrow: "Marriage involving a foreign national",
    heading:
      "Professional marriage assistance when one or both partners are foreign nationals.",
    intro:
      "Identify the additional identity, status, translation and consular-document questions that may apply to a marriage involving a foreign citizen.",
    overviewTitle:
      "Foreign nationality can change the evidence—not the need for careful consent.",
    overview:
      "Passports, visa or residence records, single-status evidence, translated civil documents and consular requirements may become relevant. Requirements should be confirmed before travel or ceremony arrangements are fixed.",
    considerations: [
      [
        "Identity evidence",
        "Names, dates and spellings should remain consistent across passports and civil records.",
      ],
      [
        "Status certificates",
        "Some cases require evidence of single, divorced or widowed status.",
      ],
      [
        "Translations",
        "Foreign-language records may need an accepted certified translation.",
      ],
      [
        "Consular steps",
        "Embassy or consular documents depend on nationality and intended use; they are not universal.",
      ],
    ],
    faqFocus: "a foreign national marriage",
    related: [
      "international-marriage",
      "cross-border-marriage",
      "marriage-documentation",
    ],
  }),
  "marriage-recognition": createPage({
    slug: "marriage-recognition",
    shortTitle: "Marriage Recognition Abroad",
    eyebrow: "Using a marriage in another country",
    heading:
      "Marriage recognition abroad requires more than a certificate alone.",
    intro:
      "Understand how validity, registration, evidence, translation and public-policy rules may affect the use of a marriage in another jurisdiction.",
    overviewTitle: "Validity and recognition are connected—but not identical.",
    overview:
      "A marriage valid where celebrated may still face evidential or registration requirements elsewhere. Remote and proxy arrangements can receive additional scrutiny, particularly in immigration or civil-status matters.",
    considerations: [
      [
        "Underlying validity",
        "The marriage should comply with the law governing its celebration.",
      ],
      [
        "Official evidence",
        "Authorities may require an original record, certified copy or verification.",
      ],
      [
        "Document authentication",
        "Apostille or legalisation confirms origin; it does not itself decide validity.",
      ],
      [
        "Purpose-specific review",
        "Immigration, inheritance and civil registration may ask different questions.",
      ],
    ],
    faqFocus: "recognition of a foreign marriage",
    related: [
      "international-marriage",
      "marriage-certificate",
      "apostille-attestation",
    ],
  }),
  "online-marriage": createPage({
    slug: "online-marriage",
    shortTitle: "Online Marriage",
    eyebrow: "Online marriage services",
    heading:
      "Online marriage services for couples living in different countries.",
    intro:
      "Explore whether a remotely arranged marriage route may suit your circumstances and how ceremony, registration and international use should be planned.",
    overviewTitle:
      "Online communication does not create one universal marriage procedure.",
    overview:
      "The legal effect depends on the authorised process behind the video call or remote coordination. Identity, consent, witnesses, representation and registration must be tied to a recognised legal route.",
    considerations: [
      [
        "Authorised procedure",
        "The process must have a legal or recognised registration basis.",
      ],
      [
        "Identity and consent",
        "Both parties should be properly identified and freely consenting.",
      ],
      [
        "Witnesses and authority",
        "Witness, officiant or representative requirements depend on the chosen route.",
      ],
      [
        "Certificate and use",
        "Plan how the official marriage record will be obtained and used abroad.",
      ],
    ],
    faqFocus: "an online marriage",
    related: [
      "remote-marriage",
      "marriage-by-video-conference",
      "online-nikah",
    ],
  }),
  "remote-marriage": createPage({
    slug: "remote-marriage",
    shortTitle: "Remote Marriage",
    eyebrow: "Remote marriage services",
    heading: "Arrange a remote marriage when travel is not practical.",
    intro:
      "Review the options available when one or both partners cannot attend the same location, without assuming that every remote method carries the same legal effect.",
    overviewTitle:
      "Remote marriage describes a situation—not a single legal category.",
    overview:
      "Depending on the jurisdiction, the route may involve video participation, a proxy, an authorised representative or another procedure. Each option needs its own validity and recognition review.",
    considerations: [
      [
        "Reason for remote participation",
        "Location, travel limits and time constraints help identify suitable options.",
      ],
      [
        "Permitted method",
        "The relevant jurisdiction must allow the proposed form of participation.",
      ],
      [
        "Consent record",
        "Clear proof of identity and free consent is especially important remotely.",
      ],
      [
        "Recognition planning",
        "The destination authority may examine physical presence and consummation separately.",
      ],
    ],
    faqFocus: "a remote marriage",
    related: ["online-marriage", "proxy-marriage", "marriage-recognition"],
  }),
  "proxy-marriage": createPage({
    slug: "proxy-marriage",
    shortTitle: "Proxy Marriage",
    eyebrow: "Marriage through an authorised representative",
    heading:
      "Proxy marriage services with properly prepared authority and documentation.",
    intro:
      "Understand when a representative may act for an absent party, what the authority document should address and how the marriage may be treated elsewhere.",
    overviewTitle:
      "The authority of the proxy must be precise and legally effective.",
    overview:
      "A proxy arrangement is not simply an informal permission. The form of authority, identity of the representative, consent to the particular marriage and the law of the place of celebration can all be decisive.",
    considerations: [
      [
        "Permitted jurisdiction",
        "Not every country or procedure allows marriage through a proxy.",
      ],
      [
        "Special authority",
        "The power or authorisation should identify the parties and permitted act clearly.",
      ],
      [
        "Ceremony compliance",
        "Witnesses, officiation and registration must follow the relevant local process.",
      ],
      [
        "Later scrutiny",
        "Immigration and civil authorities may ask about absence, consent and relationship evidence.",
      ],
    ],
    faqFocus: "a proxy marriage",
    related: [
      "remote-marriage",
      "online-marriage",
      "court-marriage-for-overseas-pakistanis",
    ],
  }),
  "online-nikah": createPage({
    slug: "online-nikah",
    shortTitle: "Online Nikah",
    eyebrow: "Online Nikah services worldwide",
    heading:
      "Arrange your Online Nikah with proper consent, witnesses and documentation.",
    intro:
      "Plan an online Nikah with attention to identity, consent, witnesses, representation, Nikahnama registration and the country where the record will be used.",
    overviewTitle:
      "Religious validity and civil recognition should both be considered.",
    overview:
      "An Online Nikah may address religious requirements, but couples should also plan the official documentary and civil-registration route relevant to their circumstances. One should not be assumed from the other.",
    considerations: [
      [
        "Free consent",
        "The identity and voluntary agreement of both parties should be clear.",
      ],
      [
        "Witness and representative roles",
        "Their requirements should be confirmed for the chosen Nikah route.",
      ],
      [
        "Nikahnama details",
        "Names, status, dower and agreed terms should be recorded accurately.",
      ],
      [
        "Civil documentation",
        "Registration and international use require a separate practical plan.",
      ],
    ],
    faqFocus: "an Online Nikah",
    related: [
      "online-marriage",
      "marriage-by-video-conference",
      "marriage-documentation",
    ],
  }),
  "marriage-by-video-conference": createPage({
    slug: "marriage-by-video-conference",
    shortTitle: "Marriage by Video Conference",
    eyebrow: "Video-conference marriage services",
    heading:
      "Arrange a marriage by video conference with the correct procedure and documents.",
    intro:
      "A video connection can facilitate communication and participation, but validity depends on the authorised ceremony, representation and registration process.",
    overviewTitle: "The technology is only one part of the legal arrangement.",
    overview:
      "A video call can help verify communication and consent, yet it does not automatically turn a ceremony into a legally registered marriage. The governing procedure remains central.",
    considerations: [
      [
        "Live participation",
        "Confirm who must attend, where and in what capacity.",
      ],
      [
        "Identity verification",
        "Reliable identity checks and consistent records reduce later difficulties.",
      ],
      [
        "Recording and privacy",
        "Any recording should follow consent, privacy and evidential requirements.",
      ],
      [
        "Official record",
        "The route to an accepted marriage certificate should be established in advance.",
      ],
    ],
    faqFocus: "marriage by video conference",
    related: ["online-marriage", "remote-marriage", "online-nikah"],
  }),
  "court-marriage": createPage({
    slug: "court-marriage",
    shortTitle: "Court Marriage in Pakistan",
    eyebrow: "Court Marriage services in Pakistan",
    heading:
      "Court Marriage Services In Pakistan For A Lawful, Documented Marriage.",
    intro:
      "Arrange a lawyer-assisted Court Marriage in Pakistan with proper consent, Nikah, witnesses, documentation and official registration.",
    overviewTitle: "What Court Marriage means in Pakistan",
    overview:
      "In Pakistan, \"court marriage\" is the common name for a marriage that a couple arranges with a lawyer's help, by their own free consent. For Muslim couples it is a Nikah: a Nikah Khawan solemnises it before the required witnesses, a licensed Nikah Registrar records it in the Nikah Nama, and the couple usually also signs a free-will affidavit. A judge does not perform the Nikah. The Nikah is then registered with the Union Council, after which the NADRA Marriage Registration Certificate (MRC) can be obtained. Both parties must be adults; the minimum age is 18 in Sindh, Punjab and Islamabad.",
    considerations: [
      [
        "Legal capacity",
        "Both parties must satisfy age, marital-status and consent requirements.",
      ],
      [
        "Applicable marriage law",
        "Religion, nationality and location may affect the procedure.",
      ],
      [
        "Safety and free will",
        "Independent consent and protection from coercion are fundamental.",
      ],
      [
        "Registration and certificate",
        "The marriage record should be completed through the competent authority.",
      ],
    ],
    faqFocus: "a court marriage",
    related: [
      "court-marriage-in-pakistan",
      "court-marriage-for-overseas-pakistanis",
      "marriage-documentation",
    ],
    areaServed: "Pakistan",
  }),
  "court-marriage-in-pakistan": createPage({
    slug: "court-marriage-in-pakistan",
    shortTitle: "Court Marriage in Pakistan",
    eyebrow: "Court Marriage services in Pakistan",
    heading:
      "Arrange A Court Marriage In Pakistan With Complete Legal Documentation And Registration.",
    intro:
      "Learn the practical legal route commonly described as court marriage in Pakistan and the roles of Nikah, declarations, witnesses and official registration.",
    overviewTitle:
      "In Pakistan, “court marriage” is commonly a lawyer-assisted consensual marriage process.",
    overview:
      "For Muslim couples, the marriage is ordinarily solemnised through Nikah rather than by a judge. Legal declarations or protective proceedings may be relevant depending on the circumstances, while Union Council registration and NADRA documentation are separate stages.",
    considerations: [
      [
        "Adult free consent",
        "The parties’ identity, legal capacity and voluntary decision are central.",
      ],
      [
        "Nikah requirements",
        "Offer, acceptance, witnesses and Nikahnama particulars should be completed carefully.",
      ],
      [
        "Protective documentation",
        "Affidavits or court protection may be considered where there is a genuine safety concern.",
      ],
      [
        "Official registration",
        "The Nikahnama and computerised marriage certificate serve different documentary purposes.",
      ],
    ],
    faqFocus: "court marriage in Pakistan",
    related: [
      "court-marriage",
      "court-marriage-in-karachi",
      "court-marriage-in-lahore",
      "court-marriage-in-islamabad",
      "court-marriage-in-rawalpindi",
      "court-marriage-in-faisalabad",
      "court-marriage-for-overseas-pakistanis",
      "online-nikah",
    ],
    areaServed: "Pakistan",
  }),
  "court-marriage-in-karachi": createCourtMarriageCityPage("Karachi", [
    "court-marriage-in-lahore",
    "court-marriage-in-islamabad",
    "court-marriage-in-faisalabad",
  ]),
  "court-marriage-in-lahore": createCourtMarriageCityPage("Lahore", [
    "court-marriage-in-karachi",
    "court-marriage-in-islamabad",
    "court-marriage-in-faisalabad",
  ]),
  "court-marriage-in-islamabad": createCourtMarriageCityPage("Islamabad", [
    "court-marriage-in-rawalpindi",
    "court-marriage-in-lahore",
    "court-marriage-in-karachi",
  ]),
  "court-marriage-in-rawalpindi": createCourtMarriageCityPage("Rawalpindi", [
    "court-marriage-in-islamabad",
    "court-marriage-in-lahore",
    "court-marriage-in-faisalabad",
  ]),
  "court-marriage-in-faisalabad": createPage({
    slug: "court-marriage-in-faisalabad",
    shortTitle: "Court Marriage in Faisalabad",
    eyebrow: "Court Marriage services in Faisalabad",
    heading:
      "Court Marriage In Faisalabad With Lawyer-Assisted Documentation And Registration.",
    intro:
      "Arrange your Court Marriage in Faisalabad through a confidential, consent-based service covering Nikah, witnesses, Nikahnama preparation and the official registration process.",
    overviewTitle:
      "A Complete Court Marriage Service For Couples In Faisalabad.",
    overview:
      "E-Marriages assists adult couples in Faisalabad who wish to marry through free consent and complete the required documents correctly. For Muslim couples, the marriage is solemnised through Nikah by an authorised Nikah Khawan; a judge does not ordinarily perform the marriage. Our service focuses on identity checks, lawful consent, witnesses, accurate Nikahnama particulars, supporting declarations where appropriate and the route to Union Council registration and a computerised marriage certificate.",
    considerations: [
      [
        "Free Consent And Legal Capacity",
        "Both parties must marry voluntarily and provide reliable identity, age and marital-status information before the Nikah is arranged.",
      ],
      [
        "Nikah And Witnesses",
        "The Nikah is completed with offer and acceptance, eligible witnesses, agreed dower and an authorised Nikah Khawan.",
      ],
      [
        "Nikahnama And Supporting Documents",
        "Names, CNIC details, addresses, marital status and agreed terms should be recorded accurately to avoid later registration problems.",
      ],
      [
        "Faisalabad Registration Process",
        "The completed record is prepared for registration with the competent local authority so the couple can obtain official documentary proof of marriage.",
      ],
    ],
    faqFocus: "court marriage in Faisalabad",
    related: [
      "court-marriage-in-pakistan",
      "court-marriage",
      "online-nikah",
      "marriage-registration",
    ],
    areaServed: "Faisalabad, Pakistan",
  }),
  "interfaith-marriage-in-pakistan": createPage({
    slug: "interfaith-marriage-in-pakistan",
    shortTitle: "Interfaith Marriage in Pakistan",
    eyebrow: "Marriage by religion and interfaith marriage in Pakistan",
    heading:
      "Interfaith Marriage In Pakistan: Which Law Applies When The Couple Follow Different Religions.",
    intro:
      "Interfaith Marriage in Pakistan is governed by each party's personal law, not by a single civil marriage law. Before any ceremony, the religion of both parties, the province and any intended foreign use must be reviewed by a lawyer.",
    overviewTitle:
      "Pakistan Has No General Civil Marriage Law For Couples Of Different Faiths.",
    overview:
      "Pakistan does not have a general civil marriage statute under which any two adults of different religions can simply register a marriage. Marriage is governed by the personal law of the parties: Muslim personal law and the Muslim Family Laws Ordinance 1961 for Muslims; the Christian Marriage Act 1872 for Christians; the Sindh Hindu Marriage Act 2016 in Sindh and the Hindu Marriage Act 2017 for Hindus in Islamabad Capital Territory, Punjab, Balochistan and Khyber Pakhtunkhwa; and the Punjab Sikh Anand Karaj Marriage Act 2018 for Sikhs in Punjab. Whether an interfaith marriage is valid therefore depends on which personal law applies to each party. Under Muslim personal law as applied in Pakistan, a Muslim man may marry a Christian or Jewish woman (Kitabia), whereas the marriage of a Muslim woman to a non-Muslim man is not recognised as valid. A marriage that follows a change of religion must rest on a genuine, voluntary decision by an adult; courts examine conversion and consent closely, particularly where the bride is young.",
    considerations: [
      [
        "Religion Of Each Party Decides The Law",
        "We first establish each party's religion and province, because that determines whether a Nikah, a church marriage or a Hindu or Sikh ceremony and registration is the correct route.",
      ],
      [
        "Muslim And Kitabia Marriages",
        "A Muslim man marrying a Christian or Jewish woman is solemnised by Nikah and registered with the Union Council; the bride does not have to convert, and the Nikahnama should record the terms accurately.",
      ],
      [
        "Conversion Must Be Voluntary And Adult",
        "Where either party changes religion before marriage, the decision must be free and documented. We do not assist with any marriage where conversion or consent is doubtful or a party is under 18.",
      ],
      [
        "Foreign Nationals And Recognition Abroad",
        "Where one spouse is a foreign national, embassy requirements, single-status documents, translation, attestation and later recognition abroad are reviewed before the marriage takes place.",
      ],
    ],
    faqFocus: "interfaith marriage in Pakistan",
    related: [
      "foreign-national-marriage",
      "international-marriage",
      "marriage-recognition",
      "court-marriage-in-pakistan",
    ],
    areaServed: "Pakistan",
  }),
  "court-marriage-for-overseas-pakistanis": createPage({
    slug: "court-marriage-for-overseas-pakistanis",
    shortTitle: "Court Marriage for Overseas Pakistanis",
    eyebrow: "Court Marriage services for overseas Pakistanis",
    heading:
      "Arrange A Court Marriage In Pakistan As An Overseas Pakistani Or International Couple.",
    intro:
      "This is a Pakistan Court Marriage service for overseas Pakistanis and international couples. Review attendance, authority, Pakistani registration and overseas-use requirements before arranging the marriage in Pakistan.",
    overviewTitle:
      "Plan the Pakistan process and the destination-country use together.",
    overview:
      "The Court Marriage itself is arranged and registered in Pakistan; E-Marriages does not present this as a foreign court-marriage service. An overseas Pakistani may need to consider personal attendance, a special power of attorney, Nikah and registration requirements, and later attestation or translation. The intended immigration or civil use should be identified from the outset.",
    considerations: [
      [
        "Attendance options",
        "Confirm whether personal attendance, remote participation or representation is suitable.",
      ],
      [
        "Authority documents",
        "Any power of attorney should be purpose-specific and properly executed.",
      ],
      [
        "Pakistan registration",
        "Nikahnama and local registration details should be accurate and verifiable.",
      ],
      [
        "Use overseas",
        "Destination-country authentication and recognition requirements should be checked separately.",
      ],
    ],
    faqFocus: "court marriage for an overseas Pakistani",
    related: [
      "court-marriage-in-pakistan",
      "proxy-marriage",
      "apostille-attestation",
    ],
    areaServed: "Pakistan",
  }),
  "marriage-documentation": createPage({
    slug: "marriage-documentation",
    shortTitle: "International Marriage Documentation",
    eyebrow: "Marriage documents for use abroad",
    heading:
      "International marriage documentation from ceremony to use abroad.",
    intro:
      "Understand the records, certificates, translations and authentication steps that may be needed when marriage documents cross borders.",
    overviewTitle:
      "A complete document journey begins with an accurate primary record.",
    overview:
      "Names, dates, identity details and registration references should be consistent from the beginning. Later translation or legalisation cannot safely correct a defective underlying record.",
    considerations: [
      [
        "Primary marriage record",
        "The original entry should accurately reflect the parties and ceremony.",
      ],
      [
        "Official certificate",
        "Determine which authority issues the certificate needed for the intended purpose.",
      ],
      [
        "Translation",
        "Use an accepted translator and preserve names consistently across languages.",
      ],
      [
        "Authentication",
        "Apostille, legalisation or attestation requirements depend on both countries.",
      ],
    ],
    faqFocus: "international marriage documentation",
    related: [
      "marriage-certificate",
      "apostille-attestation",
      "marriage-recognition",
    ],
  }),
  "marriage-certificate": createPage({
    slug: "marriage-certificate",
    shortTitle: "Marriage Certificate Services",
    eyebrow: "Official evidence of marriage",
    heading:
      "Marriage certificate services for international and cross-border use.",
    intro:
      "Identify the correct marriage record or certificate, verify its details and prepare it for immigration, civil registration or another official purpose.",
    overviewTitle:
      "Not every document called a marriage certificate serves the same purpose.",
    overview:
      "A ceremonial document, local register extract and government-issued certificate may have different evidential value. The receiving authority’s requirements should guide which version is obtained.",
    considerations: [
      [
        "Issuing authority",
        "Confirm that the document comes from the competent registration authority.",
      ],
      [
        "Accurate particulars",
        "Names, dates, status and identity references should match other records.",
      ],
      [
        "Verification",
        "Some authorities may require online, consular or issuing-office verification.",
      ],
      [
        "International preparation",
        "Translation and authentication depend on where the certificate will be submitted.",
      ],
    ],
    faqFocus: "an international marriage certificate",
    related: [
      "marriage-documentation",
      "apostille-attestation",
      "marriage-recognition",
    ],
  }),
  "apostille-attestation": createPage({
    slug: "apostille-attestation",
    shortTitle: "Apostille and Marriage Document Attestation",
    eyebrow: "Authenticating marriage documents",
    heading:
      "Apostille, legalisation and attestation services for marriage documents.",
    intro:
      "Understand which authentication route may apply to your marriage certificate and what that process does—and does not—confirm.",
    overviewTitle:
      "Authentication confirms document origin, not the substance of the marriage.",
    overview:
      "An apostille or attestation generally verifies a signature, seal or official capacity. It does not automatically prove that a marriage meets every rule of the destination country or immigration authority.",
    considerations: [
      [
        "Issuing country",
        "The document must follow the authentication process available where it was issued.",
      ],
      [
        "Destination country",
        "Treaty status and local rules determine whether apostille or legalisation applies.",
      ],
      [
        "Document type",
        "Originals, certified copies and translations may be treated differently.",
      ],
      [
        "Order of steps",
        "Translation, certification and attestation often need to occur in a particular sequence.",
      ],
    ],
    faqFocus: "apostille or attestation of a marriage document",
    related: [
      "marriage-documentation",
      "marriage-certificate",
      "marriage-recognition",
    ],
  }),
  "marriage-registration": createPage({
    slug: "marriage-registration",
    shortTitle: "Marriage Registration",
    eyebrow: "Creating an official civil record",
    heading:
      "Marriage registration services for local records and international use.",
    intro:
      "Understand which authority should register the marriage, how the primary record becomes an official certificate and what later verification may involve.",
    overviewTitle:
      "A ceremony and civil registration are related but distinct steps.",
    overview:
      "A marriage may be solemnised through a religious, civil, remote or proxy procedure, yet the official record depends on the competent registration system. Delayed or incomplete registration can create avoidable difficulties abroad.",
    considerations: [
      [
        "Competent authority",
        "Identify the registrar, municipality, Union Council or civil office responsible for the record.",
      ],
      [
        "Accurate entry",
        "Names, dates, addresses and identity references should match supporting documents.",
      ],
      [
        "Certified record",
        "Determine whether an extract, certificate or computerised record is needed.",
      ],
      [
        "Verification abroad",
        "The receiving authority may require authentication, translation or independent verification.",
      ],
    ],
    faqFocus: "marriage registration",
    related: [
      "marriage-documentation",
      "marriage-certificate",
      "certified-translation",
    ],
  }),
  "certified-translation": createPage({
    slug: "certified-translation",
    shortTitle: "Certified Marriage Document Translation",
    eyebrow: "Marriage documents across languages",
    heading:
      "Certified translation services for marriage certificates and civil records.",
    intro:
      "Prepare marriage documents for use in another language while preserving names, dates, seals, annotations and the evidential link to the original record.",
    overviewTitle:
      "A translation must be accurate and acceptable to the receiving authority.",
    overview:
      "Different authorities use “certified”, “sworn” and “official” translation differently. The translator’s qualification, declaration, formatting and attachment to the source document should suit the destination requirement.",
    considerations: [
      [
        "Destination standard",
        "Confirm the authority’s accepted translator and certification format.",
      ],
      [
        "Name consistency",
        "Transliteration should align with passports and existing civil records.",
      ],
      [
        "Complete translation",
        "Seals, stamps, marginal notes and endorsements may also need translation.",
      ],
      [
        "Authentication sequence",
        "Check whether translation occurs before or after apostille or legalisation.",
      ],
    ],
    faqFocus: "a certified translation of marriage documents",
    related: [
      "marriage-documentation",
      "marriage-certificate",
      "apostille-attestation",
    ],
  }),
};

// Unique sections merged in from marriage.international (see docs/marriage-international-migration.md).
for (const [slug, sections] of Object.entries(mergedSections)) {
  if (pages[slug]) pages[slug].extraSections = sections;
}

// Link existing service pages to the Pakistan marriage guides.
const guideLinks = {
  "court-marriage": ["court-marriage-and-marriage-registration-in-pakistan"],
  "court-marriage-in-pakistan": ["court-marriage-and-marriage-registration-in-pakistan"],
  "court-marriage-for-overseas-pakistanis": ["nikah-registration-services-in-pakistan"],
  "online-nikah": ["nikah-khuwan-services-in-pakistan"],
  "marriage-registration": ["nikah-registration-services-in-pakistan"],
  "marriage-certificate": ["marriage-certificates-get-marriage-certificate-online"],
  "marriage-documentation": ["nikah-nama-mrc-name-mismatch-overseas-pakistanis"],
  "interfaith-marriage-in-pakistan": ["civil-marriage-service-in-pakistan"],
};
for (const [slug, extra] of Object.entries(guideLinks)) {
  if (!pages[slug]) continue;
  pages[slug].related = [
    ...pages[slug].related,
    ...extra.filter((s) => !pages[slug].related.includes(s)),
  ];
}

export const slugs = Object.keys(pages);
