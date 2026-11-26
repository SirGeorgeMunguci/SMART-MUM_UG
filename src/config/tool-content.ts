export type ToolGuide = {
  description: string
  steps: string[]
  note?: string
}

export const toolGuides: Record<string, ToolGuide> = {
  "Due Date Calculator": {
    description: "Estimate your due date from your last menstrual period or a clinician-confirmed date.",
    steps: ["Enter the first day of your last period and your usual cycle length.", "See an estimated 40-week due date and your current pregnancy week.", "Confirm the date with your midwife, especially if your cycles are irregular."],
    note: "Only a health worker can confirm your dates; an ultrasound may change the estimate.",
  },
  "Pregnancy Week Tracker": {
    description: "Follow each pregnancy week with baby development, body changes, and visit reminders.",
    steps: ["Set your estimated due date to find your current week.", "Read what commonly changes for you and your baby this week.", "Keep questions and symptoms ready for your next antenatal visit."],
    note: "Reduced baby movement, heavy bleeding, severe headache, or blurred vision needs urgent assessment.",
  },
  "Antenatal Visit Planner": {
    description: "Plan antenatal appointments, questions, tests, and what to carry to the clinic.",
    steps: ["Add your next appointment date and chosen health facility.", "Prepare your antenatal card, identification, water, and any previous results.", "Write down questions about medicines, test results, danger signs, and birth preparation."],
  },
  "Kick Counter": {
    description: "Record your baby’s usual movement pattern and know when to seek advice.",
    steps: ["Choose a quiet time when your baby is normally active.", "Sit or lie comfortably and note the movements you feel.", "Contact your maternity unit promptly if movements reduce or change from your baby’s usual pattern."],
    note: "Do not wait for a counted target if you are worried about reduced movements.",
  },
  "Weight Gain Guide": {
    description: "Understand pregnancy weight changes and prepare questions for your antenatal team.",
    steps: ["Record measurements from your clinic rather than relying on home guesses.", "Discuss a healthy range based on your pre-pregnancy health and pregnancy.", "Focus on varied meals, safe activity, and regular antenatal review—not dieting."],
    note: "Healthy gain differs between people and pregnancies; avoid comparing your numbers with others.",
  },
  "Hospital Bag Checklist": {
    description: "Prepare a practical birth bag for mother, baby, documents, and the journey home.",
    steps: ["Pack your antenatal card, identification, phone, charger, and any prescribed medicines.", "Add comfortable clothing, sanitary pads, toiletries, baby clothes, nappies, and a blanket.", "Keep transport money and your driver or facility contact with the bag by week 36."],
  },
  "Baby Growth Timeline": {
    description: "Explore feeding, play, communication, and movement milestones from birth to five years.",
    steps: ["Choose your child’s age and adjust for prematurity where relevant.", "Review skills that often develop across a range rather than on one exact day.", "Discuss concerns about lost skills, hearing, movement, or development with a health worker."],
  },
  "Feeding Tracker": {
    description: "Log breastfeeds, expressed milk, formula, or complementary feeds in one daily view.",
    steps: ["Record the time and type of each feed, adding amount only when relevant.", "Note feeding cues, wet nappies, and anything you want to ask about.", "Look for your baby’s pattern without using the log to delay a hungry baby’s feed."],
    note: "For poor feeding, fewer wet nappies, or unusual sleepiness, seek prompt clinical advice.",
  },
  "Sleep Log": {
    description: "Track naps and night sleep while keeping safe-sleep habits at the centre.",
    steps: ["Add when sleep starts and ends, including daytime naps.", "Note settling patterns and night waking without expecting a perfect schedule.", "Place baby on their back, on a firm flat surface, without pillows, soft toys, or loose bedding."],
  },
  "Immunisation Schedule": {
    description: "Understand routine childhood vaccines and keep your child’s clinic dates organised.",
    steps: ["Use your child health card as the record of vaccines already given.", "Add upcoming clinic dates and ask the health worker about any missed dose.", "After vaccination, follow the clinic’s advice and seek care for a severe or worrying reaction."],
    note: "The health facility’s current Uganda schedule and your child’s card take priority over general reminders.",
  },
  "Care Checklist": {
    description: "Build a repeatable daily checklist for feeding, hygiene, medicines, play, and rest.",
    steps: ["Choose the care tasks that apply to your child’s age and routine.", "Mark completed items and add notes for the next caregiver.", "Keep prescribed medicine instructions separate from general reminders and follow the clinician’s directions."],
  },
  Lullabies: {
    description: "Create a calm rest-time routine with gentle songs, humming, and quiet connection.",
    steps: ["Choose a familiar lullaby in Luganda, English, or your family’s language.", "Keep the volume low and stay with your baby while singing or humming.", "Move your baby to a safe sleep surface if they fall asleep in your arms."],
  },
  "Baby Names Finder": {
    description: "Browse Ugandan and international names by language, meaning, and family tradition.",
    steps: ["Filter by origin or meaning, then open a name to read its background.", "Say the name aloud with your surname and check possible spellings.", "Save a shortlist to discuss with your partner and family elders."],
  },
  "Name Meaning Search": {
    description: "Look up a name’s meaning, language origin, pronunciation, and common spellings.",
    steps: ["Enter the spelling used by your family or community.", "Compare meanings across sources because translations can vary by dialect.", "Confirm cultural and clan significance with relatives who know the tradition."],
  },
  "Clan Name Guide": {
    description: "Learn how birth circumstances, ancestry, and clan customs can shape a child’s name.",
    steps: ["Start with the family and clan traditions on both sides of the child’s family.", "Ask elders about correct spelling, pronunciation, and who traditionally gives the name.", "Record the story behind the chosen name so your child can inherit it too."],
  },
  "Twin Names": {
    description: "Explore twin-name pairs, including Luganda birth-order names and complementary meanings.",
    steps: ["Learn the traditional order names such as Nakato and Babirye, and Kato and Wasswa where applicable.", "Compare pairs by meaning and sound without assuming every family follows one custom.", "Check each child’s full name separately before completing official records."],
  },
  "Favourites List": {
    description: "Keep a shortlist of names with meanings, spellings, and family comments.",
    steps: ["Add names from the finder or write in a family suggestion.", "Group names into first-name and middle-name ideas.", "Remove duplicates and agree on the exact spelling before registration."],
  },
  "Name Popularity": {
    description: "Compare commonly used names and discover less-common alternatives with similar meanings.",
    steps: ["Search a name to see whether it is widely used in your community.", "Explore names with related meanings or origins for more options.", "Treat popularity as inspiration, not an official national ranking, unless a verified source is shown."],
  },
  "Tele-medicine": {
    description: "Prepare for video, voice, or chat advice from a qualified health professional.",
    steps: ["Choose a private place with enough phone charge and a reliable connection.", "Prepare symptoms, temperatures, medicines, allergies, and relevant photos or records.", "Ask for the clinician’s name, next steps, and clear instructions on when to attend in person."],
    note: "Tele-medicine is not for emergencies. Call 999 or 112 or go to the nearest facility for urgent symptoms.",
  },
  "Temperature Tracker": {
    description: "Record temperature readings, measurement time, symptoms, and advice received.",
    steps: ["Use a working thermometer according to its instructions and note the method used.", "Record each reading with the time rather than relying on memory.", "Seek urgent care for fever with breathing difficulty, convulsions, confusion, severe weakness, or a very young baby."],
    note: "Do not diagnose malaria or start antibiotics from a temperature reading alone.",
  },
  "Symptom Guide": {
    description: "Read common-symptom guidance and identify signs that need prompt clinical assessment.",
    steps: ["Choose the main symptom and note when it started and whether it is worsening.", "Review associated danger signs, especially breathing difficulty, dehydration, fits, or altered consciousness.", "Contact a health worker for diagnosis and treatment; the guide cannot examine your child."],
    note: "For severe or rapidly worsening symptoms, go to the nearest emergency facility immediately.",
  },
  "Medicine Reminder": {
    description: "Organise prescribed doses without changing the instructions given by your clinician.",
    steps: ["Copy the medicine name, dose, timing, and duration exactly from the prescription label.", "Add a reminder and record when each dose was given to avoid doubling.", "Ask a pharmacist or prescriber before using leftovers, sharing medicines, or stopping a course early."],
  },
  "Hospital Mapping": {
    description: "Find maternity, children’s, emergency, and referral facilities around Mukono and Kampala.",
    steps: ["Choose an area and the type of service you need.", "Compare facility services, distance, and available contact details.", "Call ahead to confirm opening hours, maternity readiness, referrals, and current costs."],
    note: "In an emergency, call 999 or 112 and do not delay care while comparing facilities.",
  },
  "First Aid Basics": {
    description: "Learn immediate safety steps while arranging professional medical help.",
    steps: ["Check for danger to yourself and the child, then call for help.", "For severe bleeding apply firm direct pressure with clean material; do not remove embedded objects.", "For choking, breathing difficulty, burns, poisoning, or convulsions, seek emergency help immediately."],
    note: "This guide does not replace certified first-aid training or emergency assessment.",
  },
  "Family Calendar": {
    description: "Coordinate clinic visits, school dates, work shifts, and family care in one schedule.",
    steps: ["Add the event, date, location, and the person responsible.", "Include travel time and a reminder before important appointments.", "Share only the details each caregiver needs and review the coming week together."],
  },
  "Chore Planner": {
    description: "Share household tasks fairly across partners, older children, and other caregivers.",
    steps: ["List recurring tasks such as cooking, washing, shopping, and school preparation.", "Assign a person and realistic time, keeping children’s tasks age-appropriate.", "Review the plan weekly and adjust when someone is ill, working late, or overwhelmed."],
  },
  "Sibling Preparation": {
    description: "Help an older child prepare for a new baby through honest, age-appropriate conversations.",
    steps: ["Explain what babies can and cannot do using simple words and a familiar book or doll.", "Keep routines steady and plan one-to-one time with the older child.", "Never leave a young sibling alone with the baby; involve them only in safe, supervised helping."],
  },
  "Partner Checklist": {
    description: "Agree practical support for pregnancy, birth, newborn care, and recovery.",
    steps: ["Discuss transport, finances, clinic visits, night care, meals, and household responsibilities.", "Write down who handles each task and who is the backup.", "Check in regularly about rest, emotional wellbeing, and changes to the plan."],
  },
  "Community Groups": {
    description: "Find parent support while protecting your family’s privacy and avoiding misinformation.",
    steps: ["Look for groups connected to a recognised health facility, community organisation, or trusted parents’ network.", "Ask about moderation, confidentiality, meeting times, and any membership fee before joining.", "Take medical decisions to a qualified clinician rather than relying on group advice alone."],
  },
  "Mental Wellbeing Check-in": {
    description: "Reflect on mood, rest, worry, support, and when to reach out for professional help.",
    steps: ["Notice changes in sleep, appetite, enjoyment, anxiety, and daily functioning.", "Tell a trusted person how you are feeling and ask for practical support.", "Contact a health worker if distress persists or affects daily life."],
    note: "If you may harm yourself or someone else, seek emergency help now and do not stay alone.",
  },
  "Product Catalogue": {
    description: "Browse baby clothing, feeding, hygiene, nursery, and travel essentials with UGX prices.",
    steps: ["Choose a category and compare the item’s size, condition, materials, and included parts.", "Check stock, delivery area, returns, and the full price before ordering.", "For safety products, confirm age suitability and genuine certification with the seller."],
    note: "Marketplace checkout remains a demo until a licensed payment provider is connected.",
  },
  Wishlist: {
    description: "Save baby essentials to compare later or share priorities with family.",
    steps: ["Save an item with its size, quantity, and preferred colour where relevant.", "Separate essentials from optional purchases to protect your budget.", "Confirm current price and availability with the seller before buying."],
  },
  "Price Compare": {
    description: "Compare similar baby products by total value, not just the advertised price.",
    steps: ["Match pack size, quantity, condition, and specifications before comparing UGX prices.", "Add delivery charges and consider returns or warranty terms.", "Choose the best overall value and avoid deals that pressure you into unsafe or unverified products."],
  },
  "Newborn Essentials List": {
    description: "Plan the first useful purchases without overbuying for your newborn.",
    steps: ["Prioritise safe sleep, weather-appropriate clothing, nappies, hygiene, and feeding essentials.", "Check what the health facility provides and what you must bring.", "Buy a small initial quantity of sized items because babies grow quickly."],
  },
  "Seller Directory": {
    description: "Discover local baby-product sellers and review their business information.",
    steps: ["Filter by product category and delivery area around Mukono or Kampala.", "Check seller contact details, product descriptions, returns, and verified status.", "Keep order conversations and receipts; never share mobile-money PINs or one-time codes."],
  },
  "Order Tracker": {
    description: "Follow an order from confirmation through packing, dispatch, delivery, or cancellation.",
    steps: ["Find your order reference and confirm the items, quantity, and UGX total.", "Check the latest status and agreed delivery details with the seller.", "Report missing, damaged, or incorrect items promptly and keep photo evidence."],
  },
  "Baby Budget Planner": {
    description: "Plan one-off and monthly baby costs in UGX before committing your income.",
    steps: ["List delivery, clothing, feeding, hygiene, clinic, transport, and childcare costs.", "Separate one-time purchases from recurring monthly expenses.", "Compare the total with take-home income and adjust optional items before essentials."],
    note: "Figures are planning estimates; confirm current local prices before making decisions.",
  },
  "Delivery Cost Estimator": {
    description: "Estimate a birth budget covering facility, medicines, supplies, transport, and recovery.",
    steps: ["Ask your chosen facility what its normal delivery and caesarean packages include.", "Add antenatal tests, possible medicines, baby items, transport, and a companion’s costs.", "Keep a separate emergency buffer and ask where referral care would be provided."],
    note: "Government and private charges vary; obtain a current written estimate from the facility.",
  },
  "Savings Goals": {
    description: "Turn a baby expense into a target amount, deadline, and manageable saving rhythm.",
    steps: ["Name the goal and enter its UGX target and needed-by date.", "Subtract what you already have, then divide the balance by the weeks or months remaining.", "Review the amount after each deposit and avoid using money reserved for food, rent, or urgent care."],
  },
  "School Fees Planner": {
    description: "Prepare for tuition and the extra costs that arrive each school term.",
    steps: ["Include fees, uniform, books, transport, meals, and other school requirements.", "Divide the annual estimate into termly and monthly saving amounts.", "Confirm fees directly with the school and keep receipts for every payment."],
  },
  "Monthly Expense Tracker": {
    description: "Record household spending in UGX and see which baby costs are changing.",
    steps: ["Add each expense under delivery, feeding, health, transport, clothing, childcare, or household.", "Compare actual spending with your monthly budget at week end.", "Use the difference to adjust next month’s plan rather than borrowing for non-essentials."],
  },
  "SACCO & Mobile Money Tips": {
    description: "Compare saving options while protecting your money and personal account details.",
    steps: ["Check that a SACCO or financial provider is properly registered and understand its withdrawal rules.", "Ask about fees, interest, minimum balances, and what happens if you miss a contribution.", "Never share your PIN or one-time code; approve a transaction only after checking its amount and recipient."],
    note: "This is general education, not regulated financial advice or a recommendation of a specific provider.",
  },
  "Maternity Centres": {
    description: "Compare nearby maternity services and prepare before labour or an urgent visit.",
    steps: ["Ask whether the centre offers 24-hour delivery care, caesarean referral, newborn support, and blood services.", "Confirm the on-duty contacts, expected costs, and referral hospital.", "Carry your antenatal card and go promptly when labour or danger signs begin."],
  },
  "24-hour Emergency": {
    description: "Find urgent-care options and act quickly when a mother or child has danger signs.",
    steps: ["Call 999 or 112, or your facility’s emergency number if already known.", "Say your exact location, the patient’s condition, and a reachable phone number.", "Arrange the fastest safe route to a facility that can manage the emergency."],
    note: "SMART MUM does not dispatch emergency vehicles or replace emergency services.",
  },
  "Children’s Clinics": {
    description: "Look for child health, immunisation, growth monitoring, and sick-child services.",
    steps: ["Choose the service needed and check whether appointments or referrals are required.", "Carry the child health card, previous prescriptions, and a list of current symptoms.", "Confirm consultation fees, laboratory costs, and opening hours before travelling."],
  },
  "Pharmacies Nearby": {
    description: "Find a pharmacy and prepare the information needed for a safe purchase.",
    steps: ["Call to confirm opening hours and whether the prescribed item is available.", "Show the prescription and ask a qualified pharmacist about dose, storage, and interactions.", "Avoid buying antibiotics or other prescription medicines without professional direction."],
  },
  Directions: {
    description: "Plan the route to a chosen facility with landmarks, travel time, and a backup option.",
    steps: ["Confirm the facility’s exact branch and entrance before starting your journey.", "Check the route for your likely travel time, including night or rainy-season delays.", "Share your destination and live journey details with a trusted person."],
  },
  "Request Ambulance": {
    description: "Prepare the details an ambulance dispatcher needs during an emergency.",
    steps: ["Call 999 or 112 first and give the exact pickup location and nearest landmark.", "Explain the patient’s condition, age, pregnancy status if relevant, and any immediate dangers.", "Keep the phone line open and follow the dispatcher’s instructions."],
    note: "Any in-app request is a demonstration only and does not dispatch a vehicle.",
  },
  "Labour Transport Plan": {
    description: "Arrange your driver, route, backup vehicle, and hospital contacts before labour begins.",
    steps: ["Choose a primary and backup driver and save both phone numbers offline.", "Agree pickup landmarks, daytime and night routes, payment, and who will accompany you.", "Keep the hospital bag, antenatal card, and transport money ready by week 36."],
  },
  "Trusted Drivers": {
    description: "Organise driver contacts for planned hospital journeys and family travel.",
    steps: ["Record the driver’s name, phone, vehicle type, operating area, and availability.", "Agree the fare and waiting time before departure.", "Check the vehicle’s condition and use seat belts and an appropriate child restraint."],
  },
  "Fare Estimator": {
    description: "Estimate a trip budget in UGX using distance, vehicle type, timing, and waiting time.",
    steps: ["Enter the pickup and destination, then choose taxi, special hire, ride service, or ambulance.", "Include return travel, waiting, night charges, and an extra buffer for delays.", "Confirm the final fare with the provider before booking."],
    note: "Displayed fares are examples only and may change with fuel, traffic, route, and provider.",
  },
  "Car Seat Guide": {
    description: "Choose and use a child restraint based on age, size, vehicle fit, and manufacturer limits.",
    steps: ["Check the seat’s approved weight and height range and confirm it fits your vehicle.", "Install it exactly as its manual directs and keep harness straps flat and snug.", "Use rear-facing for as long as the seat allows and never place a rear-facing seat before an active airbag."],
  },
  "Emergency Contacts": {
    description: "Keep essential emergency, facility, driver, and family numbers easy to find.",
    steps: ["Save 999 and 112 alongside your maternity unit and nearest emergency facility.", "Add your driver, partner, and a nearby trusted person who can help.", "Keep a written copy in the hospital bag in case your phone battery runs out."],
  },
  "Nappy Log": {
    description: "Track wet and dirty nappies alongside feeding and changes in your baby’s routine.",
    steps: ["Record the time and whether the nappy was wet, dirty, or both.", "Note unusual colour, consistency, rash, or a clear drop in wet nappies.", "Discuss concerns with a health worker, especially when combined with poor feeding or sleepiness."],
  },
  "Weight & Height Chart": {
    description: "Keep clinic measurements together and discuss your child’s growth trend over time.",
    steps: ["Copy weight, length or height, date, and age from your child health card.", "Plot repeated measurements rather than judging one reading alone.", "Ask a health worker to interpret growth, particularly after illness or a change in feeding."],
  },
  "Milestone Journal": {
    description: "Record first smiles, words, movement, and other moments with dates and notes.",
    steps: ["Add the milestone, date, your child’s age, and a short memory or photo note.", "Include skills across communication, movement, play, and social connection.", "Tell a health worker about lost skills or persistent developmental concerns."],
  },
  "Birth Plan Builder": {
    description: "Write your preferences for labour, birth, support, pain relief, and newborn care.",
    steps: ["Add your facility, companion, communication needs, and relevant medical history.", "Discuss preferences for movement, pain relief, monitoring, and immediate baby care with your midwife.", "Include flexibility for emergencies and print a copy for your antenatal folder."],
  },
  "Baby Registry": {
    description: "Create a prioritised list of genuinely useful baby items for yourself or loved ones.",
    steps: ["Add essentials first with quantity, size, and an approximate UGX budget.", "Mark items already received to prevent duplicates.", "Share only the registry information you are comfortable making visible to others."],
  },
  "Baby Cost Calculator": {
    description: "Estimate the first-year cost of essentials using editable UGX amounts and quantities.",
    steps: ["Choose clothing, nappies, feeding, health, sleep, transport, and childcare items you actually need.", "Enter local prices and how often recurring costs occur.", "Review the one-time and monthly totals separately, then add an emergency buffer."],
    note: "The result is a planning estimate, not a quotation or financial advice.",
  },
  "Feeding Guide": {
    description: "Explore age-appropriate feeding, hunger cues, safe preparation, and common concerns.",
    steps: ["Choose your child’s age and whether they receive breast milk, formula, or family foods.", "Around six months, discuss introducing varied complementary foods while continuing milk feeds.", "Use safe water and clean preparation; seek advice for poor growth, allergies, or feeding difficulty."],
    note: "A qualified health worker should guide feeding for prematurity, illness, or growth concerns.",
  },
  "Growth Chart": {
    description: "Understand weight and length trends using measurements recorded at health visits.",
    steps: ["Enter only dated measurements from a reliable clinic record.", "Look at the direction of growth over several visits rather than a single percentile.", "Let a trained health worker interpret the chart and recommend any next steps."],
  },
  "Height Predictor": {
    description: "Explore a playful height estimate while understanding the limits of prediction.",
    steps: ["Enter the child’s age, current height, and parents’ heights if you choose an estimate.", "Read the result as a broad possibility, not a promise.", "Use clinic growth records and professional review for any genuine growth concern."],
    note: "Genetics, nutrition, health, and measurement error make exact height prediction impossible.",
  },
  "Word Games": {
    description: "Build language through simple naming, rhyming, sound, and storytelling games.",
    steps: ["Choose your child’s age and use familiar English, Luganda, or home-language words.", "Play picture naming, sound matching, action words, or finish-the-rhyme for a few minutes.", "Follow your child’s attention and keep play pressure-free; never use small unsafe objects with toddlers."],
  },
  "Open a Shop": {
    description: "Prepare your baby-product shop profile, business details, delivery area, and policies.",
    steps: ["Add your shop name, reachable +256 phone number, location, and business information.", "Describe delivery coverage, dispatch times, returns, and accepted payment arrangements.", "Complete verification before presenting your shop as approved."],
  },
  "Add Product": {
    description: "Create a clear baby-product listing with UGX price, stock, condition, and safety details.",
    steps: ["Add a specific title, category, clear photos, description, price in UGX, and available quantity.", "State size, materials, age suitability, condition, and included accessories.", "Review delivery options and publish only accurate, current information."],
  },
  Inventory: {
    description: "Manage stock levels, product status, pricing, and low-stock follow-up.",
    steps: ["Check each product’s available quantity and update stock after every sale or return.", "Set unavailable items to out of stock instead of accepting orders you cannot fulfil.", "Review low-stock products and confirm replacement cost before changing the UGX price."],
  },
  Orders: {
    description: "Manage new, confirmed, packed, dispatched, delivered, and cancelled customer orders.",
    steps: ["Open an order to verify customer details, items, quantities, total, and delivery instructions.", "Update the status only when that stage is complete and keep the customer informed.", "Resolve cancellations or returns using the published policy and retain the order record."],
  },
  "Sales Dashboard": {
    description: "Review orders, revenue, popular products, and stock signals for your shop.",
    steps: ["Choose a date range and separate confirmed sales from cancelled or unpaid orders.", "Compare UGX revenue with product and delivery costs before treating it as profit.", "Use best-selling and low-stock information to plan restocking without overcommitting cash."],
  },
  "Seller Guidelines": {
    description: "Follow safety, honesty, privacy, delivery, and customer-care standards when selling.",
    steps: ["List only safe, legal, accurately described products and never sell expired goods.", "Provide genuine condition and safety information, especially for car seats and used items.", "Protect customer details, honour agreed prices, and handle complaints and refunds promptly."],
  },
  "Our Mission": {
    description: "Learn how SMART MUM connects planning, family support, local care, and practical tools.",
    steps: ["Start with the pregnancy, child-care, health, finance, and transport needs the platform addresses.", "See why Uganda-first language, locations, currency, and emergency information matter.", "Use the available guides as education and confirm personal medical decisions with a qualified professional."],
  },
  "Meet the Team": {
    description: "Meet the people and roles behind SMART MUM’s product, content, and family support.",
    steps: ["Look for each contributor’s name, role, experience, and area of responsibility.", "Distinguish health reviewers from technology, operations, and community contributors.", "Use the contact route for corrections, partnership interest, or questions about the team."],
  },
  "Expert Reviewers": {
    description: "Understand how clinical guidance should be reviewed and kept current.",
    steps: ["Check a health guide for its reviewer’s name, professional role, and review date.", "Confirm that medical content is educational and includes clear emergency direction.", "Send corrections for outdated guidance so it can be reviewed before republication."],
  },
  Partners: {
    description: "Explore collaboration with health facilities, community groups, businesses, and parent organisations.",
    steps: ["Identify whether your organisation can support care access, education, transport, products, or community outreach.", "Share your organisation’s verified details, coverage, and proposed contribution.", "Confirm any partnership in writing before using SMART MUM branding or claiming affiliation."],
  },
  "Privacy Promise": {
    description: "Understand what personal information is used for and how to protect your family’s records.",
    steps: ["Share only information needed for your profile, saved tools, or requested support.", "Keep your password private and sign out on a shared device.", "Request correction or deletion of information through the platform’s contact route."],
  },
  "Contact Us": {
    description: "Send a support, feedback, correction, partnership, or seller enquiry.",
    steps: ["Choose the topic and explain what happened, including the page or order reference where relevant.", "Provide a safe way to reply, but never include passwords, PINs, or one-time codes.", "For medical emergencies, call 999 or 112 instead of waiting for a message reply."],
  },
}

export function getToolGuide(title: string): ToolGuide {
  return toolGuides[title] ?? {
    description: `Practical guidance for using ${title} with your family.`,
    steps: ["Read the guidance for this tool.", "Choose the details that apply to your family.", "Confirm important decisions with the relevant qualified professional or provider."],
  }
}
