export type ToolExtra = {
  prepare: string
  tip: string
}

export const toolExtras: Record<string, ToolExtra> = {
  "Due Date Calculator": { prepare: "The first day of your last period, your usual cycle length, and any due date already given at clinic.", tip: "A due date is a planning window, not a promise that labour will begin on that exact day." },
  "Pregnancy Week Tracker": { prepare: "Your clinician-confirmed due date and the dates of upcoming antenatal appointments.", tip: "Save one question each week so your next clinic conversation stays focused." },
  "Antenatal Visit Planner": { prepare: "Your antenatal card, previous results, current medicines, and the facility’s appointment details.", tip: "Arrange transport before the appointment day and allow extra time for tests or queues." },
  "Kick Counter": { prepare: "A quiet moment, your phone or notebook, and knowledge of your baby’s normal active times.", tip: "Your baby’s own pattern matters more than comparisons with another pregnancy." },
  "Weight Gain Guide": { prepare: "Clinic-recorded weights, your pregnancy week, and any nutrition advice already received.", tip: "Bring concerns about nausea, food access, or rapid changes to your midwife rather than self-treating." },
  "Hospital Bag Checklist": { prepare: "Your facility’s supply list, expected birth date, weather needs, and transport arrangement.", tip: "Use separate small bags for labour and the postnatal stay so essentials are easy to reach." },
  "Baby Growth Timeline": { prepare: "Your child’s date of birth, prematurity details if relevant, and recent clinic observations.", tip: "Celebrate progress while remembering that healthy children reach milestones at different times." },
  "Feeding Tracker": { prepare: "Feed times, feeding method, and any guidance from your midwife or nutrition worker.", tip: "A short note about feeding cues can be more useful than trying to create a rigid timetable." },
  "Sleep Log": { prepare: "Nap and night-sleep times plus any changes in feeding, illness, or routine.", tip: "Look for patterns over several days instead of judging one difficult night." },
  "Immunisation Schedule": { prepare: "Your child health card and the dates or doses recorded by the health facility.", tip: "A missed visit usually needs a catch-up plan from the clinic, not a restarted schedule." },
  "Care Checklist": { prepare: "Your child’s daily routine, prescribed instructions, and the tasks shared with other caregivers.", tip: "Keep the checklist short enough to use on busy days and review it as your child grows." },
  Lullabies: { prepare: "A quiet, dim space and one or two familiar songs your family enjoys.", tip: "Repeating the same gentle song can become a reassuring rest-time cue." },
  "Baby Names Finder": { prepare: "Preferred languages, meanings, family traditions, and any names you already like.", tip: "Check initials and the full name aloud before making the final decision." },
  "Name Meaning Search": { prepare: "The exact family spelling and any known language, clan, or birth-story connection.", tip: "A spelling can change pronunciation and meaning, so confirm both with knowledgeable relatives." },
  "Clan Name Guide": { prepare: "Family and clan background from both parents and the names of elders who can advise.", tip: "Record who explained the tradition so the story can be passed on accurately." },
  "Twin Names": { prepare: "Each baby’s birth order where known, family customs, and preferred meanings.", tip: "Choose names that work together while allowing each child an individual identity." },
  "Favourites List": { prepare: "Your current name ideas and the exact spellings you want to compare.", tip: "A short list of three to five names is usually easier to discuss than dozens of options." },
  "Name Popularity": { prepare: "A name or meaning you like and the community whose usage you want to consider.", tip: "Choose a name for its meaning and fit, not simply because it is common or rare." },
  "Tele-medicine": { prepare: "A charged phone, private space, symptom timeline, medicine list, and recent readings.", tip: "Write down the advice and confirm who to contact if symptoms change after the call." },
  "Temperature Tracker": { prepare: "A working thermometer, the measurement method, reading times, and related symptoms.", tip: "Clean and store the thermometer according to its instructions after each use." },
  "Symptom Guide": { prepare: "When symptoms began, what has changed, current medicines, allergies, and recent fluid intake.", tip: "Take clear notes to the clinician, but never delay urgent care to complete the guide." },
  "Medicine Reminder": { prepare: "The original prescription or label and the prescriber’s exact dose and timing instructions.", tip: "Use one marked dose record for the household to prevent accidental repeat doses." },
  "Hospital Mapping": { prepare: "Your location, the service needed, and any referral or facility preference from your clinician.", tip: "Save the facility number offline and confirm the correct branch before travelling." },
  "First Aid Basics": { prepare: "A safe environment, a phone for emergency help, and any available clean first-aid supplies.", tip: "Protect yourself first and avoid giving food or drink to someone with reduced consciousness." },
  "Family Calendar": { prepare: "Upcoming appointments, work schedules, school dates, and each caregiver’s responsibilities.", tip: "A ten-minute weekly review can prevent missed visits and duplicated tasks." },
  "Chore Planner": { prepare: "A realistic list of daily and weekly tasks plus each person’s available time.", tip: "Include invisible work such as planning and appointments when dividing responsibilities." },
  "Sibling Preparation": { prepare: "Your older child’s age, routine, questions, and favourite books or play activities.", tip: "Acknowledge difficult feelings without punishment and praise safe, gentle behaviour." },
  "Partner Checklist": { prepare: "Expected dates, household responsibilities, financial plans, and available family support.", tip: "Agree a backup person for transport, childcare, and night support." },
  "Community Groups": { prepare: "Your preferred language, location, availability, and the kind of support you want.", tip: "Avoid posting your child’s full identity, medical records, or home location publicly." },
  "Mental Wellbeing Check-in": { prepare: "A quiet moment and an honest view of recent mood, sleep, worry, and available support.", tip: "Asking for help early is a strength; you do not need to reach crisis point first." },
  "Product Catalogue": { prepare: "The item type, size, quantity, budget, and delivery location you need.", tip: "Read the full description and returns policy before treating an item as suitable." },
  Wishlist: { prepare: "Your priority items, preferred sizes, quantities, and a realistic spending limit.", tip: "Review the list after baby arrives; some planned purchases may no longer be necessary." },
  "Price Compare": { prepare: "Comparable pack sizes, product specifications, delivery fees, and current seller prices.", tip: "A slightly higher price may offer better value when quantity, durability, or returns are better." },
  "Newborn Essentials List": { prepare: "Your birth facility’s list, climate, feeding plans, laundry arrangements, and budget.", tip: "Start with safe basics and add items after you understand your baby’s actual needs." },
  "Seller Directory": { prepare: "Your product category, delivery area, preferred timing, and questions about returns.", tip: "Use traceable payment methods and keep a written record of the agreed order." },
  "Order Tracker": { prepare: "Your order reference, seller contact, delivery address, and payment or order receipt.", tip: "Check the package at handover where possible and report problems immediately." },
  "Baby Budget Planner": { prepare: "Take-home income, existing commitments, current prices, and expected one-time purchases.", tip: "Plan essentials first and leave a small buffer for health or transport surprises." },
  "Delivery Cost Estimator": { prepare: "A current facility estimate, referral information, transport fares, and supply costs.", tip: "Ask specifically what is excluded from a delivery package before relying on its quoted total." },
  "Savings Goals": { prepare: "The target amount, amount already saved, deadline, and realistic income rhythm.", tip: "Automatic small deposits after payday can be easier to sustain than occasional large deposits." },
  "School Fees Planner": { prepare: "The school’s current fee structure, term dates, and all additional requirements.", tip: "Start with the next term’s total, then work backwards to a monthly amount." },
  "Monthly Expense Tracker": { prepare: "Recent receipts, mobile-money records, cash purchases, and your budget categories.", tip: "Record small cash purchases too; they often explain an unexpected monthly gap." },
  "SACCO & Mobile Money Tips": { prepare: "The provider’s registration details, fees, withdrawal rules, and your savings purpose.", tip: "Keep account recovery details private and verify every unexpected request through an official contact." },
  "Maternity Centres": { prepare: "Your location, pregnancy needs, referral plan, and questions about services and costs.", tip: "Ask where emergency surgery and newborn referral happen if the centre cannot provide them onsite." },
  "24-hour Emergency": { prepare: "Your exact location, nearest landmark, patient condition, and a reachable phone number.", tip: "Send someone to direct the vehicle if the entrance or road is difficult to find." },
  "Children’s Clinics": { prepare: "Your child health card, symptom notes, medicine list, and the service required.", tip: "Call before a long journey to confirm that the relevant clinician or service is available." },
  "Pharmacies Nearby": { prepare: "The prescription, allergy information, current medicines, and the patient’s age.", tip: "Check expiry dates, packaging, and storage instructions before leaving the pharmacy." },
  Directions: { prepare: "The confirmed address, a recognisable landmark, departure time, and a backup route.", tip: "Allow extra time for rain, traffic, roadworks, and finding the correct facility entrance." },
  "Request Ambulance": { prepare: "Exact pickup details, patient condition, callback number, and someone able to meet the vehicle.", tip: "Do not move a seriously injured person unless their current location is unsafe." },
  "Labour Transport Plan": { prepare: "Primary and backup drivers, facility contacts, routes, fares, and your hospital bag.", tip: "Practise the pickup instructions with someone who may answer your phone if you cannot." },
  "Trusted Drivers": { prepare: "Driver contacts, vehicle details, availability, pickup point, and an agreed fare.", tip: "Keep a second option and never depend on a driver who cannot be reached at night." },
  "Fare Estimator": { prepare: "Route, vehicle type, passenger count, likely waiting time, and current provider quotes.", tip: "Ask whether the quoted amount is one-way, return, per person, or for the whole vehicle." },
  "Car Seat Guide": { prepare: "Your child’s height and weight, vehicle manual, and the restraint’s instruction booklet.", tip: "Second-hand seats need a known history, complete parts, labels, and no visible damage." },
  "Emergency Contacts": { prepare: "Facility, driver, partner, neighbour, and emergency numbers checked for accuracy.", tip: "Review the list each month and keep an offline copy with your hospital documents." },
  "Nappy Log": { prepare: "Nappy change times, whether wet or dirty, and any related feeding or skin changes.", tip: "Use fragrance-free gentle cleaning and discuss persistent or broken skin with a health worker." },
  "Weight & Height Chart": { prepare: "Dated clinic measurements, your child’s age, and prematurity information where relevant.", tip: "Use the same units throughout and never compare children using weight alone." },
  "Milestone Journal": { prepare: "The date, your child’s age, and a short description of what you observed.", tip: "Short notes and ordinary moments often become the most meaningful family memories." },
  "Birth Plan Builder": { prepare: "Your medical history, facility guidance, support person, and questions for your midwife.", tip: "Use preferences rather than rigid demands so the plan can adapt to safe clinical care." },
  "Baby Registry": { prepare: "A prioritised essentials list, sizes, quantities, and approximate local prices.", tip: "Include affordable options and avoid sharing your home address publicly." },
  "Baby Cost Calculator": { prepare: "Current local prices, quantities, purchase timing, and which costs repeat monthly.", tip: "Recalculate after major purchases so your remaining budget stays realistic." },
  "Feeding Guide": { prepare: "Your child’s age, feeding history, health-card notes, and any allergies or concerns.", tip: "Introduce new foods gradually and learn which textures and portion sizes suit your child’s stage." },
  "Growth Chart": { prepare: "Reliable dated clinic measurements and your child health card.", tip: "A consistent trend interpreted by a health worker is more useful than online comparisons." },
  "Height Predictor": { prepare: "Accurate current measurements and parents’ heights if using a family-based estimate.", tip: "Treat the activity as fun and never change diet or supplements because of a prediction." },
  "Word Games": { prepare: "A few familiar objects or picture books and five relaxed minutes together.", tip: "Repeat favourite words and give your child time to respond in sounds, gestures, or words." },
  "Open a Shop": { prepare: "Business name, verified contact details, operating location, delivery coverage, and policies.", tip: "Clear dispatch and returns information builds more trust than exaggerated promotional claims." },
  "Add Product": { prepare: "Accurate product details, original photos, current stock, price, and delivery options.", tip: "Show flaws honestly on used items and include size or age guidance in every listing." },
  Inventory: { prepare: "Your product list, current physical stock, reserved quantities, and replacement costs.", tip: "Reconcile the recorded quantity with actual stock at the end of each selling day." },
  Orders: { prepare: "Order references, customer details, product availability, and delivery instructions.", tip: "Confirm availability before accepting payment and keep every status change dated." },
  "Sales Dashboard": { prepare: "A chosen date range and accurate orders, cancellations, costs, and stock records.", tip: "Revenue is not profit; include product, packaging, delivery, and transaction costs." },
  "Seller Guidelines": { prepare: "Your current listings, safety documents, returns policy, and customer-service process.", tip: "Remove a product immediately when you discover a safety or accuracy problem." },
  "Our Mission": { prepare: "The family need you want help with, from pregnancy and care to money or transport.", tip: "Start with one small tool or guide and return whenever your family’s needs change." },
  "Meet the Team": { prepare: "The topic you want to ask about and the contributor role best placed to respond.", tip: "Clinical questions belong with qualified reviewers, while technical issues belong with product support." },
  "Expert Reviewers": { prepare: "The guide title, publication or review date, and any specific statement you want checked.", tip: "Use the most recently reviewed version and report conflicting or unclear advice." },
  Partners: { prepare: "Verified organisation details, your coverage area, and a specific collaboration proposal.", tip: "Define safeguarding, privacy, responsibilities, and referral routes before launching joint work." },
  "Privacy Promise": { prepare: "Your account details and any specific information you want corrected, exported, or removed.", tip: "Use a unique password and avoid entering family records on a device you do not trust." },
  "Contact Us": { prepare: "The relevant page, order or booking reference, a clear description, and your reply details.", tip: "Remove medical documents, identity numbers, and other sensitive details unless support specifically needs them." },
}

export function getToolExtras(title: string): ToolExtra {
  return toolExtras[title] ?? {
    prepare: "The details and questions relevant to your family’s current situation.",
    tip: "Start with one small next step and ask a qualified professional when you need personalised advice.",
  }
}

export function getToolImageQuery(title: string): string {
  if (/ambulance|transport|driver|fare|car seat|directions|emergency contacts/i.test(title)) return "ambulance emergency road"
  if (/hospital|maternity|clinic|pharmac|tele-medicine|temperature|symptom|medicine|first aid|24-hour/i.test(title)) return "hospital maternity doctor newborn"
  if (/shop|seller|inventory|orders|sales dashboard/i.test(title)) return "African woman market vendor small business"
  if (/product|wishlist|price compare|essentials|registry/i.test(title)) return "nursery baby products clothes"
  if (/budget|cost|saving|fees|expense|SACCO|wallet/i.test(title)) return "African father family budget"
  if (/pregnan|antenatal|kick|weight gain|hospital bag|birth plan|delivery/i.test(title)) return "pregnant African woman"
  if (/family|chore|sibling|partner|community|team|partners|mission/i.test(title)) return "African family happy together"
  return "African mother holding newborn baby"
}
