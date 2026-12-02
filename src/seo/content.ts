export interface Section {
  heading: string;
  paragraphs: string[];
  checklist?: string[];
}
export interface EditorialPage {
  path: string;
  title: string;
  description: string;
  heading: string;
  eyebrow: string;
  intro: string;
  sections: Section[];
  kind: "rental" | "neighbourhood" | "guide" | "guide-index";
  area?: string;
  beds?: number;
  type?: string;
  maxRent?: number;
  sources?: { label: string; url: string }[];
  reviewed: string;
  published: boolean;
}
const reviewed = "2026-12-02";
const county = {
  label: "Nakuru County: Naivasha integrated urban plan",
  url: "https://nakuru.go.ke/wp-content/uploads/2025/06/Approved-ISUDP.pdf",
};
const constituency = {
  label: "Naivasha NG-CDF: constituency geography",
  url: "https://naivasha.ngcdf.go.ke/about-us/",
};
const rentalSpecs = [
  [
    "",
    "Houses for rent in Naivasha",
    "A better way to begin your Naivasha rental search.",
    "Compare space, availability and the practical details before you arrange a viewing.",
    "Your home search, with a little more clarity.",
    "Start with the way you live. A separate bedroom, space to work, reliable water and a manageable journey can matter more than a striking photograph. Write down your essentials before comparing homes.",
    "A house and an apartment are different arrangements. Ask whether the compound, entrance, utility meters and outdoor spaces are private or shared. The property label alone will not answer those questions.",
    undefined,
    undefined,
  ],
  [
    "bedsitters",
    "Bedsitters in Naivasha",
    "A smaller space. A considered start.",
    "Plan a bedsitter search around usable space, privacy and everyday running costs.",
    "Make every square metre work.",
    "A bedsitter can combine sleeping and living in one room. Confirm whether cooking, washing and bathroom facilities are private to the unit rather than assuming that every compact listing has the same layout.",
    "Measure the space available for a bed, storage and cooking equipment. Check ventilation where you cook, the location of power sockets and whether there is a safe, dry place for your belongings.",
    0,
    undefined,
  ],
  [
    "one-bedroom",
    "One-bedroom houses in Naivasha",
    "A door between life and rest.",
    "Compare one-bedroom rentals by layout, practical storage and the total cost of moving.",
    "A separate bedroom, a clearer routine.",
    "A one-bedroom rental separates the sleeping space from the living area. During a viewing, check whether the bedroom accommodates your actual furniture and whether the living room still works when doors are open.",
    "Look beyond the room count. A narrow passage, a kitchen without storage or an awkward bathroom entrance can make a nominally larger unit less useful. Sketch the layout and note where daylight reaches each room.",
    1,
    undefined,
  ],
  [
    "two-bedroom",
    "Two-bedroom houses in Naivasha",
    "Room for the next chapter.",
    "Find a two-bedroom arrangement that works for your household, work and daily routines.",
    "Two rooms. Many ways to make them yours.",
    "A second bedroom may be for children, a housemate, guests or a desk. Decide its purpose early so that you compare room sizes, privacy and storage rather than simply choosing the cheapest two-bedroom label.",
    "If costs will be shared, discuss who signs the agreement, how bills are divided and what happens if someone moves out. Confirm the landlord’s occupancy rules before making plans around a shared rental.",
    2,
    undefined,
  ],
  [
    "three-bedroom",
    "Three-bedroom houses in Naivasha",
    "More room, thoughtfully chosen.",
    "Evaluate three-bedroom rentals for household needs, maintenance and everyday access.",
    "Space should make life easier.",
    "A three-bedroom home can offer flexibility, but more floor area also means more cleaning, furnishing and possibly higher utility costs. Compare the rooms you will use every day with the spaces that would mostly remain empty.",
    "Check the number and placement of bathrooms, water storage, kitchen capacity and outdoor access. Ask who maintains the compound and whether parking or staff access creates noise close to bedrooms.",
    3,
    undefined,
  ],
  [
    "affordable-apartments",
    "Affordable apartments in Naivasha",
    "A budget that leaves room to live.",
    "Compare apartments using your own budget and complete move-in costs, without invented market averages.",
    "Affordable starts with your own numbers.",
    "Affordability is personal. Set a monthly ceiling that includes rent, transport, water, electricity and internet. A lower advertised rent is not automatically a lower overall cost if your daily journey or utility charges increase.",
    "Ask for an itemised move-in estimate before you reserve anything. Separate the first month’s rent, deposit, any agreed service charges and the cost of moving. VashaSpace does not claim a verified local market price range.",
    undefined,
    "Apartment",
  ],
] as const;
export const rentalPages: EditorialPage[] = rentalSpecs.map(
  ([slug, name, heading, intro, section, body, layout, beds, type]) => ({
    path: `/rent/naivasha/${slug ? `${slug}/` : ""}`,
    title: `${name} | VashaSpace`,
    description: `${intro} Explore ${name.toLowerCase()} with VashaSpace.`,
    heading,
    eyebrow: name.toUpperCase(),
    intro,
    kind: "rental",
    beds,
    type,
    reviewed,
    published: true,
    sections: [
      { heading: section, paragraphs: [body, layout] },
      {
        heading: "Compare the full move, not just the rent.",
        paragraphs: [
          "Ask when the unit will actually be ready, when its availability was last checked and what must happen before you receive the keys. Confirm which fittings stay in the property and which are shown only for photography.",
          "Keep your budget and questions together while you compare options. The move-in estimate on a sample VashaSpace property is first month’s rent plus the stated deposit; it is an illustration, not a quote for a real home.",
        ],
        checklist: [
          "Written rent and deposit breakdown",
          "Water, electricity and service-charge arrangements",
          "Condition, repairs and handover date",
          "The journey you will make most often",
        ],
      },
      {
        heading: "See the area before you decide.",
        paragraphs: [
          "Use the map to compare locations and draw an area around the places you are considering. Approximate sample markers are for exploring the interface, not directions to a rental. Verify the exact location directly before travelling.",
          "Read the neighbourhood pages and rental guides below for questions to take to a viewing. There are no verified live listings on this demonstration site; sample properties are clearly labelled and excluded from search indexing.",
        ],
      },
    ],
  }),
);
const areaSpecs = [
  [
    "Kabati",
    "Compare the practical details, building by building.",
    "Kabati is labelled in the county’s Naivasha planning documents. That confirms the place name, not a promise about any building’s services or rental availability.",
    "For a Kabati search, compare the route from the particular building to the places you need. Ask about deliveries, shared entrances and where visitors wait. Services can differ between neighbouring compounds.",
    county,
  ],
  [
    "Kayole",
    "Make the daily journey part of your search.",
    "Kayole is identified in Naivasha’s urban planning material. This guide does not substitute a planning-zone boundary for the location of a specific rental.",
    "Visit the exact access road and ask how you would get home at your usual time. Check the space around the entrance, lighting in shared areas and the arrangements for waste collection at the property.",
    county,
  ],
  [
    "Karagita",
    "Know the space behind the listing.",
    "Karagita is named in county planning material for Naivasha. A neighbourhood label should be a starting point for a viewing, rather than evidence of a particular rent, travel time or utility connection.",
    "Ask whether the rental is part of a larger compound, who looks after shared areas and how maintenance requests are handled. Confirm water storage and the meter arrangements in the actual unit you are offered.",
    county,
  ],
  [
    "Kihoto",
    "Give the site itself a closer look.",
    "Kihoto is identified as a residential area in Naivasha’s county planning material. An exact property location and its condition need separate, current verification.",
    "Ask about drainage at the specific compound, past water entry and the condition of walls and floors. Visit rather than drawing conclusions from an approximate map marker or from photographs of another unit.",
    county,
  ],
  [
    "Mirera",
    "Compare access as carefully as interiors.",
    "The Naivasha constituency’s NG-CDF website includes Mirera in its description of Hells Gate ward. That is a geographic reference, not a verified boundary for the sample properties on this platform.",
    "For each Mirera rental, confirm the route you would use for work, shopping and appointments. Ask about the last part of the journey, including walking access and how the entrance is reached in wet weather.",
    constituency,
  ],
  [
    "Naivasha Town",
    "Find the right fit for your routine.",
    "The Naivasha constituency website places Naivasha within Nakuru County. This town guide uses that broad location; it makes no unsupported claims about current rents, safety rankings or vacancy levels.",
    "For a town-centre search, compare the actual unit’s light, privacy and noise at the hours you will be home. Ask about access outside normal daytime hours and the arrangements for receiving visitors or deliveries.",
    constituency,
  ],
  [
    "South Lake",
    "Check the exact destination, not a broad label.",
    "South Lake appears in Naivasha’s county planning maps. It is used here as an area-search label, not as an assertion that every property has a lake view or a particular distance from a workplace.",
    "Confirm the specific gate, road and destination before arranging transport. Ask about internet options at the building, utility arrangements and any access conditions that would affect visitors or a daily commute.",
    county,
  ],
  [
    "Kinamba",
    "Plan around the journeys that matter to you.",
    "The Naivasha NG-CDF geography page includes Kinamba in its description of Biashara ward. Check the location of an individual home separately; this page does not publish surveyed neighbourhood boundaries.",
    "Compare the exact start and end points of your usual journey. Ask which shops and services you would actually use, then verify their locations yourself instead of relying on a generic nearby-amenities claim.",
    constituency,
  ],
  [
    "Maraigushu",
    "Think through access and ongoing upkeep.",
    "Maraigushu appears in the NG-CDF website’s description of Naivasha East ward. The source establishes a geographic association rather than an exact location for an advertised property.",
    "When comparing homes, ask who maintains the access route and compound, how repairs are reported and what facilities are included in the agreement. Confirm the travel arrangements you would use before committing to a move.",
    constituency,
  ],
] as const;
export const neighbourhoodPages: EditorialPage[] = areaSpecs.map(
  ([name, heading, fact, advice, source]) => ({
    path: `/neighbourhoods/${name.toLowerCase().replace(/ /g, "-")}/`,
    title: `Renting in ${name}, Naivasha | VashaSpace`,
    description: `A practical guide to renting in ${name}, Naivasha: compare access, unit condition, utility arrangements and the questions to ask before a viewing.`,
    heading: `A closer look at ${name}.`,
    eyebrow: `NAIVASHA / ${name.toUpperCase()}`,
    intro: heading,
    kind: "neighbourhood",
    area: name,
    reviewed,
    published: true,
    sources: [source],
    sections: [
      {
        heading: "Start with a verified place name.",
        paragraphs: [
          fact,
          "Area descriptions are deliberately limited to sourced geographic context. Sample map coordinates are approximate and have not been independently surveyed. No local rent averages, safety ratings or guaranteed commuting times are claimed.",
        ],
      },
      {
        heading: "Questions for your viewing.",
        paragraphs: [
          advice,
          "Walk through the exact unit you would rent. Photograph any existing damage with permission, check doors and windows, and ask which repairs will be completed before handover. A neighbouring unit or a staged reference photograph cannot confirm the condition of your home.",
        ],
      },
      {
        heading: `Compare a move to ${name}.`,
        paragraphs: [
          "Bring a written list of essentials: a usable layout, water arrangements, electricity metering, any parking requirement and the full move-in cost. Ask how and when the landlord or caretaker can be reached for maintenance.",
          "If a viewing or payment is proposed, verify the person’s authority to let the property and obtain the terms in writing. No real landlord is contacted through this demonstration. Use the linked guides to prepare your own checks.",
        ],
        checklist: [
          "Confirm the exact building and available unit",
          "Ask when availability was last checked",
          "Review utilities and agreed charges",
          "Visit the access route yourself",
        ],
      },
    ],
  }),
);
const guideSpecs = [
  [
    "best-neighbourhoods-to-rent-in-naivasha",
    "Choosing a neighbourhood in Naivasha",
    "The best neighbourhood is the one that works for your life.",
    "Compare places using your journeys, household needs and the details you can verify.",
    [
      [
        "Begin with your own daily map.",
        "List the places you need to reach regularly: work, family, shops, school or appointments. Mark the actual destinations rather than assuming a whole neighbourhood is equally convenient. Ask how the final walking stretch would work at the times you travel.",
        "Try the journey before committing to a move. A distance on a map does not tell you the frequency of transport, waiting time or conditions on an access road. We do not publish unverified travel-time promises.",
      ],
      [
        "Compare individual buildings, too.",
        "Two rentals in the same named area may have different layouts, water arrangements, entrances and maintenance practices. Use the neighbourhood guides as a shortlist of questions; they are not rankings of quality or safety.",
        "If you are weighing Kabati, Kayole, Karagita, Kihoto, Mirera or another Naivasha area, write down what you observed at each property. Separate those observations from a caretaker’s claim that still needs checking.",
      ],
      [
        "Make a decision you can explain.",
        "Choose a few non-negotiables and record why each option does or does not meet them. Then compare the full monthly and move-in costs using actual written quotations.",
        "There is no universal best area and no verified market ranking on this site. Our aim is to help you ask more useful questions and compare the evidence available to you.",
      ],
    ],
  ],
  [
    "find-affordable-houses-naivasha",
    "How to find affordable houses in Naivasha",
    "Leave room in the budget for living.",
    "Compare complete costs and usable space rather than an unsupported headline price.",
    [
      [
        "Set a complete monthly ceiling.",
        "Write down rent alongside transport, water, power, cooking fuel, internet and other costs that apply to you. A property with lower rent may leave less room in the budget if other recurring costs are higher.",
        "Use figures you have checked for the particular home. VashaSpace does not publish a local market average, a promised price band or a claim that one neighbourhood is always cheaper than another.",
      ],
      [
        "Ask for the move-in breakdown early.",
        "Before paying or reserving, ask for the rent, deposit and any agreed service charge as separate items. Include the practical cost of moving and any essentials you will need to buy.",
        "Compare quotes on the same basis. Check whether the amount covers a calendar month, a different period or only part of a shared arrangement. Keep a copy of the written terms you receive.",
      ],
      [
        "Trade space deliberately.",
        "Think about whether you need a separate bedroom, private outdoor space or furnished rooms. View the actual layout before deciding that a smaller unit will work.",
        "Save a search with your own ceiling and adjust it as you learn more. The demonstration prices are fictional examples and must not be used as evidence of what a real Naivasha rental should cost.",
      ],
    ],
  ],
  [
    "what-to-check-before-renting",
    "What to check before renting a house",
    "A viewing is for more than looking around.",
    "A practical checklist for the unit, the agreement and the handover.",
    [
      [
        "Inspect the exact rental.",
        "Ask to see the unit you would occupy, not an example elsewhere in the building. Check locks, windows, ventilation, sockets, taps and visible signs of damp. Ask permission before taking photographs or measurements.",
        "Look at how doors open around your furniture and how the kitchen, bathroom and storage will work in daily use. Ask which fittings will remain after the current occupier leaves.",
      ],
      [
        "Clarify responsibility.",
        "Ask who arranges maintenance, how to report an urgent fault and which shared areas are included. Confirm electricity and water metering and how any shared charges are divided.",
        "Record any promised repair and proposed completion date. If a term or agreement is unclear, seek qualified local advice before accepting it; this checklist is not legal advice.",
      ],
      [
        "Plan the handover.",
        "Confirm the availability date, the condition expected at handover and how keys will be delivered. Keep your written quote, agreement and payment records together.",
        "Review the condition with the responsible person when you move in. A clear record of what you saw and agreed is more useful than relying on an old photograph or an informal assurance.",
      ],
    ],
  ],
  [
    "rent-deposits-move-in-costs",
    "Understanding rent deposits and move-in costs",
    "Know what the first move really adds up to.",
    "Separate rent, deposit and additional charges before comparing a rental.",
    [
      [
        "Keep different costs separate.",
        "Rent, a deposit and a service charge are different items. Ask what each payment is for, when it is due and how it will be recorded. Do not assume that a familiar label means the same terms in every agreement.",
        "The prototype move-in calculator simply adds the listed first month’s rent and stated deposit. It excludes utilities, moving costs and any other charges, and it is not a quote from a landlord.",
      ],
      [
        "Read the deposit terms.",
        "Ask for the amount, the conditions attached to it and the process described for returning or applying it. Review any proposed deductions and how the starting condition of the home will be recorded.",
        "Do not treat this guide as a statement of Kenyan tenancy law or a guarantee that a particular term is enforceable. Obtain qualified advice about a specific agreement if you need it.",
      ],
      [
        "Budget for the whole transition.",
        "Allow for transport, essential supplies and the possibility that your old and new rental periods overlap. Use your own checked figures rather than sample prices on this platform.",
        "Keep receipts and a copy of the written breakdown. If the amount changes, ask why and obtain a revised explanation before making a decision.",
      ],
    ],
  ],
  [
    "avoid-rental-scams",
    "How to approach a rental search more safely",
    "Slow down when something does not add up.",
    "Practical verification steps before sharing money or sensitive information.",
    [
      [
        "Verify the property and the person.",
        "Inspect the exact unit where possible and ask who has authority to let it. Compare the details you have been given with what you can actually observe. A professional-looking photograph or social profile is not proof of authority.",
        "Avoid relying on a forwarded image, a copied listing or urgency alone. If you cannot establish who you are dealing with, pause the transaction and seek independent help.",
      ],
      [
        "Keep sensitive information under your control.",
        "Share only the information needed for a clearly explained purpose. Never give another person your account password, mobile-money PIN or one-time security code as part of a viewing or rental enquiry.",
        "Check the destination before sending information or making a payment. If an instruction suddenly changes, verify it through a contact method you have independently established.",
      ],
      [
        "Keep a record and do not let pressure decide.",
        "Retain the listing, messages, written terms and payment records. Ask for an explanation when a promise, price or payment destination differs from what you agreed.",
        "VashaSpace does not collect rent or deposits in this demonstration. A sample verification flag is not a real background check, and the platform cannot guarantee the legitimacy of a person or listing outside the prototype.",
      ],
    ],
  ],
  [
    "renting-near-naivasha-flower-farms",
    "Renting near Naivasha flower farms",
    "Plan around your actual workplace and shift.",
    "Ask about the exact journey, transport arrangements and access before choosing a home.",
    [
      [
        "Use the right destination.",
        "Naivasha’s NG-CDF website identifies floriculture among the constituency’s economic activities. That general fact does not establish where a particular employer’s entrance is or which rental is convenient for an individual worker.",
        "Confirm the gate or meeting point you need to reach and the times you travel. Employer transport, if offered, needs to be verified directly with the employer rather than assumed from a listing.",
      ],
      [
        "Try the practical route.",
        "Ask about the walking stretch, transport changes and the last part of the journey home. Visit the access route when feasible and check the arrangements that apply to your own shift.",
        "A map distance does not establish a travel time or transport fare. This guide makes no claim that a named neighbourhood is within a guaranteed number of minutes of any farm.",
      ],
      [
        "Choose a home that supports your routine.",
        "Consider when you sleep, how much privacy you need and how you will handle shopping, cooking and washing around your work. Inspect the actual room and shared spaces before making plans.",
        "Confirm the full monthly cost and who deals with repairs. Use the neighbourhood pages for general questions, then verify the exact location and current terms of any real rental separately.",
      ],
    ],
  ],
  [
    "find-verified-vacant-houses",
    "How to look for confirmed vacant houses",
    "A listing is only as useful as its current status.",
    "Understand confirmation dates, vacancy states and what still needs checking.",
    [
      [
        "Ask about an individual unit.",
        "A building can have several units with different availability. Ask which exact unit is being offered and whether it is available now, reserved, occupied or expected to become vacant later.",
        "A photograph of a building does not establish that a home inside it is available. Check the unit identifier, the proposed handover date and who is responsible for confirming its status.",
      ],
      [
        "Look at when the status was checked.",
        "A confirmation date gives context to an availability statement. Ask whether anything has changed since that check and whether a viewing can still be arranged.",
        "VashaSpace’s local prototype uses a configurable seven-day reconfirmation window. Old confirmations leave the recently-confirmed section, but all dates and verification flags in the demo remain fictional.",
      ],
      [
        "Understand what a verification label means.",
        "A live service should explain what was checked, by whom and when. Identity, authority to let, location, condition and vacancy are separate questions; checking one does not prove all of them.",
        "This demonstration has no operational verification team or real landlord contacts. Its sample labels show an interface workflow and must not be treated as evidence that a real property has been verified.",
      ],
    ],
  ],
] as const;
export const guides: EditorialPage[] = guideSpecs.map(
  ([slug, title, heading, intro, sections]) => ({
    path: `/guides/${slug}/`,
    title: `${title} | VashaSpace`,
    description:
      intro +
      " Read the VashaSpace rental guide and prepare useful questions for your next viewing.",
    heading,
    eyebrow: "THE VASHASPACE RENTAL JOURNAL",
    intro,
    kind: "guide",
    reviewed,
    published: true,
    sources:
      slug === "renting-near-naivasha-flower-farms"
        ? [constituency]
        : undefined,
    sections: sections.map(([heading, ...paragraphs]) => ({
      heading,
      paragraphs: [...paragraphs],
    })),
  }),
);
export const guideIndex: EditorialPage = {
  path: "/guides/",
  title: "Naivasha Rental Guides & Viewing Checklists | VashaSpace",
  description:
    "Practical rental guides for Naivasha: choosing an area, comparing move-in costs, preparing a viewing and checking availability.",
  heading: "A little knowledge. A better move.",
  eyebrow: "THE RENTAL JOURNAL",
  intro:
    "Useful questions, clear explanations and a more considered way to find your next space.",
  kind: "guide-index",
  sections: [],
  reviewed,
  published: true,
};
export const editorialPages = [
  ...rentalPages,
  ...neighbourhoodPages,
  ...guides,
  guideIndex,
];
export const areaRentalAliases = neighbourhoodPages.map((p) => ({
  from: `/rent/naivasha/${p.area!.toLowerCase().replace(/ /g, "-")}/`,
  to: p.path,
}));
