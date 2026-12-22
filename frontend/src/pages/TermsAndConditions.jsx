import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const BRAND = "International Youth Club";
const SITE_DOMAIN = "internationalyouthclub.org";
const CONTACT_EMAIL = "bookings@internationalyouthclub.org";
const PHONE_DISPLAY = "+91 78279 56046";

const navGroups = [
  { id: "introduction", label: "Introduction" },
  { id: "part-a", label: "Part A — Platform Use" },
  { id: "part-b", label: "Part B — Travel Services" },
  { id: "part-c", label: "Part C — Legal Agreement" },
  { id: "quick-reference", label: "Quick Reference" },
  { id: "company-details", label: "Company Details" },
];

const parts = [
  {
    id: "part-a",
    label: "Part A",
    title: "General Platform Use & Terms of Service",
    intro:
      "This section governs your use of our website, booking channels, WhatsApp support, and related communication. It sets out the basic rules of access, expected conduct, and the conditions under which access may be restricted.",
    clauses: [
      {
        id: "clause-1",
        number: "1.",
        title: "Acceptance of Terms",
        paragraphs: [
          "By accessing our website, contacting us on WhatsApp or phone, or confirming a booking through any channel, you acknowledge that you have read and agree to these Terms. This applies whether you interact with us digitally, in person, or through an authorised agent. If you do not agree with any part of these Terms, please do not proceed with a booking.",
          "You are responsible for reviewing the details of any trip, package, or service carefully before booking. Once a booking is confirmed, you are bound by the terms stated in the booking confirmation or voucher, read together with this document.",
          "Our services are provided on an 'as is' and 'as available' basis. We may update the features of our website or services at any time without prior notice, and we do not make any warranty, express or implied, beyond what is explicitly stated in these Terms or in your booking confirmation.",
        ],
      },
      {
        id: "clause-2",
        number: "2.",
        title: "Definitions",
        definitions: [
          {
            term: "Company / we / our / us",
            text: `Refers to ${BRAND}, a travel organizer and booking facilitator operating at ${SITE_DOMAIN}.`,
          },
          {
            term: "Independent Contractor",
            text: "Refers to third-party service providers such as airlines, hotels, transport companies, visa agents, or local vendors engaged to deliver specific parts of a trip, who operate independently of us.",
          },
          {
            term: "Long-Haul Destinations",
            text: "Refers to extended or intercontinental travel locations, typically including but not limited to Europe, the United Kingdom, the United States, Canada, Japan, Australia, New Zealand, South Africa, and other similar regions.",
          },
          {
            term: "Short-Haul Destinations",
            text: "Refers to nearby or regional travel locations, typically including but not limited to India (Domestic), Nepal, Bhutan, Sri Lanka, Thailand, Singapore, Bali, Dubai, Vietnam, Malaysia, Maldives, and other similar regions.",
          },
          {
            term: "Platform",
            text: "Refers to all channels through which we offer services, including our website, WhatsApp, email, and phone communications.",
          },
          {
            term: "Services",
            text: "Means all travel-related services we offer, including group tours, customized holidays, backpacking and biking trips, flight and visa facilitation, hotel bookings, transport arrangements, and other travel assistance.",
          },
          {
            term: "Non-Refundable Services",
            text: "Refers to components such as flights, visa fees, special hotel deposits, or event tickets which, once confirmed, cannot be refunded due to supplier terms.",
          },
          {
            term: "Tour / Package",
            text: "Refers to any domestic or international trip or travel experience organized or coordinated by us.",
          },
          {
            term: "User / Client / You / Traveller",
            text: "Refers to anyone who visits our platform, communicates with our team, or books a trip with us, whether for themselves or on behalf of others.",
          },
        ],
      },
      {
        id: "clause-3",
        number: "3.",
        title: "Eligibility",
        paragraphs: [
          "By using our platform or booking with us, you confirm that you are at least 18 years of age and have the legal capacity to enter into a binding contract, or that you are a parent/legal guardian booking on behalf of a minor, or that you are otherwise authorised to book on behalf of another traveller or group. You confirm that all information you provide is accurate and given with proper consent and authority. We reserve the right to deny or restrict access to anyone who does not meet these conditions or who violates these Terms.",
        ],
      },
      {
        id: "clause-4",
        number: "4.",
        title: "Communication & Consent",
        paragraphs: [
          "By reaching out to us or booking a trip, you consent to receiving booking confirmations, payment reminders, itinerary updates, and cancellation notices via WhatsApp, SMS, email, or phone call. Please ensure the contact details you provide are accurate and accessible — we are not liable for delays or miscommunication caused by incorrect contact information.",
        ],
      },
      {
        id: "clause-5",
        number: "5.",
        title: "Permitted & Prohibited Conduct",
        paragraphs: [
          "You may use our platform to make genuine travel inquiries and bookings, communicate with our team for support, and share accurate information needed for your trip.",
        ],
        bullets: [
          "You may not submit false bookings, impersonate others, or provide fake contact details.",
          "You may not use our website or WhatsApp line for spamming, harassment, or spreading misinformation.",
          "You may not interfere with the technical functioning of our platform.",
          "You may not use our itineraries, pricing, or images for commercial or competing purposes without written permission.",
        ],
      },
      {
        id: "clause-6",
        number: "6.",
        title: "Suspension or Termination of Access",
        paragraphs: [
          "We reserve the right to suspend or terminate your access to our services, without prior notice, if you violate these Terms or applicable law, provide false or misleading information, misuse the platform, or behave in a way that harms our staff, partners, or reputation. In such cases, any future bookings may be refused and ongoing services may be cancelled without refund. This does not affect any payment obligations that accrued before termination.",
        ],
      },
    ],
  },
  {
    id: "part-b",
    label: "Part B",
    title: "Travel Service Terms & Conditions",
    intro:
      "This section covers the commercial terms of your booking — our services, the booking process, payments, modifications, cancellations, and the limits of our responsibility as an organizer.",
    clauses: [
      {
        id: "clause-7",
        number: "7.",
        title: "Scope of Services",
        paragraphs: [
          "We offer a range of curated travel services for individual and group travellers, including:",
        ],
        bullets: [
          "Group Tours — pre-designed, scheduled trips with fixed itineraries to domestic and international destinations.",
          "Customized Holidays — tailor-made travel plans based on your preferences, group size, or budget.",
          "Backpacking & Biking Trips — offbeat, adventure-centric trips for solo travellers or small groups.",
          "Visa, Flights & Local Transfers — coordination support for flight bookings, visa applications, and airport/station transfers wherever applicable.",
        ],
      },
      {
        id: "clause-8",
        number: "8.",
        title: "Booking Process",
        paragraphs: [
          "To initiate a booking, you must share your travel preferences and confirm the itinerary through our official channels. A booking is considered confirmed only once you have accepted the itinerary and package terms, the required advance payment has been received, and you have received a written booking confirmation from us. All quotes are tentative and subject to availability until full confirmation. If any confirmed service changes (flight timings, hotel, activities), we will inform you within 72 working hours of becoming aware of the change.",
          "If you are booking on behalf of other travellers, you confirm that you are authorised to do so, that you will ensure they are aware of and accept these Terms, and that we may treat you as the single point of contact for the booking.",
          "We reserve the right to accept, reject, or cancel any booking at our discretion — including after payment has been made — particularly in cases of suspected misuse or unavailability of services, subject to applicable refund conditions.",
        ],
      },
      {
        id: "clause-9",
        number: "9.",
        title: "Payment Policy",
        paragraphs: [
          "All payments must be made according to the schedule below. Payment obligations become binding upon confirmation of booking, and failure to comply may result in cancellation or forfeiture of the booking.",
        ],
        bullets: [
          "At the time of booking: 50% of the total tour cost is payable as booking advance. This amount is non-refundable and non-transferable once paid.",
          "30 days or less before departure: The remaining balance (up to 100% of the tour cost) must be paid in full. Non-refundable and non-transferable once paid.",
          "Payments can be made via UPI, net banking, bank transfer, or credit/debit card.",
          "All payments must be made only to our official company bank accounts. We do not authorise any employee or agent to accept payment into a personal account, and we are not liable for any loss arising from payments made elsewhere.",
          "Please never share OTPs, CVVs, or banking passwords with anyone claiming to represent us — report any such request to us immediately.",
        ],
      },
      {
        id: "clause-9a",
        number: "9a.",
        title: "Taxes, Non-Refundable Components & Foreign Exchange",
        paragraphs: [
          "Any increase in government taxes or levies imposed after booking will be passed on to the client, and may apply even if notified without advance notice, provided it is in line with applicable law.",
          "For international packages, the prevailing foreign exchange rate on the date of final payment applies. Any difference between the rate on the date of booking and the date of final payment will be reflected in the amount payable.",
          "Certain components — visa fees, special hotel deposits, event tickets, or activity add-ons governed by third-party terms — are non-refundable and non-transferable regardless of whether the rest of the booking qualifies for a partial refund or credit note.",
        ],
      },
      {
        id: "clause-9b",
        number: "9b.",
        title: "PAN, LRS & TCS Compliance (International Bookings)",
        paragraphs: [
          "In line with Reserve Bank of India (RBI) regulations under the Liberalised Remittance Scheme (LRS), international bookings require valid PAN details for each traveller. It is the traveller's responsibility to furnish correct PAN information at the time of booking or by the deadline we communicate. For minors, the PAN of a parent or guardian is required.",
          "By booking an international package, you confirm that your total foreign exchange usage for the financial year, including this transaction, remains within RBI-permitted limits, and that any foreign exchange purchased will be used strictly for the declared purpose of travel.",
          "In accordance with Section 206C(1G) of the Income Tax Act, 1961, Tax Collected at Source (TCS) is applicable on the purchase of overseas tour packages at the prevailing rate, over and above the base package price. We will collect this amount, deposit it with the Government of India, and issue the relevant certificate as proof of deduction. If a traveller's PAN is found invalid or unassociated with them, we reserve the right to cancel the booking in accordance with applicable law, with any refund governed by our Cancellation Policy.",
          "You agree to indemnify us against any liability, penalty, or legal consequence arising from false, incomplete, or misleading declarations related to LRS or TCS compliance, including incorrect PAN or residency information.",
        ],
      },
      {
        id: "clause-10",
        number: "10.",
        title: "Modifications & Rescheduling by the Traveller",
        paragraphs: [
          "We understand travel plans can change. Clients may request to reschedule or modify a confirmed trip subject to the following minimum notice periods:",
        ],
        bullets: [
          "Weekend trips — at least 15 days before departure.",
          "Domestic trips — at least 30 days before departure.",
          "International trips — at least 45 days before departure.",
        ],
      },
      {
        id: "clause-10a",
        number: "10a.",
        title: "Rescheduling Fee Structure",
        paragraphs: [
          "Only one complimentary reschedule is permitted per booking, within the eligible window described above. Charges beyond that are as follows:",
        ],
        bullets: [
          "Weekend trips: 15+ days before departure — free (1st reschedule only). 8–14 days before — actual vendor cost incurred. 7 days or less — treated as a cancellation (full forfeiture).",
          "Domestic trips: 30+ days before departure — free (1st reschedule only). 15–29 days before — actual vendor cost incurred. 14 days or less — treated as a cancellation (full forfeiture).",
          "International trips: 45+ days before departure — free (1st reschedule only). 30–44 days before — actual vendor cost incurred. 29 days or less — treated as a cancellation (full forfeiture).",
        ],
        closing:
          "'Actual cost incurred' refers to non-refundable components already committed to vendors — flights, hotel bookings, permits, or vendor penalties.",
      },
      {
        id: "clause-10b",
        number: "10b.",
        title: "Rescheduling Conditions",
        paragraphs: [
          "Permissible modifications include a change of travel dates for the same destination and package, a change of destination, or the addition/removal of specific services (e.g. extra nights, transfers). Any change in package inclusions is charged at the differential cost.",
        ],
        bullets: [
          "The rescheduled trip must be undertaken within 12 months of the original date.",
          "Rescheduling is not available for bookings made under non-refundable, limited-period, or promotional offers.",
          "All requests must be submitted in writing via email or WhatsApp and are valid only upon our written acknowledgment.",
          "No changes are permitted once the trip has commenced.",
          "For group tours, rescheduling to a new date may be denied if the minimum group size (see Clause 10d) is not met on that date.",
          "Rescheduled bookings are non-transferable to another individual unless expressly authorised by us in writing.",
        ],
      },
      {
        id: "clause-10c",
        number: "10c.",
        title: "Force Majeure or Medical Rescheduling",
        paragraphs: [
          "If rescheduling is necessitated by serious illness, accident, or force majeure, the client must submit valid supporting documents (e.g. medical certificate, police report). We may, at our discretion, issue a credit note for future travel use. The decision to accept or deny such a request rests solely with us.",
        ],
      },
      {
        id: "clause-10d",
        number: "10d.",
        title: "Modifications & Cancellations Initiated by Us",
        paragraphs: [
          "In rare cases, we may need to change your confirmed itinerary, inclusions, or dates due to vendor issues, political unrest, natural disasters, weather, or government/health advisories. We will notify you at the earliest opportunity and, where possible, offer a comparable alternative, credit note, or partial refund. We are not liable for indirect losses such as independently booked flights or visas affected by such changes.",
          "All our group tours require a minimum of 6 full-paying travellers to run as scheduled. If this minimum is not met, we may offer an alternate date, a different tour, or an individualised package. If you do not accept the alternative, a credit note or partial refund may be issued for the land portion of the tour, after deducting non-refundable components such as visas or flights already booked on your behalf.",
          "During the trip, the itinerary may be adjusted due to natural calamities, safety advisories, or local regulations. We will make reasonable efforts to minimise disruption and provide a comparable alternative experience. No refund or credit is offered for itinerary changes mandated by such external conditions once the tour has commenced.",
        ],
      },
      {
        id: "clause-11",
        number: "11.",
        title: "Flights & Airline Terms",
        paragraphs: [
          "We facilitate flight bookings but do not control airline policies. Full payment is required at the time of ticket issuance, after which tickets are generally non-refundable and non-transferable per the airline's fare rules; post-issuance changes may attract fare differences and amendment charges at the airline's discretion.",
          "We are not responsible for airline-initiated delays, cancellations, or baggage handling — these must be resolved directly with the airline. Any increase in government taxes, fuel surcharges, or airline-imposed charges before ticket issuance will be billed to the traveller. In-flight meals and baggage inclusions depend on the airline and fare class selected; low-cost carriers typically do not include these by default.",
        ],
      },
      {
        id: "clause-12",
        number: "12.",
        title: "Cancellation Policy & Credit Notes",
        paragraphs: [
          "All cancellations must be submitted in writing through our official channels. We do not issue cash refunds; where applicable, we will issue a credit note for the recoverable portion of the booking after deducting non-refundable components such as flights, visas, and vendor charges. Cancellation charges apply regardless of the reason — including visa rejection, no-shows, or inability to travel.",
        ],
        bullets: [
          "At the time of booking: the 50% booking advance is non-refundable and non-transferable.",
          "30 days or less before departure: 100% of the total tour cost is forfeited, or the actual vendor charges incurred, whichever is higher.",
          "Refunds, where approved, are processed back to the original account or payment instrument used at the time of booking.",
          "For international trip cancellations, credit note/refund value is calculated using the foreign exchange rate on the date of cancellation.",
        ],
      },
      {
        id: "clause-12a",
        number: "12a.",
        title: "Credit Note Terms",
        paragraphs: [
          `Where issued, credit notes are valid for 12 months from the date of issue and must be redeemed against a new ${BRAND} package within this period. Credit notes are non-refundable for cash and cannot be applied toward flights, visas, or insurance. The full value must be redeemed in a single new booking — partial use or carryover is not permitted unless we agree to it in writing. Redeemed bookings are subject to prevailing prices and availability at the time of use; if the new trip costs more than the credit note value, the balance is payable per our standard Payment Policy.`,
        ],
      },
      {
        id: "clause-13",
        number: "13.",
        title: "Travel Insurance & Medical Fitness",
        paragraphs: [
          "We strongly recommend that all travellers arrange comprehensive travel insurance covering trip cancellation, medical emergencies, evacuation, baggage loss, and delays. We do not sell travel insurance directly, and any claims must be made by you directly to your insurer — we are not liable for denied claims or losses arising from a lack of coverage.",
          "You must disclose any pre-existing medical condition or physical limitation that may affect your participation, particularly for adventure or physically demanding activities. We may request a medical fitness certificate or decline participation where a genuine safety risk exists. Non-disclosure of a relevant condition that leads to an incident during the trip releases us from liability for resulting injury, loss, or disruption.",
        ],
      },
      {
        id: "clause-14",
        number: "14.",
        title: "Travel Documents & Visas",
        paragraphs: [
          "Each traveller is solely responsible for ensuring their passport (valid for at least 6 months beyond the return date), visas, and any required health documentation are valid and compliant with the destination country's entry rules. We advise checking the relevant embassy or government website for the latest requirements. Domestic travellers must carry a valid government-issued photo ID.",
          "Where we assist with visa applications, approval remains entirely at the discretion of the concerned consulate; we cannot guarantee outcomes, and visa-related expenses are non-refundable regardless of the result. Travellers holding ECR (Emigration Check Required) passports are responsible for confirming and arranging any required OK-to-Board clearance in advance. We are not liable for denied boarding, entry refusal, or deportation arising from incomplete documentation or non-compliance with immigration rules.",
          "Travellers are expected to carefully review all documents we issue — tickets, visa letters, itineraries, vouchers — and report any errors immediately. We are not liable for losses arising from a failure to flag document issues in a timely manner.",
        ],
      },
      {
        id: "clause-15",
        number: "15.",
        title: "Adventure Activities & Safety",
        paragraphs: [
          "Some tours may include optional activities such as trekking, biking, rafting, or water sports. Participation is voluntary and at your own risk; we are not liable for injury, illness, or loss arising from such activities, whether due to natural factors, personal negligence, or third-party conduct. By choosing to participate, the traveller confirms they are physically fit to do so.",
          "Travellers must follow all safety instructions given by our staff, guides, or local operators. Reckless or non-compliant behaviour that puts the traveller or others at risk may result in immediate removal from the activity or tour without refund or liability. Clients are also responsible for complying with destination-specific health requirements such as vaccinations; we are not liable for entry refusal or missed activities due to non-compliance.",
        ],
      },
      {
        id: "clause-16",
        number: "16.",
        title: "Role as Organizer & Independent Contractors",
        paragraphs: [
          "We act solely as a travel organizer and facilitator. Flights, hotels, transport, and activities are delivered by independent third-party vendors selected in good faith based on industry reputation. We do not own, operate, or control these vendors, and we are not responsible for their acts, errors, or negligence — any resulting injury, loss, delay, or additional cost falls outside our direct liability. While we exercise care in selecting our partners, we do not guarantee the availability or flawless performance of every vendor at every destination. By booking with us, you accept that certain aspects of your trip remain outside our control.",
        ],
      },
      {
        id: "clause-17",
        number: "17.",
        title: "Accommodation",
        paragraphs: [
          "Standard hotel check-in is 3:00 PM and check-out is by 11:00 AM, unless otherwise specified. Early check-in or late check-out is subject to hotel availability and may involve extra charges payable directly to the hotel. Room type, view, and configuration may vary by destination and category, and air conditioning may not be standard in all regions (e.g. hill stations). Any damage caused to hotel property by a client must be settled directly with the hotel.",
          "Incidentals such as mini-bar, room service, city tax, or laundry are not included in the package cost and must be paid directly to the hotel. We may substitute a hotel of similar category where necessary due to overbooking or unforeseen issues, and will inform you as early as possible. Specific room requests (view, floor, bed type) are treated as preferences only and are not guaranteed — final allocation rests with the hotel at check-in.",
        ],
      },
      {
        id: "clause-18",
        number: "18.",
        title: "Transfers & Sightseeing",
        paragraphs: [
          "Transfers and sightseeing follow the confirmed itinerary and are not available on-demand or on a disposable basis. Clients are expected to be punctual — delays caused by the client may result in missed services without refund. Sightseeing and transfers are subject to disruption from weather, road closures, strikes, or mechanical issues beyond our control, and no compensation is payable in such cases.",
          "We reserve the right to cancel, modify, or reschedule activities or transport due to operational requirements or external factors, and will provide alternate arrangements where feasible. Group tour transfers are typically shared among participants; private transfers can be arranged for an additional cost, subject to availability. For certain customized tours, clients may need to arrange their own transfers — we can offer suggestions, but responsibility for timely arrival rests with the client.",
        ],
      },
      {
        id: "clause-19",
        number: "19.",
        title: "Luggage & Personal Belongings",
        paragraphs: [
          "Clients are solely responsible for the safety of their luggage and valuables throughout the trip, including during transit, hotel stays, transfers, and sightseeing. We are not liable for loss, theft, or damage to personal items, including electronics, cash, passports, or jewellery, whether on transport vehicles, at hotels, airports, or left unattended.",
          "Porterage is generally not included unless explicitly part of the package; clients should arrange this directly with the hotel or airport if needed. Airline baggage allowances, delays, misrouting, and damage are governed entirely by the respective airline's policy, and any claims must be raised directly with them. We advise labelling luggage clearly and avoiding valuables in checked baggage.",
        ],
      },
      {
        id: "clause-20",
        number: "20.",
        title: "Force Majeure",
        paragraphs: [
          "We are not liable for any failure, delay, or change to your trip caused by circumstances beyond our reasonable control, including natural disasters (earthquakes, floods, landslides), epidemics or pandemics, strikes, riots, war or civil unrest, government regulations or border closures, and technical or transport failures. In such events, we may reschedule, modify, or cancel part or all of the itinerary; any refund or credit note will follow the Cancellation Policy above and depend on what our own vendors are able to recover for us. No additional compensation is payable for disruption caused by force majeure.",
        ],
      },
    ],
  },
  {
    id: "part-c",
    label: "Part C",
    title: "Legal Relationship & User Agreement",
    intro:
      "This section sets out your obligations as a traveller, our limitation of liability, how disputes are resolved, and other legal terms governing our relationship.",
    clauses: [
      {
        id: "clause-21",
        number: "21.",
        title: "Code of Conduct During Travel",
        paragraphs: [
          `${BRAND} is not liable for any instance of verbal or physical harassment occurring within or outside the group; personal conduct, including intimate behaviour, is entirely at the discretion and responsibility of the individuals involved, and any consequences rest solely with them.`,
          "All travellers are expected to be respectful and considerate toward fellow travellers, guides, vendors, and local residents, and to comply with local laws, customs, and safety instructions issued by our representatives or local authorities. We maintain a zero-tolerance policy toward misconduct or disturbance directed at trip captains, co-travellers, vendors, or residents — a client engaging in such behaviour may be removed from the trip at their own expense, with no refund and no liability on our part for onward travel arrangements.",
          `${BRAND} neither encourages nor provides illegal drugs or narcotics. Should a client choose to engage in substance use, they do so entirely at their own risk, and we bear no liability for any legal or personal consequence that follows.`,
          "Clients are responsible for the upkeep of accommodation provided and must avoid damage to furniture, property, or the surrounding environment. Any damage caused is the client's financial responsibility and may be recovered directly or adjusted against future credit.",
        ],
      },
      {
        id: "clause-22",
        number: "22.",
        title: "Limitation of Liability",
        paragraphs: [
          "We act as a travel organizer facilitating arrangements through independent third-party providers. While we take care in selecting our partners, we do not own or control airlines, hotels, or transport operators, and we are not liable for their acts, omissions, or negligence, or for delays, cancellations, or itinerary changes outside our direct control.",
          "We are not liable for missed transfers, activities, or itinerary elements resulting from a client's own delay or negligence, and no refund is given in such cases. Similarly, we are not responsible for accidents, medical expenses, or mishaps during the trip — clients are strongly advised to arrange comprehensive travel insurance at their own cost. Where a trip is terminated due to a client's own conduct, any additional cost of return or alternative travel is borne entirely by the client.",
          "In all cases, our liability is limited to the amount paid by the client for the specific portion of services we directly organized. We are not liable for indirect, incidental, or consequential losses.",
        ],
      },
      {
        id: "clause-23",
        number: "23.",
        title: "Indemnification",
        paragraphs: [
          `By booking with us, you agree to indemnify and hold harmless ${BRAND}, its directors, employees, and representatives from any claims, losses, damages, or costs (including legal fees) arising from your breach of these Terms, misrepresentation, misconduct, negligence, or any action that causes harm to another person, property, or service provider during the trip, including claims arising from documentation failures or non-compliance with destination-specific rules. This obligation survives the completion of your trip.`,
        ],
      },
      {
        id: "clause-24",
        number: "24.",
        title: "Grievance Redressal & Escalation",
        paragraphs: [
          "If you experience any issue before, during, or after your trip, please contact our Customer Success team through our official channels — email, WhatsApp, or phone during business hours. We aim to acknowledge and respond to grievances within 48 business hours.",
          "If your concern requires further attention or a financial decision (such as a refund or credit note), it will be escalated internally to a senior team member with visibility into your booking, and reviewed on a case-by-case basis in line with our policies and vendor terms.",
          "To assist in resolution, please retain your booking confirmation, payment records, and any related correspondence. We encourage clients to raise grievances within 15 days of trip completion for the most effective investigation and resolution.",
        ],
      },
      {
        id: "clause-25",
        number: "25.",
        title: "Governing Law, Dispute Resolution & Jurisdiction",
        paragraphs: [
          "These Terms are governed by the laws of India, without regard to conflict-of-law provisions. In the event of any dispute, controversy, or claim, both parties will first attempt to resolve the matter through good-faith discussion and mutual negotiation.",
          "If the matter remains unresolved for 30 days from the start of that discussion, either party may pursue arbitration under the Arbitration and Conciliation Act, 1996. The arbitration shall be conducted in English, with the seat of arbitration at New Delhi, India, and the arbitrator's decision shall be final and binding on both parties.",
          "Subject to the above, all disputes are subject to the exclusive jurisdiction of the competent courts at New Delhi, India.",
        ],
      },
      {
        id: "clause-26",
        number: "26.",
        title: "Intellectual Property",
        paragraphs: [
          `All content on our platform — including itineraries, logos, branding, design elements, website layout, marketing materials, images, videos, pricing formats, and written content — is the property of ${BRAND} or its licensors.`,
          `Any photos or videos created during a trip by our content creators or by clients are also our property and may be used by ${BRAND} for promotional purposes across media platforms. Such content may not be used commercially by clients or third parties without our prior written permission. Reproduction, copying, modification, or commercial use of our content or materials without written consent is strictly prohibited. The inclusion of any third-party names, trademarks, or logos on our platform is purely descriptive and does not imply endorsement.`,
        ],
      },
      {
        id: "clause-27",
        number: "27.",
        title: "Third-Party Links",
        paragraphs: [
          "Our website may link to third-party sites. We do not control or endorse their content, services, or accuracy, and accessing them is entirely at your own discretion and risk. We are not liable for any loss arising from information hosted on or accessed through such external links.",
        ],
      },
      {
        id: "clause-28",
        number: "28.",
        title: "Amendment of Terms",
        paragraphs: [
          "We may update these Terms at any time without prior notice. The latest version will always be available on our website, and continued use of our services after an update constitutes acceptance of the revised Terms. We encourage you to review this page periodically.",
        ],
      },
      {
        id: "clause-29",
        number: "29.",
        title: "Entire Agreement & Severability",
        paragraphs: [
          `These Terms constitute the entire agreement between you and ${BRAND} regarding your booking, superseding any prior discussions or representations, whether oral or written. If any provision is found unlawful, void, or unenforceable under applicable law, that provision shall be deemed severable, and the remaining Terms shall continue in full force and effect as if the unenforceable portion had never formed part of them.`,
        ],
      },
    ],
  },
];

const quickReference = [
  {
    title: "Booking & Payment",
    points: [
      "Full payment of the trip cost must be completed before departure; pending payments may result in cancellation.",
      "A valid government-issued ID is mandatory for boarding — no exceptions.",
      "Bookings are non-transferable; only the names confirmed at the time of booking may travel.",
      "Passports for international travel must be valid for at least six (6) months from the date of travel.",
      "No refund is given for trip inclusions not availed by the client.",
    ],
  },
  {
    title: "On Tour",
    points: [
      "Travellers must report to the pickup point at least 30 minutes before scheduled departure.",
      "Air conditioning may be switched off in the hills or at the driver's discretion on unsafe routes.",
      "Drinking and smoking are strictly prohibited during the tour.",
      `${BRAND} is not responsible for money borrowed or lent between clients.`,
    ],
  },
  {
    title: "Health & Safety",
    points: [
      "Travellers must be in reasonable physical condition for any demanding activities on the itinerary.",
      "Evacuation costs arising from injury or illness are borne by the traveller.",
      "The itinerary may be altered due to weather, road conditions, or participant ability, at our discretion.",
    ],
  },
];

export default function TermsAndConditions() {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <main className="bg-white text-neutral-900">
      {/* Subtle header band */}
      <header className="border-b border-neutral-200/80 bg-neutral-50/80">
        <div className="mx-auto max-w-[1160px] px-5 pb-12 pt-8 sm:px-8 sm:pb-14 sm:pt-10 lg:px-10 lg:pb-16 lg:pt-12">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back
          </button>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
            Terms &amp; Info
          </p>
          <h1
            className="mt-2 font-extrabold leading-[1.08] tracking-tight text-neutral-950"
            style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.25rem)" }}
          >
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-neutral-500">Last updated: August 2026</p>
        </div>
      </header>

      {/* Main editorial layout */}
      <section className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[230px_1fr] lg:gap-20">
          {/* Quiet sticky navigation index on desktop */}
          <aside className="hidden lg:block">
            <nav
              aria-label="Terms and conditions sections"
              className="no-scrollbar sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                On this page
              </p>
              <ul className="mt-4 space-y-3 border-l border-neutral-200 pl-4">
                {navGroups.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block text-[14px] leading-snug text-neutral-500 transition-colors hover:text-brand-700 focus-visible:text-brand-700 focus-visible:outline-none"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-neutral-200/80 pt-5">
                <p className="text-xs leading-relaxed text-neutral-500">
                  Have a question about these terms?
                </p>
                <Link
                  to="/contact-us"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors hover:text-brand-800"
                >
                  Contact us
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </aside>

          {/* Reading column */}
          <div className="max-w-[70ch]">
            {/* Introduction */}
            <section id="introduction" className="scroll-mt-28">
              <h2 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                Introduction
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.78] text-neutral-600 sm:text-[16px]">
                <p>
                  {BRAND} (operating at {SITE_DOMAIN}) is a travel organizer offering curated group
                  tours, customized holidays, backpacking and biking trips, and travel-related
                  services across India and international destinations. These Terms &amp;
                  Conditions (&apos;Terms&apos;) explain how our services work, what you can expect
                  from us, and what we expect from you in return.
                </p>
                <p>
                  By making a booking, visiting our website, or communicating with us through any
                  channel (WhatsApp, email, phone, or in person), you agree to be bound by these
                  Terms, which are divided into three parts: Part A covers general use of our
                  platform, Part B covers the commercial terms of your travel booking, and Part C
                  covers the legal relationship between you and us.
                </p>
                <p>
                  {BRAND} acts as a travel organizer and booking facilitator, working with
                  independent third-party partners such as airlines, hotels, transport operators,
                  and local vendors. While we coordinate your trip end-to-end, the services
                  themselves are delivered by these independent partners, and certain matters
                  therefore remain outside our direct control.
                </p>
                <p>
                  Please read this document carefully before confirming a booking. These Terms
                  constitute a binding agreement between you and {BRAND}, governed by the laws of
                  India.
                </p>
              </div>
            </section>

            {/* Parts A, B, and C */}
            {parts.map((part) => (
              <section
                key={part.id}
                id={part.id}
                className="mt-14 scroll-mt-28 border-t border-neutral-200 pt-12 sm:mt-16 sm:pt-14"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
                  {part.label}
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-[26px]">
                  {part.title}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.72] text-neutral-500 sm:text-[15.5px]">
                  {part.intro}
                </p>

                <div className="mt-10 space-y-10">
                  {part.clauses.map((clause, idx) => (
                    <div
                      key={clause.id}
                      id={clause.id}
                      className={`scroll-mt-28 ${
                        idx > 0 ? "border-t border-neutral-200/70 pt-9" : ""
                      }`}
                    >
                      <h3 className="flex items-baseline gap-2.5 text-lg font-bold tracking-tight text-neutral-950 sm:text-[20px]">
                        <span className="shrink-0 tabular-nums text-brand-600">
                          {clause.number}
                        </span>
                        <span>{clause.title}</span>
                      </h3>

                      {clause.paragraphs && (
                        <div className="mt-3.5 space-y-3.5 text-[15.5px] leading-[1.78] text-neutral-600 sm:text-[16px]">
                          {clause.paragraphs.map((text, pIdx) => (
                            <p key={pIdx}>{text}</p>
                          ))}
                        </div>
                      )}

                      {clause.definitions && (
                        <dl className="mt-4 space-y-4 text-[15px] leading-[1.72] text-neutral-600 sm:text-[15.5px]">
                          {clause.definitions.map((item) => (
                            <div key={item.term}>
                              <dt className="font-semibold text-neutral-900">
                                &lsquo;{item.term}&rsquo;
                              </dt>
                              <dd className="mt-0.5">{item.text}</dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      {clause.bullets && (
                        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.72] text-neutral-600 marker:text-brand-600 sm:text-[16px]">
                          {clause.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      )}

                      {clause.closing && (
                        <p className="mt-4 text-[15px] leading-[1.72] text-neutral-500 sm:text-[15.5px]">
                          {clause.closing}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}

            {/* Quick Reference */}
            <section
              id="quick-reference"
              className="mt-14 scroll-mt-28 border-t border-neutral-200 pt-12 sm:mt-16 sm:pt-14"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
                Summary
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-[26px]">
                Quick Reference
              </h2>

              <div className="mt-8 space-y-5">
                {quickReference.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-6"
                  >
                    <h3 className="text-base font-bold tracking-tight text-neutral-950 sm:text-[17px]">
                      {group.title}
                    </h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-neutral-600 marker:text-brand-600">
                      {group.points.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Company Details & Contact */}
            <section
              id="company-details"
              className="mt-14 scroll-mt-28 border-t border-neutral-200 pt-12 sm:mt-16 sm:pt-14"
            >
              <h2 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                Company Details &amp; Contact
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.78] text-neutral-600">
                {BRAND} ({SITE_DOMAIN})
              </p>

              <dl className="mt-5 space-y-3 text-[15px] leading-[1.7] text-neutral-600 sm:text-[15.5px]">
                <div>
                  <dt className="inline font-semibold text-neutral-900">Registered Office: </dt>
                  <dd className="inline">
                    F 12/1, Third Floor, L/S, Malviya Nagar, New Delhi – 110017
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-neutral-900">Corporate Office: </dt>
                  <dd className="inline">
                    Plot No. 2A, Kh. No. 294, First Floor, Kehar Singh Estate, Lane No. 2, Westend
                    Marg, Near Saket Metro Station, Saidulajab, New Delhi – 110030
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-neutral-900">Business Hours: </dt>
                  <dd className="inline">Monday – Saturday, 11:00 AM – 7:00 PM. Sunday: Closed.</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-neutral-900">Contact: </dt>
                  <dd className="inline">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-medium text-brand-700 underline decoration-brand-200 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    {" · "}
                    <a
                      href="tel:+917827956046"
                      className="font-medium text-neutral-800 tabular-nums transition-colors hover:text-brand-700"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>
              </dl>
            </section>

            {/* Quiet closing link */}
            <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-neutral-200/80 pt-8 sm:flex-row sm:items-center">
              <p className="text-sm text-neutral-500">
                Need clarification on anything in these Terms?
              </p>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 transition-colors hover:text-brand-700"
              >
                Get in touch
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
