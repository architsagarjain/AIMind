import type { ArticleAnswer } from '@/types';

/**
 * The short answer that opens each article: the question a person would type
 * or ask an AI assistant, answered in a few sentences that stand on their own,
 * with the facts worth quoting under it.
 *
 * Search engines lift passages like this into results and AI assistants cite
 * them, so every article needs one (lib/article-standards.ts stops the build
 * without it). Rules: state only what the article itself says, name the
 * subject instead of "it" or "this", and keep figures with their date.
 */
export const answers: Record<string, ArticleAnswer> = {
  'push-and-absorb-framework': {
    question: 'What is the Push and Absorb framework?',
    answer:
      'Push and Absorb is a decision framework by Archit Sagar Jain for handling change. It asks one question first: do I hold the lever? If yes, you run Push: define, trace, commit, measure. If no, you run Absorb: classify, trace back, choose, watch. If partly, you split the situation and run one on each half.',
    points: [
      'Four channels carry knock-on effects: capacity, incentive, expectation and response.',
      'Every change starts with a written stop rule: the result that will make you reverse it.',
      'Slow, permanent change is the most dangerous kind, because no single day feels like a crisis.',
    ],
  },
  'ev-cab-fleet-unit-economics-tier-2-india': {
    question: 'How does an electric cab fleet make money in India?',
    answer:
      'An owned electric cab fleet makes money through utilisation, the share of the day each car spends carrying riders, because financing, insurance and upkeep cost the same whether a car moves or not. At ZenCabs in Jammu, raising utilisation from 40% to 75% took revenue per car to ₹83K a month across 40 cars.',
    points: [
      '10,000+ rides a month at an average of ₹331 make about ₹33L in monthly GMV, a ₹4 Cr annualised run-rate.',
      'Focusing on the top 6 demand zones cut user cancellations from 200 to 80 a day.',
      'An owned fleet is also a financing structure, as the end of BluSmart’s service in April 2025 showed.',
    ],
  },
  'indian-wedding-industry-breakdown': {
    question: 'How does the Indian wedding market work?',
    answer:
      'The Indian wedding market is very large, very seasonal and almost free of repeat customers. CAIT estimated ₹6.5 lakh crore of spending on about 46 lakh weddings in the 2025 season. Most families buy once per child, so a wedding business has to earn its money on the first sale and grow through referral.',
    points: [
      'By CAIT’s 2024 estimate, weddings of ₹15 lakh or less were about 83% of weddings and 58% of spending.',
      'Weddings of ₹50 lakh and above were about 2% of the count and at least 13% of the money.',
      'At Shaadi Mangalam, pricing, sales and website fixes raised conversion from 1.4% to 4%.',
    ],
  },
  'construction-equipment-rental-india': {
    question: 'How does construction equipment rental work in India?',
    answer:
      'Most construction equipment in India is rented from small private and regional owners, usually over the phone. Off-Highway Research puts about two thirds of equipment sales into the rental channel, with no large national chain. A marketplace has to beat a known phone number on verified availability, known prices and trusted operators.',
    points: [
      'ICEMA reported 1,40,191 machines sold in FY25, up 3% on FY24.',
      'The backhoe loader is the best seller: 53,133 units, about 38% of the total.',
      'Contractors and owners need separate messages and funnels. At Equip9 that raised lead conversion 40%.',
    ],
  },
  'indian-restaurant-economics': {
    question: 'How can an Indian restaurant grow faster than its market?',
    answer:
      'An Indian restaurant grows faster than its market mainly by earning more from the seats it already has: faster table turns at peak hours and a higher average bill through menu design. Three restaurants I worked with grew revenue 30%, about 7% a month, on menu reengineering and table turnaround.',
    points: [
      'NRAI values Indian food services at ₹5,69,487 crore in FY24, growing about 8.1% a year to FY28.',
      'NRAI describes delivery app commissions of 20% to 30% of order value as unviable.',
      'A 40-seat restaurant that goes from two dinner turns to two and a half serves 20 more covers a night.',
    ],
  },
  'india-ev-adoption-two-three-wheelers': {
    question: 'Why are electric three-wheelers more popular than electric cars in India?',
    answer:
      'Electric three-wheelers lead in India because they work all day. An electric vehicle costs more to buy and less to run, so the saving pays back only over enough kilometres. Commercial three-wheelers cover that distance quickly, and private cars often do not. In FY25, 57.3% of three-wheelers sold were electric, against 6.1% of two-wheelers.',
    points: [
      'Electric cars were a small single-digit share of car sales in FY25.',
      'PM E-DRIVE has an outlay of ₹10,900 crore, and electric cars get no demand incentive under it.',
      'The two- and three-wheeler incentive halved from ₹5,000 to ₹2,500 per kWh in FY26.',
    ],
  },
  'quick-commerce-india-economics': {
    question: 'Is quick commerce profitable in India?',
    answer:
      'Quick commerce in India is only just profitable, and only at very high order density. Blinkit reported adjusted EBITDA of ₹37 crore on ₹14,386 crore of net order value in the March 2026 quarter, a margin of about 0.26%. Its rival Zepto reported a net loss of ₹3,367 crore in FY25.',
    points: [
      'Blinkit’s margin works out to roughly ₹1.35 of adjusted EBITDA per order.',
      'Its 2,243 dark stores averaged roughly 1,350 orders a day each.',
      'A dark store’s costs are mostly fixed, so profit depends on orders per store.',
    ],
  },
  'religious-tourism-india-economy': {
    question: 'How big is religious tourism in India?',
    answer:
      'Religious tourism is one of India’s largest travel markets. Ayodhya alone drew 16.44 crore visitors in 2024 and 29.95 crore in 2025, by the Uttar Pradesh tourism department’s count, and Vaishno Devi drew 94.8 lakh pilgrims in 2024. Most of the spending goes to small local operators such as taxi drivers, guest houses and dhabas.',
    points: [
      'India recorded about 250 crore domestic tourist visits in 2023, a large part of them religious.',
      'Vaishno Devi averages about 26,000 pilgrims a day.',
      'Slow shifts such as direct trains to Katra are a bigger risk to local transport than one bad season.',
    ],
  },
  'ai-in-internal-audit': {
    question: 'How is AI used in internal audit?',
    answer:
      'AI in internal audit takes hours out of repetitive, document heavy work: reading policies, comparing them with practice, building control matrices, sampling transactions and drafting findings. Scoping and judgement stay with the auditor. At PwC India, a tool I co-built saved 10,000+ hours across 200+ consultants and reached 50% adoption in six months.',
    points: [
      'In a 2024 study, about half of audit leaders were implementing generative AI, but only about 26% of auditors used it in audit work.',
      'Training on live engagements drove adoption more than any feature did.',
      'Every output has to trace back to evidence before auditors will trust it.',
    ],
  },
  'weekly-operating-review-kpi-cadence': {
    question: 'How do you run a weekly operating review?',
    answer:
      'Run a weekly operating review in about an hour, on the same day, with the same one-page sheet. Put one top metric above the numbers that drive it, give each number an owner and a threshold, and discuss only what is off track. Every red item leaves the room with a cause, an action, an owner and a date.',
    points: [
      'While this review ran at ZenCabs, driver-side cancellations fell from 40% to 6% and utilisation rose from 40% to 75%.',
      'Add guardrail metrics, so a team cannot hit its target in a way that hurts the business.',
      'Keep a standing slot for numbers that get slightly worse every week.',
    ],
  },
  'sizing-cab-market-tier-2-city': {
    question: 'How do you size a city’s cab market bottom-up?',
    answer:
      'Split demand into pools you can count from public data, assume what share of each pool would book and how often, and run low, base and high cases. For Jammu, residents, airport passengers and Vaishno Devi pilgrims add up to a base case of about 2.27 lakh app-booked cab trips a month.',
    points: [
      'The range runs from about 80,000 to 4.5 lakh trips a month, and most of it comes from how often residents book.',
      'At ZenCabs’ ₹331 average order value, the base case is about ₹7.5 Cr of fares a month.',
      'Serving 10% of the base case would need roughly 90 cars at 250 rides per car a month.',
    ],
  },
  'pricing-services-business-playbook': {
    question: 'How should a services business change its prices?',
    answer:
      'Change prices in a small, bounded test first: one segment, one channel or one time of day. Watch an early number such as daily bookings, and write down beforehand the result that would make you reverse the change. Open the sales conversation with what the customer gets, so a discount stops being the first move.',
    points: [
      'A price change reaches every sale at once, where a campaign reaches only the people who see it.',
      'At Shaadi Mangalam, restructured pricing and sales took conversion from 1.4% to 4%, and monthly revenue grew from ₹2L to ₹8L.',
      'Fix conversion before paying for more leads.',
    ],
  },
  'where-margin-leaks-indian-companies': {
    question: 'Where do Indian companies usually lose margin?',
    answer:
      'Indian companies most often lose margin in approval queues, purchases made outside negotiated contracts, contracts renewed without repricing, rushed hiring, idle capacity between projects, and processes that run differently from their documents. Decision rights are usually the cheapest fix. On PwC India engagements, new approval matrices cut decision turnaround by 30%+.',
    points: [
      'The work behind this article delivered ₹6+ Cr in annual client cost savings.',
      'At MCCS Infra, matching headcount to the project pipeline saved ₹2 Cr and halved cost per hire.',
      'Put a yearly rupee figure on every finding, or it will not get prioritised.',
    ],
  },
  'tier-2-india-investment-thesis': {
    question: 'Why invest in tier-2 India?',
    answer:
      'Tier-2 India is worth investing in because demand has moved online faster than supply. People there still book rides, wedding vendors and machines through a phone call to someone they know. A business that organises local supply and turns up reliably can beat that relationship, and the slow work of building supply protects it from later rivals.',
    points: [
      'The best fits combine fragmented local supply with frequent or high-value demand: mobility, home services, equipment rental, weddings and local logistics.',
      'Reliability beats price: in a small market, a ride that shows up is worth more than a cheaper one that might not.',
      'Be careful with models that need metro density or large borrowed capital.',
    ],
  },
  'applied-ai-indian-businesses-thesis': {
    question: 'Where does applied AI create the most value in Indian businesses?',
    answer:
      'Applied AI pays in India where hours are the cost and one workflow can be measured before and after: professional services, marketing and sales operations, dispatch and coordination in fragmented sectors, and customer support in Indian languages. The hard part is adoption, so the companies worth backing are the ones that get their tool used.',
    points: [
      'In Deloitte’s 2026 survey, 40% of Indian respondents reported significant or full use of AI, against about 28% globally.',
      'An audit AI tool at PwC India saved 10,000+ hours and reached 50% adoption through training on live work.',
      'AI workflow agents at Equip9 halved content production turnaround.',
    ],
  },
  'marketplace-metrics-due-diligence': {
    question: 'What are the most important marketplace metrics?',
    answer:
      'The marketplace metrics that matter most are completion rate, active supply and its utilisation, repeat usage by monthly cohort, take rate, and contribution per transaction without discounts. Downloads, sign-ups and headline GMV are the easiest numbers to inflate, so ask what sits underneath them.',
    points: [
      'Start with the side that is harder to recruit. In ride-hailing that is drivers.',
      'Ask for the months either side of any annualised run-rate.',
      'If the company owns its supply, check who legally owns the assets and who lent against them.',
    ],
  },
  'indian-startup-funding-2025': {
    question: 'How much did Indian startups raise in 2025?',
    answer:
      'Indian tech startups raised $10.5 billion in 2025, down 17% from $12.7 billion in 2024, according to Tracxn. The whole decline came from late-stage rounds, which fell 26% to $5.5 billion. Early-stage funding rose 7% to $3.9 billion, a sign that investors now want proof of unit economics earlier.',
    points: [
      'Enterprise applications raised the most, about $2.6 billion, followed by fintech at $2.4 billion.',
      'AI funding grew fastest, up about 58% to around $1.22 billion.',
      'The year saw 42 IPOs, 136 acquisitions and 5 new unicorns.',
    ],
  },
  'open-networks-mobility-namma-yatri': {
    question: 'Why did open networks work in mobility first?',
    answer:
      'Open networks worked in mobility first because a ride is a simple transaction, and drivers gain the most when the commission goes, so they join without a subsidy. Retail needs catalogues, stock, payments and returns to work across many apps. ONDC mobility grew 47% between October 2024 and February 2025 while its retail orders fell.',
    points: [
      'Namma Yatri passed 100 million zero-commission rides in 2025, nearly 85 million of them in Bengaluru.',
      'It says it enabled more than ₹1,600 crore of earnings for over 6 lakh drivers, about ₹160 a ride.',
      'ONDC retail orders fell from 6.5 million to 4.6 million once incentives were capped.',
    ],
  },
  'zero-commission-shift-push-and-absorb': {
    question: 'What does zero commission mean for ride-hailing in India?',
    answer:
      'Zero commission means drivers pay the platform a flat fee and keep the fare. Rapido started it for cabs in December 2023, Uber followed for autos in February 2025 and Ola launched it nationally in June 2025. Drivers gained, the platforms swapped a percentage for a subscription, and owned fleets now have to offer drivers something better.',
    points: [
      'For Rapido the change was a push. For Uber and Ola it was a slow, permanent force to absorb.',
      'Once drivers keep the whole fare, a large commission is very hard to bring back.',
      'An owned fleet’s answer is a car the driver does not have to buy and steady bookings.',
    ],
  },
  'building-an-ai-clone-of-myself': {
    question: 'What does it take to build a reliable AI clone of yourself?',
    answer:
      'A reliable AI clone needs verified facts to answer from and a plan for every failure. Mine may only state figures in its knowledge base, and it runs on free models with automatic fallback between them. Getting one good answer was quick. Handling leaked reasoning, slow models and cut-off replies took nearly all the work.',
    points: [
      'A second model starts after 4 seconds, and the first clean answer wins.',
      'The first 80 characters of each reply are checked before a visitor sees them.',
      'If every model fails, the clone gives a pre-written answer and says so.',
    ],
  },
  'leaving-big-4-for-a-startup': {
    question: 'Is it a good idea to leave Big 4 consulting for a startup?',
    answer:
      'Leave Big 4 consulting for a startup if you want to own an outcome instead of advising on one. Consulting teaches rigour, sizing and structure, and those carry over. What you give up is structure, certainty and a big brand. I moved from PwC India to ZenCabs after fifteen months for that ownership.',
    points: [
      'Sizing, structuring vague problems, decision rights and leadership reporting all carried over.',
      'I had to unlearn waiting for complete data and treating a recommendation as the finish line.',
      'Feedback went from months on an engagement to days in a weekly review.',
    ],
  },
  'running-an-agency-in-college': {
    question: 'Can you run a business while in college in India?',
    answer:
      'Yes. I started Cairros, a consulting and marketing agency, in my second year at Symbiosis in Pune and scaled it to seven-figure annual revenue in two years while finishing in the top 10% of my batch. With no brand behind it, every engagement had to produce results good enough to win the next one.',
    points: [
      'Diagnose before prescribing: the problem a client arrives with is rarely the real constraint.',
      'Three restaurant clients grew revenue 30%, about 7% a month, from menu and table-turnaround work.',
      'Go deep in one sector first. A reputation there opens the next one.',
    ],
  },
  'reliability-as-growth-strategy': {
    question: 'Why is reliability a growth strategy?',
    answer:
      'Reliability is a growth strategy because every failure sends a customer back to the alternative they already know, and no discount fixes that. At ZenCabs, driver-side cancellations fell from 40% to 6%, and 27% of users became monthly active riders. It is underfunded because its effect shows up in retention weeks later.',
    points: [
      'Define a failure in the customer’s terms and measure its rate every week, split by cause.',
      'Give each cause one owner and a standard procedure.',
      'Discounts teach customers to wait. Reliability teaches them to stop checking alternatives.',
    ],
  },
  'upi-payments-india-economics': {
    question: 'Who makes money from UPI?',
    answer:
      'Almost nobody makes money from UPI payments directly, because most carry no merchant fee. The big UPI apps earn from what they sell alongside payments: lending, soundboxes and point-of-sale devices, insurance and distribution. UPI processed 228.3 billion payments worth ₹299.7 lakh crore in 2025, so payments became a cheap way to win customers.',
    points: [
      'Volume grew 29% and value 20% in 2025, so the average payment is shrinking.',
      'The average UPI payment was about ₹1,313, across about 62.5 crore payments a day.',
      'For a small merchant, UPI also creates the transaction record a lender needs.',
    ],
  },
  'india-logistics-cost-gdp': {
    question: 'What is India’s logistics cost as a share of GDP?',
    answer:
      'India’s logistics cost was 7.97% of GDP in FY24, or ₹24.01 lakh crore, according to an NCAER study for the government’s DPIIT. That is close to the US at 8.8% and Germany at 8%. The widely quoted 13% to 14% figure was not measured this way and is out of date.',
    points: [
      'The study surveyed more than 500 industry users and 3,000 service providers.',
      'Heavy, low-value goods such as cement, sand and steel still pay far more than the average.',
      'The opportunity now sits in empty return trips, waiting time and fragmented truck ownership.',
    ],
  },
  'global-capability-centres-india': {
    question: 'How many global capability centres are there in India?',
    answer:
      'India has 2,117 global capability centres (GCCs) employing about 2.36 million people, by Zinnov and nasscom’s FY26 count. They are the Indian arms of multinational companies. They began with processing and support, and many now run product, analytics, risk, strategy and AI work for their parent companies.',
    points: [
      'The number of GCCs has grown 32% since FY21.',
      'About 506 of the Forbes Global 2000 companies run operations from India.',
      'GCCs compete with startups and consulting firms for the same strategy and operations people.',
    ],
  },
  'bike-taxis-india-regulation': {
    question: 'Are bike taxis legal in Karnataka?',
    answer:
      'Bike taxis can operate in Karnataka again, subject to registration. A single bench of the Karnataka High Court stopped them from 16 June 2025. In January 2026 a division bench lifted the ban and asked operators to apply to register two-wheelers as transport vehicles. The case shows how fast a rule can remove a product.',
    points: [
      'The ban hit Rapido, Uber and Ola at once, and some moved riders to parcel delivery.',
      'A bike taxi is the cheapest motorised way to move one person through a congested city.',
      'Founders should know the legal basis of every product and plan for a regional ban.',
    ],
  },
  'ev-charging-infrastructure-india': {
    question: 'How many public EV charging stations are there in India?',
    answer:
      'India had about 29,300 public EV charging stations by August 2025, up from 5,151 in December 2022, run by 83 charge point operators according to the Ministry of Power. For fleets, the count matters less than location: commercial vehicles charge where they rest, at depots, drivers’ homes and stands between shifts.',
    points: [
      'The network grew more than fivefold in under three years.',
      'PM E-DRIVE set aside ₹2,000 crore for public charging.',
      'A charger is a fixed asset, so one in the wrong place stays idle and loses money.',
    ],
  },
  'byjus-lessons-for-investors': {
    question: 'What can investors learn from the collapse of Byju’s?',
    answer:
      'Byju’s shows what happens when a temporary surge is funded as if it were permanent. Its valuation went from about $22 billion in 2022 to about $225 million at a 2024 rights issue, and it was admitted to insolvency proceedings in July 2024. Late accounts, senior departures and heavy debt were the signs to check.',
    points: [
      'The turning point was a $1.2 billion US term loan raised in 2021.',
      'Lenders accused the company of moving about $533 million of the loan beyond their reach.',
      'None of the warning signs proves wrongdoing alone. Together they are a pattern.',
    ],
  },
  'investment-memo-blinkit-public-data': {
    question: 'What should an investment memo include?',
    answer:
      'A good investment memo describes the business in one sentence, then gives the main numbers, why now, what has to be true, the risks, and what would make you walk away. This worked example applies that format to Blinkit using public figures only. It is an exercise in the format and not investment advice.',
    points: [
      'Tie every claim to a number and its period.',
      'Blinkit earned about ₹1.35 of adjusted EBITDA per order in the March 2026 quarter.',
      'Write the walk-away conditions before the next results arrive.',
    ],
  },
  'voice-of-customer-loops-retention': {
    question: 'How do you build a voice-of-customer loop?',
    answer:
      'Build a voice-of-customer loop in five steps: collect feedback at the moments something goes wrong, tag each item with one cause from a short list, count the causes every week, give each top cause an owner and a fix, and tell customers what changed. It is a loop only if the feedback reaches a decision.',
    points: [
      'At ZenCabs, feedback loops and retention plays turned 27% of users into 8,100 monthly active riders.',
      'Collect from drivers and vendors too, because they see problems customers never do.',
      'Keep the cause list short enough that everyone tags the same way.',
    ],
  },
  'one-page-monthly-update': {
    question: 'What should a monthly investor update include?',
    answer:
      'A monthly update should fit on one page and cover seven things: a one-line headline, numbers against plan, what went wrong, what went well, decisions needed, specific asks and next month’s changes. Put the bad news before the good, with its cause and the fix, and keep the same layout every month.',
    points: [
      'Show five or six numbers with this month, last month and plan side by side.',
      'A decision with a recommendation and a deadline gets a response. A report gets filed.',
      'Leave out activity lists and any number with nothing to compare it to.',
    ],
  },
  'numbers-i-can-defend': {
    question: 'How can you tell if metrics on a CV are credible?',
    answer:
      'Ask where each number comes from, how it was measured and what it was compared against. Someone who did the work answers at once and usually adds the caveat themselves. On this site, figures about my work come from one verified file, industry figures carry a source, and derived numbers show their working.',
    points: [
      'A run-rate should come with the months behind it.',
      'If a detail cannot be confirmed, say less.',
      'The AI clone on this site is held to the same rule and may only state figures in its knowledge base.',
    ],
  },
  'ai-personal-agents-trust': {
    question: 'Can you trust an AI personal agent with your accounts?',
    answer:
      'Trust an AI personal agent only as far as you can check it. Ask what it can access, what it can do without approval, whether you can see what it did, and whether you can stop it at once. Start with drafts and reminders, add sending later, and keep approval on for anything that costs money.',
    points: [
      'AI personal agents have cut my admin work by at least 40%.',
      'Email access deserves extra caution, because an inbox can reset the passwords to many other accounts.',
      'A friendly mascot can make granting access feel smaller than it is.',
    ],
  },
};
