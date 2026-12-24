import type { Article } from '@/types';

/**
 * Sector breakdowns: how an industry works, told from inside a business in it.
 *
 * House rules for everything in content/articles (see README):
 * - Figures about Archit's own work come only from content/projects.ts and
 *   content/resume.ts, the same verified source the AI clone reads.
 * - Figures about an industry carry a linked source in the article's
 *   Sources section. Derived numbers show their working.
 * - No dashes, no not-X-but-Y contrasts, no one-line closers, no bold labels.
 */

export const evCabEconomics: Article = {
  slug: 'ev-cab-fleet-unit-economics-tier-2-india',
  title: 'Electric cabs in a tier-2 city: the unit economics from inside one',
  seoTitle: 'EV Cab Fleet Unit Economics in Tier-2 India',
  description:
    'Electric cab fleet economics in a tier-2 Indian city from ZenCabs operating numbers, plus what BluSmart and zero-commission apps changed for the sector.',
  excerpt: `Forty cars, 10,000+ rides a month and a ₹4 Cr run-rate in six months. How an owned electric fleet makes money in Jammu, and what the last two years of Indian ride-hailing mean for the model.`,
  category: 'Sector Breakdown',
  keywords: [
    'EV cab unit economics',
    'electric taxi fleet India',
    'ride-hailing tier 2 cities',
    'fleet utilisation',
    'BluSmart',
    'zero commission ride hailing',
    'ZenCabs',
  ],
  published: '2026-09-25',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `Since January I have been Head of Strategy & Growth on the founding team at ZenCabs, an all-electric cab fleet and ride-hailing app in Jammu founded by Aayush Chopra. Jammu was never a priority city for the national aggregators, so riders booked cabs over the phone and argued about fares, and drivers had no dependable flow of work. ZenCabs was built to fill that gap.`,
    },
    {
      type: 'p',
      text: `This piece walks through how the model works in numbers. Everything about ZenCabs comes from our own reporting. Everything about the wider sector is linked to its source at the end.`,
    },

    { type: 'h2', text: 'What are the unit economics of an electric cab fleet?' },
    {
      type: 'table',
      head: ['Metric', 'Where it stands'],
      rows: [
        ['Users after six months', '30,000+'],
        ['Monthly active riders', '8,100, which is 27% of users'],
        ['Rides per month', '10,000+'],
        ['Average order value', '₹331'],
        ['Monthly GMV', '₹33L+'],
        ['Fleet', '0 to 40 cars in three months, 10+ added a month'],
        ['Revenue per car', '₹83K a month'],
        ['Fleet utilisation', 'From 40% to 75%'],
        ['Driver-side cancellations', 'From 40% to 6%'],
        ['User cancellations', 'From 200 to 80 a day'],
        ['Marketing spend', 'About 10% of revenue'],
        ['Annualised run-rate', '₹4 Cr'],
      ],
    },
    {
      type: 'p',
      text: `The figures reconcile, which is the first thing I would check in anyone else's deck. 10,000 rides at ₹331 comes to about ₹33L a month, the monthly GMV. Forty cars at ₹83K each comes to the same ₹33L, so revenue per car here means the gross value of the rides that car carried. ₹33L a month times twelve is the ₹4 Cr run-rate.`,
    },
    {
      type: 'p',
      text: `Per car, 10,000 rides across 40 cars is 250 rides a month. That is about eight rides a day, worth roughly ₹2,700 in fares.`,
    },

    { type: 'h2', text: 'Why utilisation decides whether a cab fleet makes money' },
    {
      type: 'p',
      text: `An owned fleet has costs that barely change with how much the cars move. Financing, insurance, parking and upkeep arrive every month. Revenue only arrives when a car is carrying someone. The distance between those two lines depends on the share of the day each car spends earning.`,
    },
    {
      type: 'p',
      text: `When utilisation rose from 40% to 75%, the same 40 cars could earn close to twice as much, because 75 is nearly 1.9 times 40. I could not have bought that with a marketing budget. With supply already stretched, more riders at 40% utilisation would only have produced more requests with no car to send.`,
    },
    {
      type: 'p',
      text: `So utilisation became the top number, with everything else underneath it: driver hours on the road, requests by hour and area, completed rides and the empty time between trips. We tracked 15+ KPIs in a weekly review with the founder, and every discussion had to connect back to utilisation. I have written up [how that weekly review ran](/articles/weekly-operating-review-kpi-cadence) separately.`,
    },
    { type: 'h3', text: 'Fewer zones, more revenue' },
    {
      type: 'p',
      text: `The largest single move was on the map. Ride data showed cars being sent to far-off pickup areas where a trip earned little and the drive out cost a lot of empty time, which also drove cancellations. I found the top 6 demand zones and phased out the far-off ones over two months. Utilisation went from 40% to 75%, revenue per car reached ₹83K a month, and user cancellations fell 60%, from 200 to 80 a day. Serving every request had felt like growth. It was lowering yield.`,
    },
    { type: 'h3', text: 'The 5 pm problem' },
    {
      type: 'p',
      text: `We were losing evening rides with enough cars on the fleet. The hourly data showed why: driver shifts were ending between 5 and 8 pm, just as demand peaked. Moving 5 driver shifts two hours later added 200+ rides a month at no extra cost. Enough supply at the wrong hours behaves exactly like too little supply.`,
    },

    { type: 'h2', text: 'Two cancellation numbers, two different fixes' },
    {
      type: 'p',
      text: `ZenCabs tracks cancellations from each side, and the two moved for different reasons. Driver-side cancellations were at 40%: four in every ten rides a driver accepted, the driver then cancelled. In a city where the fallback is a phone call to a driver you already know, a rider let down twice goes back to making that call.`,
    },
    {
      type: 'p',
      text: `We brought driver-side cancellations down to 6%, which is 94% ride completion, with 10+ standard operating procedures across driver onboarding and dispatch, checked every week in the review. User cancellations, the rides riders gave up on, fell from 200 to 80 a day for a different reason: the zone refocus meant fewer long waits for a car coming from far away. Retention followed both. 27% of users became monthly active riders, 8,100 people who now use the service as a habit.`,
    },

    { type: 'h2', text: 'Supply comes first, and it is slow to build' },
    {
      type: 'p',
      text: `In a city with no good alternative, riders are cheap to find and drivers are hard to find. We designed recruitment, training and incentives for driver partners from scratch and onboarded 43 of them, while the fleet grew from 0 to 40 cars in three months, 10+ a month, backed by a market sizing and expansion case for the city. Growth stayed lean: we reached 30,000+ users with marketing at about 10% of revenue.`,
    },
    {
      type: 'p',
      text: `Keeping drivers mattered as much as finding them. Lower-performing drivers were earning too little, which hurt motivation and retention, so I redesigned the incentive cost structure. Revenue from the bottom 55% of drivers rose 70%.`,
    },
    {
      type: 'p',
      text: `Every car that arrives before there are drivers to run it pulls utilisation down. Any expansion plan in this model has to be paced by the supply of trained drivers, whatever demand looks like.`,
    },

    { type: 'h2', text: 'What the rest of Indian ride-hailing changed' },
    {
      type: 'p',
      text: `Two things happened in the sector between 2023 and 2025 that anyone building or backing a fleet now has to price in.`,
    },
    { type: 'h3', text: 'Commission is turning into a subscription' },
    {
      type: 'p',
      text: `Rapido moved its cab drivers to a zero-commission subscription in December 2023 and extended it to autos in February 2024, charging a flat daily fee in place of a cut of each fare. Uber followed for autos in February 2025 and said it did so to avoid being at a competitive disadvantage. Ola launched a pan-India version in June 2025, with passes at ₹67 a day covering autos, bikes and cabs.`,
    },
    {
      type: 'p',
      text: `An aggregator now lets a driver keep close to the whole fare, and an owned fleet recruits from the same pool of drivers. What a fleet can offer in return is a car the driver does not have to buy and a steady flow of bookings, and the second only holds while utilisation stays high. The subscription shift raised the bar that an owned fleet's driver economics have to clear.`,
    },
    { type: 'h3', text: 'BluSmart showed that a fleet is also a financing structure' },
    {
      type: 'p',
      text: `BluSmart was India's first all-electric ride-hailing platform and ran its own fleet in Delhi-NCR, Mumbai and Bengaluru. It stopped taking bookings in April 2025 after SEBI's interim order of 15 April alleged that its founders had diverted ₹262 crore of loans raised to buy 6,400 electric vehicles. Most of BluSmart's cars were owned by Gensol Engineering, a listed company run by the same founders, and BluSmart later filed for insolvency.`,
    },
    {
      type: 'p',
      text: `SEBI's allegations were about the use of borrowed money, and they took down a working transport service with them. The broader point for the sector is that an owned electric fleet is a financing structure as much as a mobility business. The cars are bought with debt, utilisation services the debt, and whoever owns the vehicles controls the company. Diligence on a fleet business has to cover the lenders and the legal owner of every car, alongside the ride metrics.`,
    },

    { type: 'h2', text: 'How a tier-2 city behaves differently' },
    {
      type: 'p',
      text: `Jammu is small next to Delhi or Bengaluru, and size cuts both ways. There are fewer competitors and a real gap to fill, which is why reliability wins over price here: a cab that turns up is worth more to a rider than a discount on one that might not. A smaller city also has fewer rides per square kilometre, so cars spend longer driving empty between trips, and utilisation has to be won through dispatch and demand planning.`,
    },
    {
      type: 'p',
      text: `The region shapes demand too. ZenCabs offers airport transfers and trips to Katra, the base town for the Vaishno Devi pilgrimage, alongside city rides. A long trip like that raises the value of a single booking and takes a car out of the city for hours, which the dispatch plan has to allow for.`,
    },

    { type: 'h2', text: 'What to ask an electric fleet operator' },
    {
      type: 'ul',
      items: [
        'Utilisation by hour of the day, and how it has moved month on month.',
        'Revenue per car against the monthly cost of financing that car.',
        'Cancellations split by cause: no car nearby, driver declined, rider cancelled.',
        'The share of rides that come from repeat riders.',
        'How many drivers are still active 90 days after onboarding.',
        'Who legally owns the vehicles, and on what terms.',
      ],
    },
    {
      type: 'p',
      text: `The same lens works on marketplaces generally. I wrote a longer list of [the metrics I trust and the ones that flatter](/articles/marketplace-metrics-due-diligence) for anyone evaluating one.`,
    },

    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[Business Standard: BluSmart halts cab bookings amid Gensol crisis (April 2025)](https://www.business-standard.com/industry/news/electric-ride-hailing-co-blusmart-halts-cab-bookings-amid-gensol-crisis-125041601190_1.html)',
        '[YourStory: BluSmart files for insolvency (July 2025)](https://yourstory.com/2025/07/blusmart-insolvency-corporate-governance-challenges-nclt-gensol)',
        '[Wikipedia: BluSmart](https://en.wikipedia.org/wiki/BluSmart)',
        '[Inc42: Uber follows Rapido with a zero-commission model for auto drivers](https://inc42.com/buzz/exclusive-uber-follows-rapido-rolls-out-zero-commission-model-for-auto-drivers/)',
        '[YourStory: Ola rolls out zero-commission rides pan-India (June 2025)](https://yourstory.com/2025/06/ola-rolls-0-commission-rides-pan-india-rapido-uber)',
        '[ZenCabs](https://zencabs.in/)',
      ],
    },
  ],
  faq: [
    {
      q: 'How does an electric cab fleet make money in India?',
      a: 'An owned fleet earns the fare from each ride and carries the fixed costs of its cars, such as financing, insurance, parking and upkeep. Profit depends on utilisation, the share of time each car spends carrying riders. At ZenCabs, raising utilisation from 40% to 75% took revenue per car to ₹83K a month.',
    },
    {
      q: 'What happened to BluSmart?',
      a: 'BluSmart stopped taking bookings in April 2025 after a SEBI interim order alleged that its founders diverted ₹262 crore of loans meant for 6,400 electric vehicles. Most of its cars were owned by Gensol Engineering, which the same founders ran. BluSmart later filed for insolvency.',
    },
    {
      q: 'What is the zero-commission model in ride-hailing?',
      a: 'Drivers pay the platform a flat daily or monthly subscription and keep the fare, where before they paid a percentage of each ride. Rapido introduced it for cabs in December 2023, Uber adopted it for autos in February 2025, and Ola rolled it out nationally in June 2025.',
    },
    {
      q: 'How much revenue does an electric cab make a month?',
      a: 'At ZenCabs in Jammu, revenue per car reached ₹83K a month across 40 cars, after utilisation rose from 40% to 75%. That is revenue before financing, insurance, upkeep and driver incentives.',
    },
  ],
};

export const weddingIndustry: Article = {
  slug: 'indian-wedding-industry-breakdown',
  title: 'The Indian wedding economy: enormous spend, one-time buyers and leaky funnels',
  seoTitle: 'Indian Wedding Industry Breakdown: Size, Segments, Funnels',
  description:
    'How big the Indian wedding industry is, how spending splits by budget, why families rarely buy twice, and what makes a wedding or matrimony funnel convert.',
  excerpt: `India spends around ₹6 lakh crore on weddings in a single season, and almost none of those customers will buy again. That one fact explains why most wedding businesses get growth wrong.`,
  category: 'Sector Breakdown',
  keywords: [
    'Indian wedding industry',
    'wedding market size India',
    'matrimony platform growth',
    'CAIT wedding season',
    'wedding lead conversion',
    'Shaadi Mangalam',
  ],
  published: '2026-09-25',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `Since April I have been a growth and business strategy consultant for Shaadi Mangalam, a matrimony platform, working with the founder across product, UX, the website, service design, marketing and branding. We built the full conversion funnel: monthly revenue quadrupled from ₹2L to ₹8L, monthly leads tripled from 1,000 to 3,000, and conversion rose from 1.4% to 4%.`,
    },
    {
      type: 'p',
      text: `Matchmaking is the first purchase in a family's wedding journey, and it shares the economics of everything that follows. Working inside it changed how I read the whole category. This is the market as the public numbers describe it, and the structural facts that should decide how a wedding or matrimony business grows.`,
    },

    { type: 'h2', text: 'How big is the Indian wedding market?' },
    {
      type: 'p',
      text: `The Confederation of All India Traders (CAIT) estimates that the 2025 wedding season will see about 46 lakh weddings and ₹6.5 lakh crore of spending. Its estimate for the 2024 season was 48 lakh weddings and close to ₹6 lakh crore, up 41% on the ₹4.25 lakh crore it recorded for 35 lakh weddings in 2023. A Jefferies report put the Indian wedding industry at about $130 billion a year, second only to food and grocery among consumption categories.`,
    },
    {
      type: 'p',
      text: `These are estimates from a trade body and a broker, built on spending surveys, and the season totals rise and fall with the number of auspicious dates in the calendar. They are still the best public view of scale, and they agree on its shape: very large and very seasonal.`,
    },

    { type: 'h2', text: 'How is wedding spending split by budget?' },
    {
      type: 'p',
      text: `CAIT's 2024 estimate also split weddings by budget. For anyone building a business, that split says more than the headline.`,
    },
    {
      type: 'table',
      head: ['Spend per wedding', 'Weddings (2024 estimate)', 'Implied spend'],
      rows: [
        ['₹3 lakh', '10 lakh', '₹30,000 crore'],
        ['₹6 lakh', '10 lakh', '₹60,000 crore'],
        ['₹10 lakh', '10 lakh', '₹1 lakh crore'],
        ['₹15 lakh', '10 lakh', '₹1.5 lakh crore'],
        ['₹25 lakh', '7 lakh', '₹1.75 lakh crore'],
        ['₹50 lakh', '50,000', '₹25,000 crore'],
        ['₹1 crore or more', '50,000', '₹50,000 crore or more'],
      ],
      caption: 'Wedding counts and budgets from CAIT. The implied spend column is my multiplication; it totals about ₹5.9 lakh crore, consistent with the headline estimate.',
    },
    {
      type: 'p',
      text: `Weddings of ₹15 lakh or less are 40 of the 48 lakh, about 83% of the count, and carry roughly ₹3.4 lakh crore, or 58% of the spend. The 7 lakh weddings at ₹25 lakh add about 30%. The top one lakh weddings, at ₹50 lakh and above, are 2% of the count and at least 13% of the money.`,
    },
    {
      type: 'p',
      text: `That makes the category two markets sharing a name. The mass middle is most of the volume and over half the money, bought by families comparing prices across many local vendors. The premium end is a small number of weddings with planners, destination venues and large budgets. A business that tries to serve both with one brand, one price list and one sales script tends to convert neither well.`,
    },

    { type: 'h2', text: 'Why is growth hard for wedding businesses?' },
    { type: 'h3', text: 'Customers almost never come back' },
    {
      type: 'p',
      text: `Most families buy wedding services, and a matrimony package, once per child. There is no repeat purchase to spread acquisition cost over, so the economics of a lead have to work on the first sale. The repeat business that exists comes through referral, when a family that had a good experience recommends the business to the next one. Referral is the only retention a wedding business really has, which makes the quality of delivery part of the acquisition strategy.`,
    },
    { type: 'h3', text: 'Demand arrives in waves' },
    {
      type: 'p',
      text: `Spending bunches around auspicious dates, and CAIT counted 18 of them in Delhi's 2024 season. Enquiries spike in the weeks before those windows and thin out between them, so sales capacity that is right in one month is wrong in the next. Lead handling has to be planned against the calendar, with the fastest response in the run-up to peak dates, because a family that does not hear back books someone else.`,
    },
    { type: 'h3', text: 'Trust decides the sale' },
    {
      type: 'p',
      text: `The purchase is large, emotional and very public, and the buyer is often a family committee. Reviews, photographs of past work and a clear price range all lower the risk the family feels. Hidden pricing raises it: when a price is only revealed on a call, the call has to rebuild trust from nothing before it can sell.`,
    },

    { type: 'h2', text: 'What changed the numbers at Shaadi Mangalam' },
    {
      type: 'p',
      text: `The brief I was handed was more leads. The funnel converted 1.4% of them, so tripling volume at that rate would have tripled the waste as well. We worked on conversion and volume together.`,
    },
    {
      type: 'p',
      text: `Pricing came first. We restructured it so the sales conversation starts from the value a family is getting, and a discount is no longer the opening move. Then the website and the service journey, which we ran as a product with a backlog. We shipped more than 100 product and UX fixes across sprints and measured each one.`,
    },
    {
      type: 'p',
      text: `Monthly leads went from 1,000 to 3,000 and conversion from 1.4% to 4%. Measured from lead to paying customer, that is about 120 a month against roughly 14 before, around eight times as many. Monthly revenue grew 4x, from ₹2L to ₹8L at 26% a month, which is less than the rise in customers because average package sizes came down as conversion widened. More families bought, and more of them started with a smaller package.`,
    },

    { type: 'h2', text: 'What I would look for in a wedding or matrimony business' },
    {
      type: 'ul',
      items: [
        'Conversion from lead to paying customer, split by budget band or package.',
        'Response time to a new enquiry during peak weeks.',
        'The share of customers who arrive through referral.',
        'Revenue by month, to see how deep the off-season falls.',
        'Whether prices are published or only given on a call.',
      ],
    },
    {
      type: 'p',
      text: `The pattern of a big, fragmented, trust-driven market outside the metros shows up in other sectors too. I have written about it as [an investment thesis for tier-2 India](/articles/tier-2-india-investment-thesis).`,
    },

    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[CAIT: Wedding season 2025 to generate ₹6.5 lakh crore from 46 lakh weddings](https://cait.in/wedding-season-2025-to-generate-%E2%82%B96-5-lakh-crore-business-from-46-lakh-weddings-across-india-cait-delhi-alone-to-witness-%E2%82%B91-8-lakh-crore-trade-from-4-8-lakh-weddings-indian/)',
        '[The Tribune: Wedding season business expected to surge 41% to ₹6 lakh crore, CAIT (2024)](https://www.tribuneindia.com/news/business/wedding-season-business-expected-to-surge-41-per-cent-to-rs-6-lakh-crore-confederation-of-all-india-traders)',
        '[IBTimes India: CAIT 2024 estimate and budget breakdown](https://www.ibtimes.co.in/indias-wedding-season-biz-expected-surge-41-pc-rs-6-lakh-crore-cait-874246)',
        '[WION: Jefferies on the $130 billion wedding industry](https://www.wionews.com/business-economy/the-big-fat-indian-paychecks-wedding-industry-drives-consumption-economic-boom-734884)',
      ],
    },
  ],
  faq: [
    {
      q: 'How big is the Indian wedding industry?',
      a: 'The Confederation of All India Traders estimated about ₹6.5 lakh crore of spending across 46 lakh weddings in the 2025 season. A Jefferies report sized the industry at about $130 billion a year, second only to food and grocery among consumption categories.',
    },
    {
      q: 'How is wedding spending split in India?',
      a: "By CAIT's 2024 estimate, 40 of 48 lakh weddings had budgets of ₹15 lakh or less, about 83% of weddings and roughly 58% of spending. The top one lakh weddings, at ₹50 lakh and above, were about 2% of weddings and at least 13% of spending.",
    },
    {
      q: 'Why is growth hard for wedding businesses?',
      a: 'Customers rarely buy twice, so each lead has to pay back on the first sale. Demand is seasonal and bunches around auspicious dates, and the purchase depends on trust, which hidden pricing and slow responses erode.',
    },
  ],
};

export const constructionEquipment: Article = {
  slug: 'construction-equipment-rental-india',
  title: 'Construction equipment in India: a large market that still rents by phone',
  seoTitle: 'Construction Equipment Rental in India: A Market Breakdown',
  description:
    "How India's construction equipment market works: who buys the machines, why rental is fragmented, and what a construction marketplace has to get right.",
  excerpt: `India sold over 1.4 lakh construction machines in FY25, and most of them end up with small rental owners. What that means for anyone building a marketplace in the sector.`,
  category: 'Sector Breakdown',
  keywords: [
    'construction equipment rental India',
    'construction equipment market India',
    'ICEMA sales FY25',
    'construction tech marketplace',
    'backhoe loader sales India',
    'Equip9',
  ],
  published: '2026-09-25',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `I spent close to two years on growth at Equip9, a marketplace for construction equipment, and later nine months on a business transformation at MCCS Infra, an infrastructure and construction company. One job sold to the sector and the other worked inside it. Between them they showed me how differently construction buys from the rest of the economy.`,
    },

    { type: 'h2', text: 'How big is India’s construction equipment market?' },
    {
      type: 'p',
      text: `The Indian Construction Equipment Manufacturers Association (ICEMA) reported sales of 1,40,191 machines in FY25, up 3% from 1,35,650 in FY24. Domestic sales grew only 2.7%, and exports, up about 10%, carried the year. ICEMA describes India as the world's third largest construction equipment market.`,
    },
    {
      type: 'table',
      head: ['Segment', 'FY25 units'],
      rows: [
        ['Earthmoving equipment', '99,159'],
        ['of which backhoe loaders', '53,133'],
        ['of which crawler excavators', '35,816'],
        ['Material handling', '17,050'],
        ['Concrete equipment', '14,473'],
        ['Road construction', '7,002'],
        ['Material processing', '2,507'],
      ],
      caption: 'ICEMA annual sales report, FY25. The five segments add up to the 1,40,191 total.',
    },
    {
      type: 'p',
      text: `Earthmoving is 71% of all units, and the backhoe loader alone is 38%. It is a general purpose machine that one owner can keep busy across very different sites, which makes it the natural unit of a small rental business.`,
    },

    { type: 'h2', text: 'Who owns and rents out construction equipment in India?' },
    {
      type: 'p',
      text: `Most machines are not bought by the contractor that ends up using them. Off-Highway Research data, reported by International Rental News, puts about two thirds of Indian construction equipment sales into the rental channel. The rental side is fragmented, made up of small private and regional owners, with no large national chain.`,
    },
    {
      type: 'p',
      text: `A common transaction looks like this: a site manager needs an excavator for two weeks and calls owners they know until one has a machine free. Price, availability and the quality of the operator are all settled on the phone. That is the gap construction marketplaces are built to close, and it is harder than it looks, because the phone call comes with a relationship and a marketplace starts without one.`,
    },

    { type: 'h2', text: 'A marketplace here has two customers with little in common' },
    {
      type: 'p',
      text: `The first thing Equip9 taught me is that a contractor renting a machine for a week and an owner listing a fleet want different things. The contractor wants a machine that is available now, at a known price, with an operator they can trust. The owner wants machines that are expensive to leave idle to stay busy. We had been running one message at both audiences, and a large share of the spend was reaching the wrong half.`,
    },
    {
      type: 'p',
      text: `Rebuilding acquisition around segments, each with its own message and funnel, improved lead conversion by 40% and helped drive 300% profit growth. Sales capacity was the real bottleneck, so we optimised for lead quality: more weak leads would only have slowed the sales team down. I also owned branding and client delivery across 15+ accounts, which generated ₹30L+ in annual revenue.`,
    },
    {
      type: 'p',
      text: `Content had its own bottleneck. Every segment needed its own material, and producing it by hand did not scale, so I built a content engine with AI workflow agents that halved production turnaround. It was the first time I saw AI move an operating metric directly.`,
    },

    { type: 'h2', text: 'The buyer side, seen from inside a construction company' },
    {
      type: 'p',
      text: `At MCCS Infra the problem sat on the other side of the market. Construction companies carry their cost base in people and idle capacity, and they tend to hire when a project lands, paying a premium for speed. We rebuilt capacity planning against the actual project pipeline, redesigned hiring and resource allocation, and opened a digital inbound channel with a brand overhaul.`,
    },
    {
      type: 'p',
      text: `Hiring turnaround fell 80% and cost per hire halved. Inbound enquiries rose 4.5 times, and the manpower restructuring saved ₹2 Cr. A contractor that plans capacity against its pipeline can also see its equipment needs weeks ahead, and that forward demand is exactly what an equipment marketplace wants to capture before the phone calls start.`,
    },

    { type: 'h2', text: 'What a marketplace in this sector has to get right' },
    {
      type: 'ul',
      items: [
        'Verified availability. A listing that turns out to be booked sends the buyer straight back to the phone.',
        'Information about the operator, since the person running the machine decides how the job goes.',
        'Separate funnels, messages and pricing for owners and renters.',
        'A way to fill an owner\'s idle weeks, which is the real product on the supply side.',
        'Payment terms that fit how contractors get paid, which is often late and in stages.',
      ],
    },
    {
      type: 'p',
      text: `The same shape, a fragmented local supply side and a buyer who trusts a phone number, shows up well beyond construction. I pulled the pattern together in [a thesis on tier-2 India](/articles/tier-2-india-investment-thesis).`,
    },

    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[ICEMA annual sales report FY25 (press release PDF)](https://www.i-cema.in/wp-content/uploads/2025/06/ICEMA-Press-Release_Annual-Sales-Report-FY25_28May25.pdf)',
        '[NBMCW: Indian construction equipment industry grows 3% in FY25](https://www.nbmcw.com/news/indian-construction-equipment-industry-grows-3-in-fy25-icema.html)',
        '[International Rental News: Why rental dominates in India](https://www.internationalrentalnews.com/news/why-rental-dominates-in-india/8019740.article)',
      ],
    },
  ],
  faq: [
    {
      q: "How big is India's construction equipment market?",
      a: 'ICEMA reported sales of 1,40,191 construction machines in FY25, up 3% on FY24, with exports growing faster than domestic sales. It describes India as the third largest construction equipment market in the world.',
    },
    {
      q: 'Is construction equipment in India mostly rented or owned?',
      a: 'Mostly rented. Off-Highway Research data puts about two thirds of construction equipment sales into the rental channel, and the rental side is fragmented among small private and regional owners.',
    },
    {
      q: 'What is the best-selling construction machine in India?',
      a: 'The backhoe loader. ICEMA counted 53,133 sold in FY25, about 38% of all construction equipment units.',
    },
  ],
};

export const aiInInternalAudit: Article = {
  slug: 'ai-in-internal-audit',
  title: 'AI in internal audit: where the hours go, and what a tool can take over',
  seoTitle: 'AI in Internal Audit: What Actually Saves Time',
  description:
    'What happens when an AI tool meets a real audit practice: where audit hours go, what the tool took over, and why reaching 50% adoption took training.',
  excerpt: `At PwC India I co-built an internal audit AI tool that saved 10,000+ hours across 200+ consultants. The industry is spending heavily on AI, and most auditors still are not using it.`,
  category: 'Sector Breakdown',
  keywords: [
    'AI in internal audit',
    'generative AI audit',
    'audit automation',
    'Big 4 AI adoption',
    'risk consulting AI',
    'internal audit tools',
  ],
  published: '2026-09-25',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `I spent fifteen months in risk consulting at PwC India, and part of that time went into co-developing an internal audit AI tool. It saved more than 10,000 consulting hours across 200+ consultants. Getting it used was harder than building it. I led firm-level training across 10 pilot engagements, and the tool reached 50% adoption within six months.`,
    },

    { type: 'h2', text: 'How many internal auditors use AI today?' },
    {
      type: 'p',
      text: `The large firms are spending heavily. PwC US announced in April 2023 that it would invest $1 billion over three years in generative AI and train its 65,000 people to use it. Use on the ground has moved more slowly. In a 2024 study by Wolters Kluwer and the Internal Audit Foundation, about half of internal audit leaders said their organisations were fully or partially implementing generative AI, while only about 26% of auditors said they were using it in their audit work. 76% of the leaders rated their own generative AI skills as novice or beginner.`,
    },
    {
      type: 'p',
      text: `That distance between investment and use is where I think most of the value of the next few years sits. The models can already do a lot of audit work. What holds adoption back is fitting a tool into how auditors actually work, and giving them reasons to trust what it produces.`,
    },

    { type: 'h2', text: 'Which audit tasks can AI speed up?' },
    {
      type: 'p',
      text: `An internal audit engagement spends much of its time on repetitive, document heavy work: reading policies and process notes, comparing what the documents say with what people actually do, building control matrices, sampling transactions and writing findings up in the firm's format. The judgement sits elsewhere, in scoping the audit, deciding whether a control gap matters and talking it through with the client.`,
    },
    {
      type: 'p',
      text: `The first kind of work is where a tool can take hours out. The second is what clients pay auditors for, and the hours a tool saves go back into it.`,
    },

    { type: 'h2', text: 'What made auditors adopt the AI tool' },
    {
      type: 'p',
      text: `In a consulting firm nobody changes how they work because a new tool exists. Consultants are measured on client delivery, and a tool that slows them down in the first week gets dropped. We ran the training inside live pilot engagements, so people learned the tool on their own client work, and the 50% adoption we reached in six months came from that training far more than from any feature.`,
    },
    {
      type: 'p',
      text: `Training on real engagement work also lets people check the tool's output against their own before they rely on it. For audit, where every finding has to stand up to review, that check is how trust gets built.`,
    },

    { type: 'h2', text: 'Where AI in audit goes next' },
    {
      type: 'p',
      text: `Two directions look most promising to me. One is testing entire populations of transactions, which removes one of the oldest limits on what an audit can conclude from a sample. The other is drafting: turning notes and evidence into a first version of a finding in the firm's format, so the auditor starts from an edit.`,
    },
    {
      type: 'p',
      text: `Both carry the same requirement. Every statement in an audit report has to trace back to evidence, so a tool that cannot show where a claim came from will not be trusted with the work that matters.`,
    },

    { type: 'h2', text: 'What I would ask of any audit AI product' },
    {
      type: 'ul',
      items: [
        'Which step of the audit does it take hours out of, and how many per engagement?',
        'Can every output be traced back to a source document?',
        'How does it keep client data confidential?',
        'What adoption have customers reached after six months, and what did it take to get there?',
        'Does it replace a tool the auditor already uses, or add another screen?',
      ],
    },
    {
      type: 'p',
      text: `The rest of my PwC work was on cost and process, and I wrote up [where margin actually leaks in Indian companies](/articles/where-margin-leaks-indian-companies) separately.`,
    },

    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[SiliconANGLE: PwC announces a multiyear $1 billion investment in generative AI (April 2023)](https://siliconangle.com/2023/04/26/pricewaterhousecoopers-announces-multiyear-1b-investment-generative-ai/)',
        '[The Accountant: Wolters Kluwer and IIA report on generative AI in internal audit](https://www.theaccountant-online.com/news/wolters-kluwer-iia-report/)',
        '[Internal Audit Foundation: Harnessing generative AI for internal audit activities (2024, PDF)](https://www.theiia.org/globalassets/site/content/research/foundation/2024/harnessinggenerativeai_1.pdf)',
      ],
    },
  ],
  faq: [
    {
      q: 'How is AI used in internal audit?',
      a: 'Mostly on repetitive, document heavy work: reading policies and process notes, comparing documentation with practice, building control matrices, sampling transactions and drafting findings. Scoping, judging whether a gap matters and client conversations stay with the auditor.',
    },
    {
      q: 'How many internal auditors use generative AI?',
      a: 'In a 2024 study by Wolters Kluwer and the Internal Audit Foundation, about half of audit leaders said their organisations were implementing generative AI, but only about 26% of auditors were using it in audit work.',
    },
    {
      q: 'What makes AI adoption work in an audit team?',
      a: 'Training on live engagements, so people learn the tool on their own client work and can check its output before relying on it. At PwC India, training across 10 pilot engagements took an internal audit AI tool to 50% adoption in six months.',
    },
    {
      q: 'Will AI replace internal auditors?',
      a: 'Nothing in my experience suggests that. AI takes hours out of reading, comparing, sampling and drafting. Scoping the audit, judging the evidence and standing behind the finding stay with the auditor.',
    },
  ],
};

export const restaurantEconomics: Article = {
  slug: 'indian-restaurant-economics',
  title: 'Indian restaurants: where a 30% revenue lift comes from in an 8% market',
  seoTitle: 'Indian Restaurant Industry Economics: Menus, Tables, Apps',
  description:
    "India's restaurant market by the numbers, what delivery commissions do to margins, and the menu and table-turn work that grew three restaurants' revenue 30%.",
  excerpt: `India's food services market is growing about 8% a year. Three restaurants I worked with through Cairros grew revenue 30%, and almost none of it came from marketing.`,
  category: 'Sector Breakdown',
  keywords: [
    'Indian restaurant industry',
    'NRAI India Food Services Report',
    'restaurant menu engineering',
    'table turnover',
    'Zomato Swiggy commission',
    'restaurant unit economics',
  ],
  published: '2026-09-26',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `Through Cairros, the consulting and marketing agency I ran at college, I worked with three restaurant clients whose revenue grew 30%, compounding at 7% a month. The work was menu reengineering and table-turnaround operations. This is the sector those restaurants operate in, and the arithmetic behind why that kind of work moves revenue faster than most marketing does.`,
    },

    { type: 'h2', text: 'How big is the Indian restaurant market?' },
    {
      type: 'p',
      text: `The National Restaurant Association of India (NRAI) values Indian food services at ₹5,69,487 crore in FY24 and expects ₹7,76,511 crore by FY28, growth of about 8.1% a year. The organised part, restaurants with the scale and systems of a proper business, was ₹2,49,649 crore or 43.8% of the total, and NRAI expects it to grow at 13.2% a year to 52.9% of the market by 2028. The sector employs about 85.5 lakh people.`,
    },
    {
      type: 'p',
      text: `The number to take from that is the gap between 8% and 13%. The market as a whole grows steadily, and the organised players take share from the unorganised ones. A restaurant grows faster than its market by taking share on its own street, and that comes down to how it runs.`,
    },

    { type: 'h2', text: 'What do delivery app commissions do to restaurant margins?' },
    {
      type: 'p',
      text: `Delivery is the obvious growth channel, and it carries a cost that dine-in does not. NRAI has described aggregator commissions of 20% to 30% of order value as unviable, and its complaint led the Competition Commission of India to order an investigation into Zomato and Swiggy in 2022. The CCI's investigation report, reported in 2024, found that the platforms had violated competition law.`,
    },
    {
      type: 'p',
      text: `Take a round-number order of ₹400. At a 25% commission the restaurant keeps ₹300, before food cost, packaging and any discount it funds. The same dish sold at a table carries none of that commission. So for a restaurant with empty tables at peak hours, filling them is usually the better margin than chasing delivery volume, and a restaurant that is already full at peak has a capacity problem that no delivery app solves.`,
    },

    { type: 'h2', text: 'Two levers inside the building: table turns and the menu' },
    { type: 'p', text: `Restaurant revenue breaks into a simple product: seats, times turns, times the average bill.` },
    {
      type: 'table',
      head: ['Lever', 'What moves it', 'Where it shows up'],
      rows: [
        ['Seats', 'Layout and capacity', 'Rarely changes without a refit'],
        ['Turns per service', 'Speed of ordering, kitchen and billing', 'More covers from the same room at peak'],
        ['Average bill', 'Menu design, pricing and what the staff recommend', 'More revenue from every cover'],
      ],
    },
    {
      type: 'p',
      text: `Seats are fixed in the short run, so the work sits in the other two. A restaurant with 40 seats that goes from two dinner turns to two and a half serves 20 more covers a night. With round numbers for illustration, 20 covers at an average bill of ₹600 is ₹12,000 more a night, all from guests who were already waiting for a table.`,
    },

    { type: 'h3', text: 'Menu reengineering' },
    {
      type: 'p',
      text: `Menu engineering sorts every dish by two measures: how often it sells and how much margin it earns. High sellers with high margins get the best position on the menu. High margin dishes that sell slowly get better placement, a better description or a staff recommendation. Popular dishes with thin margins get repriced or re-portioned. Dishes weak on both get cut, which also makes the kitchen faster. A shorter menu with the right dishes in the right places raises the average bill and speeds up ordering at the same time.`,
    },
    { type: 'h3', text: 'Table turnaround' },
    {
      type: 'p',
      text: `A table turns more slowly because of waits the guest does not choose: for a menu, for the order to be taken, for food, for the bill. Each wait is a process with an owner. Shortening them removes dead time between the parts of the meal a guest enjoys, and nobody has to be hurried out.`,
    },

    { type: 'h2', text: 'Why the growth compounded' },
    {
      type: 'p',
      text: `The three restaurants grew revenue 30% at about 7% a month. Those two numbers agree: 7% a month compounds to about 31% in four months. Growth from operations compounds because each improvement stays in place while the next one is added, where a promotion lifts one month and then fades.`,
    },
    {
      type: 'p',
      text: `The same logic, that operating changes stick and promotions fade, is what my [Push and Absorb framework](/articles/push-and-absorb-framework) calls the expectation channel. A festival discount becomes the price people expect all year. A faster table does not create an expectation you later have to take back.`,
    },

    { type: 'h2', text: 'What I would look at in any restaurant business' },
    {
      type: 'ul',
      items: [
        'Covers per seat at peak, by day of the week.',
        'Average bill, and how it moved after the last menu change.',
        'The share of revenue from delivery, and the effective commission on it after discounts.',
        'Menu items that sell below a threshold, and what they cost the kitchen in time.',
        'Time from seating to order, and from order to food, at peak.',
      ],
    },
    {
      type: 'p',
      text: `Pricing sat underneath much of this work. I wrote more about it in [pricing as the fastest lever in a services business](/articles/pricing-services-business-playbook).`,
    },

    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[Restaurant India: NRAI India Food Services Report 2024 findings](https://www.restaurantindia.in/article/india-to-be-the-3rd-largest-food-service-market-by-2028-overtaking-japan-nrai-ifsr-2024)',
        '[NRAI: India Food Services Report 2024](https://nrai.org/aboutNewsAndUpdate.aspx?ID=6EQtfBjriLQ%3D&Type=oS9yZygW1hU%3D)',
        '[The News Minute: CCI orders probe into Zomato and Swiggy](https://www.thenewsminute.com/news/cci-orders-probe-zomato-swiggy-over-alleged-unfair-practices-162585)',
        '[The Tribune: Competition Commission probe finds Zomato and Swiggy violating competition norms](https://www.tribuneindia.com/news/business/competition-commission-probe-finds-zomato-swiggy-violating-competition-norms/)',
      ],
    },
  ],
  faq: [
    {
      q: 'How big is the Indian restaurant industry?',
      a: "NRAI's India Food Services Report 2024 values the market at ₹5,69,487 crore in FY24, growing about 8.1% a year to ₹7,76,511 crore by FY28. The organised segment was 43.8% of the total and is expected to reach 52.9% by 2028.",
    },
    {
      q: 'How much commission do Zomato and Swiggy charge restaurants?',
      a: 'NRAI has described commissions of 20% to 30% of order value. Its complaint led the Competition Commission of India to investigate both platforms from 2022, and the investigation report found violations of competition law.',
    },
    {
      q: 'How do restaurants increase revenue without more customers?',
      a: 'By raising turns per service, so the same seats serve more covers at peak, and by raising the average bill through menu engineering: placing high margin dishes well, repricing popular low margin ones and cutting dishes weak on both.',
    },
  ],
};

export const evAdoption: Article = {
  slug: 'india-ev-adoption-two-three-wheelers',
  title: "India's EV transition is running on three wheels",
  seoTitle: 'EV Adoption in India: Why Three-Wheelers Lead',
  description:
    "Why electric three-wheelers passed half of India's sales while cars lag, what PM E-DRIVE funds and leaves out, and what it means for fleets and investors.",
  excerpt: `Electric three-wheelers are now most of India's three-wheeler sales. Electric cars are still a sliver. The difference comes down to how many kilometres a vehicle drives, and that has consequences for anyone running a fleet.`,
  category: 'Sector Breakdown',
  keywords: [
    'EV adoption India',
    'electric three wheeler sales',
    'PM E-DRIVE scheme',
    'EV penetration FY25',
    'electric fleet economics',
    'EV subsidy India',
  ],
  published: '2026-09-26',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `At ZenCabs I run strategy and growth for an electric cab fleet in Jammu, so I watch EV adoption from the side of someone who has to make the numbers work on every car. The national data says something that surprises people who follow the car market: India's transition to electric is being led by the vehicles that work hardest.`,
    },

    { type: 'h2', text: 'What share of vehicles sold in India is electric?' },
    {
      type: 'p',
      text: `The Federation of Automobile Dealers Associations (FADA) reported that electric three-wheelers rose from 54.2% to 57.3% of three-wheeler retail sales in FY25. Electric two-wheelers rose from 5.4% to 6.1%, in a two-wheeler market of 1,88,77,812 units that year. Electric cars remain a small single-digit share of car sales. Momentum has continued since: FADA reported record electric vehicle retail of 2.98 lakh units in August 2026, 12.3% of everything sold that month.`,
    },
    {
      type: 'table',
      head: ['Segment', 'Electric share of retail sales, FY25', 'Typical use'],
      rows: [
        ['Three-wheelers', '57.3%, up from 54.2%', 'Commercial: passengers and goods, all day'],
        ['Two-wheelers', '6.1%, up from 5.4%', 'Mostly personal commuting'],
        ['Cars', 'Small single digits', 'Mostly personal, low daily distance'],
      ],
      caption: 'Shares from FADA retail data for FY25.',
    },

    { type: 'h2', text: 'Why do three-wheelers switch to electric first?' },
    {
      type: 'p',
      text: `An electric vehicle usually costs more to buy and less to run per kilometre. The saving only pays back the higher price if the vehicle covers enough distance. A three-wheeler carrying passengers or goods all day covers that distance quickly, and its owner buys on running cost because the vehicle is a livelihood. A private car that sits parked most of the day may never cover enough kilometres for the saving to matter to its owner.`,
    },
    {
      type: 'p',
      text: `This is the same arithmetic that runs an electric cab fleet. At ZenCabs, fleet utilisation rose from 40% to 75%, and every extra hour a car spends carrying riders spreads its fixed cost further and earns more of the running-cost advantage. An electric fleet that runs at low utilisation has paid the premium without collecting the saving. I break that down in [the unit economics of an electric cab fleet](/articles/ev-cab-fleet-unit-economics-tier-2-india).`,
    },

    { type: 'h2', text: 'What PM E-DRIVE funds, and what it leaves out' },
    {
      type: 'p',
      text: `The PM E-DRIVE scheme has an outlay of ₹10,900 crore. It was set up to support 24.79 lakh electric two-wheelers, 3.16 lakh electric three-wheelers and 14,028 electric buses, with ₹2,000 crore for public charging. Demand incentives of ₹3,679 crore go to buyers of electric two-wheelers, three-wheelers, buses, trucks and ambulances. The incentive for two- and three-wheelers was set at ₹5,000 per kWh of battery in FY25, halving to ₹2,500 per kWh in FY26.`,
    },
    {
      type: 'p',
      text: `Two things follow for a fleet operator. Electric cars, including cars bought for cab fleets, are not on the list of vehicles that get the demand incentive, so an electric cab fleet has to make its economics work without that central purchase support. And the incentives that do exist are designed to step down. Any business model that only works with the subsidy is betting on a number the government has already said will shrink.`,
    },

    { type: 'h2', text: 'Reading the subsidy step-down with Push and Absorb' },
    {
      type: 'p',
      text: `A subsidy cut is a textbook case for the Absorb half of my [Push and Absorb framework](/articles/push-and-absorb-framework). It is somebody else's decision arriving as a condition. Classified, it is fast (it happens on a known date) and permanent (it is not coming back at the old rate), which means steady it now and redesign for a world without it. The companies that treat the step-down as a surprise are the ones that mistook a temporary price for a permanent one.`,
    },

    { type: 'h2', text: 'What I would watch as an investor' },
    {
      type: 'ul',
      items: [
        'Financing for drivers and small fleet owners, since the buyer who benefits most from an EV is often the one with the least access to credit.',
        'Battery health and resale value, which decide the real cost of ownership and are still poorly priced in the used market.',
        'Charging where commercial vehicles actually rest, which is not always where public chargers are built.',
        'Unit economics after the subsidy, modelled at the FY26 rate and at zero.',
        'Utilisation, for any fleet business, because it is the number that turns a price premium into a saving.',
      ],
    },

    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[FADA: FY25 and March 2025 vehicle retail data (PDF)](https://fada.in/images/press-release/167f3463b1a212FADA%20Releases%20FY%202025%20and%20March%202025%20Vehicle%20Retail%20Data.pdf)',
        '[Mobility Outlook: FADA FY25 vehicle retail](https://www.mobilityoutlook.com/news/fadas-fy25-vehicle-retail-records-cautious-gains-amid-economic-uncertainty/)',
        '[Social News XYZ: EV retail hits a record August high of 2.98 lakh units, FADA (September 2026)](https://www.socialnews.xyz/2026/09/08/ev-retail-sales-hit-record-august-high-of-2-98-lakh-units-penetration-rises-to-12-3-pc-fada/)',
        '[Prime Minister of India: Cabinet approves the PM E-DRIVE scheme](https://www.pmindia.gov.in/en/news_updates/cabinet-approves-pm-electric-drive-revolution-in-innovative-vehicle-enhancement-pm-e-drive-scheme-with-an-outlay-of-rs-10900-crore-over-a-period-of-two-years/)',
      ],
    },
  ],
  faq: [
    {
      q: 'What share of vehicles sold in India are electric?',
      a: 'In FY25, FADA data showed electric three-wheelers at 57.3% of three-wheeler retail sales and electric two-wheelers at 6.1%, with electric cars a small single-digit share. In August 2026 FADA reported electric vehicles at 12.3% of all retail sales.',
    },
    {
      q: 'What is the PM E-DRIVE scheme?',
      a: 'A ₹10,900 crore central scheme supporting electric two-wheelers, three-wheelers, buses, trucks and ambulances through demand incentives, plus ₹2,000 crore for public charging. The two- and three-wheeler incentive was ₹5,000 per kWh in FY25 and ₹2,500 per kWh in FY26.',
    },
    {
      q: 'Why are electric three-wheelers more popular than electric cars in India?',
      a: 'Three-wheelers are mostly commercial and drive long distances every day, so the lower running cost of an electric vehicle pays back its higher price quickly. Private cars drive less, so the saving takes much longer to matter.',
    },
    {
      q: 'Do electric cars get a subsidy under PM E-DRIVE?',
      a: 'No. PM E-DRIVE pays demand incentives on electric two-wheelers, three-wheelers, trucks and ambulances, and funds buses and public charging. Electric cars get no demand incentive under it.',
    },
  ],
};

export const quickCommerce: Article = {
  slug: 'quick-commerce-india-economics',
  title: 'Quick commerce in India: the economics of the ten-minute promise',
  seoTitle: 'Quick Commerce in India: Unit Economics and Density',
  description:
    'Blinkit earned about 0.26% on ₹14,386 crore of orders. What dark-store density, order value and losses say about whether quick commerce in India is profitable.',
  excerpt: `Blinkit reached adjusted EBITDA profit on ₹14,386 crore of quarterly orders with a margin of about a quarter of one percent. Quick commerce works, and it works on a knife edge that depends on density.`,
  category: 'Sector Breakdown',
  keywords: [
    'quick commerce India',
    'Blinkit profitability',
    'Zepto losses FY25',
    'dark store economics',
    'q-commerce unit economics',
    'Instamart',
  ],
  published: '2026-09-26',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `Quick commerce is the category most investors in India have an opinion on, and the one where the published numbers are most useful for testing that opinion. I have not worked in it. I have run a business whose economics depend on the same variable, the density of demand around a fixed asset, so this is how I read it.`,
    },

    { type: 'h2', text: 'Is quick commerce profitable? What Blinkit and Zepto report' },
    {
      type: 'p',
      text: `Eternal, Zomato's parent, reported that Blinkit ended the March 2026 quarter with 2,243 dark stores and adjusted EBITDA of ₹37 crore on net order value of ₹14,386 crore, after reaching adjusted EBITDA profit for the first time in the preceding quarter. The shareholder letter reported about 27.2 million monthly transacting users, an average order value of ₹525 and roughly 274 million orders in the quarter.`,
    },
    {
      type: 'p',
      text: `Zepto, its nearest rival, reported FY25 turnover of ₹11,110 crore, about 2.5 times the ₹4,454 crore of FY24, with a net loss of ₹3,367 crore, up from about ₹1,215 crore.`,
    },

    { type: 'h2', text: 'What does Blinkit earn per order?' },
    {
      type: 'table',
      head: ['Derived figure', 'Working', 'Result'],
      rows: [
        ['Blinkit adjusted EBITDA margin', '₹37 crore ÷ ₹14,386 crore', 'About 0.26% of order value'],
        ['Orders per dark store per day', '274 million ÷ 2,243 stores ÷ about 90 days', 'Roughly 1,350'],
        ['Adjusted EBITDA per order', '₹37 crore ÷ 274 million orders', 'Roughly ₹1.35'],
      ],
      caption: 'My arithmetic on the reported figures. The quarter is taken as 90 days.',
    },
    {
      type: 'p',
      text: `A business making about ₹1.35 per order has almost no room for error. A small rise in delivery cost per order, a slight fall in order value or a few hundred fewer orders per store per day would put it back into loss. The profitability is real, and it is a thin line that holds only at very high density.`,
    },

    { type: 'h2', text: 'Why order density decides quick commerce profit' },
    {
      type: 'p',
      text: `A dark store is a fixed asset with rent, staff and inventory that cost the same whether it serves 300 orders a day or 1,500. Each extra order within delivery range spreads that cost further and makes the rider's route shorter. This is the same logic as utilisation in an electric cab fleet, where a car's fixed cost only pays back if it is busy. At about 1,350 orders per store per day, Blinkit's network is dense enough to work. A new store in a thin neighbourhood starts far below that and loses money until it fills up.`,
    },
    {
      type: 'p',
      text: `That is why I would be careful about quick commerce in smaller cities, where the same store would see a fraction of the orders. I set out that caution in [an operator's thesis on building beyond the metros](/articles/tier-2-india-investment-thesis).`,
    },

    { type: 'h2', text: 'Who else the ten-minute promise changes' },
    {
      type: 'p',
      text: `For consumer brands, quick commerce is a new shelf that sells the top few products in each category and pays attention to availability hour by hour. For neighbourhood stores, it competes directly on the small, urgent basket that used to be theirs. For the platforms, the next margin is expected to come from higher-value categories, advertising sold to brands, and private labels, each of which raises the value of an order without adding delivery cost.`,
    },

    { type: 'h2', text: 'What I would ask a quick commerce business' },
    {
      type: 'ul',
      items: [
        'Orders per store per day, for stores open more than a year against new stores.',
        'How many months a new store takes to reach breakeven.',
        'Delivery cost per order, and how it moves with order density.',
        'Contribution per order with discounts and before advertising income.',
        'The share of stores that are profitable today.',
      ],
    },

    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[Inc42: Eternal Q3, Blinkit and Hyperpure achieve adjusted EBITDA profitability](https://inc42.com/buzz/eternal-q3-blinkit-hyperpure-achieve-adjusted-ebitda-profitability/)',
        '[The Arc: Blinkit sees another profitable quarter](https://www.thearcweb.com/article/blinkit-zomato-eternal-quick-commerce-Q4-results-food-delivery-IGbWzh0VOAzqIhIC)',
        "[Entrackr: Eternal's reality check, Blinkit's thin margins](https://entrackr.com/analysis/eternals-reality-check-blinkits-thin-margins-and-districts-losses-11777148)",
        '[Entrackr: Zepto revenue soars 2.5x to ₹11,110 crore in FY25](https://entrackr.com/news/zepto-revenue-soars-25x-to-rs-11110-cr-in-fy25-9602729)',
        '[BW Retail World: Zepto FY25 loss widens to ₹3,367 crore](https://bwretailworld.com/sector/e-commerce-marketplaces/zepto-fy25-sales-jump-129-loss-widens-to-rs-3367-cr)',
      ],
    },
  ],
  faq: [
    {
      q: 'Is quick commerce profitable in India?',
      a: 'Blinkit reported adjusted EBITDA profit, including ₹37 crore on ₹14,386 crore of net order value in the March 2026 quarter, a margin of about 0.26%. Zepto reported a FY25 net loss of ₹3,367 crore. Profitability so far is thin and depends on very high order density per store.',
    },
    {
      q: 'How many dark stores does Blinkit have?',
      a: 'Eternal reported 2,243 Blinkit dark stores at the end of the March 2026 quarter.',
    },
    {
      q: 'Why does density matter so much in quick commerce?',
      a: "A dark store's rent, staff and inventory are largely fixed, so each extra order within range spreads those costs further and shortens delivery routes. At Blinkit's reported volumes, stores average roughly 1,350 orders a day.",
    },
    {
      q: 'Is Zepto profitable?',
      a: 'No. Zepto reported a net loss of ₹3,367 crore in FY25 on turnover of ₹11,110 crore, up from a loss of about ₹1,215 crore the year before.',
    },
  ],
};

export const religiousTourism: Article = {
  slug: 'religious-tourism-india-economy',
  title: 'Religious tourism is one of the largest travel markets in India',
  seoTitle: 'Religious Tourism in India: Market Size and Economics',
  description:
    'India recorded 250 crore domestic tourist visits in 2023. What Ayodhya, Varanasi and Vaishno Devi show about the economics of pilgrim travel, and its risks.',
  excerpt: `Ayodhya drew 16.44 crore visitors in 2024. Vaishno Devi draws around 95 lakh a year, an average of 26,000 a day. Pilgrim travel is one of India's biggest travel markets, and most of the businesses serving it are tiny.`,
  category: 'Sector Breakdown',
  keywords: [
    'religious tourism India',
    'pilgrimage tourism market',
    'Vaishno Devi pilgrims',
    'Ayodhya tourist footfall',
    'domestic tourism India',
    'Katra',
  ],
  published: '2026-09-26',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `ZenCabs runs airport transfers and trips to Katra, the base town for the Vaishno Devi shrine, alongside city rides in Jammu. Pilgrim traffic is one of the three demand pools in [my sizing of the Jammu cab market](/articles/sizing-cab-market-tier-2-city). Working with it made me look at religious travel as an economy of its own, and the public numbers are larger than most people expect.`,
    },

    { type: 'h2', text: 'How many people travel for religion in India?' },
    {
      type: 'p',
      text: `The Ministry of Tourism recorded 2,509.63 million domestic tourist visits in 2023, up from 1,731.01 million in 2022 and about 120 crore in 2014. A large part of that is religious travel. In Uttar Pradesh alone, the state tourism department counted 10.99 crore visitors to Ayodhya and 4.61 crore to Varanasi in the first six months of 2024, out of 33 crore across the state. Ayodhya's full-year count rose from 16.44 crore in 2024 to 29.95 crore in 2025.`,
    },
    {
      type: 'table',
      head: ['Destination', 'Visitors', 'Year'],
      rows: [
        ['Ayodhya', '16.44 crore', '2024'],
        ['Ayodhya', '29.95 crore', '2025'],
        ['Varanasi', '4.61 crore', 'January to June 2024'],
        ['Vaishno Devi', '94.8 lakh', '2024'],
        ['Vaishno Devi', '95.22 lakh', '2023'],
      ],
    },
    {
      type: 'p',
      text: `Vaishno Devi is smaller than the Uttar Pradesh cities and steadier. The Shri Mata Vaishno Devi Shrine Board recorded 94.8 lakh pilgrims in 2024, 95.22 lakh in 2023 and 91.25 lakh in 2022, against an all-time high of 1.04 crore in 2012. That is an average of about 26,000 pilgrims a day, each of whom needs to get there, sleep somewhere and eat.`,
    },

    { type: 'h2', text: 'Who earns from pilgrims? The economy around a shrine' },
    {
      type: 'p',
      text: `The spend around a pilgrimage runs through transport, accommodation, food, offerings and guided services, and most of it goes to small local operators: taxi drivers, guest houses, dhabas and shops. Demand is heavy and predictable in aggregate, and it peaks sharply around festivals, when the Shrine Board prepares for Navratri crowds. The businesses serving it face a capacity problem at peak and idle assets between peaks, the same shape as the wedding calendar in [my breakdown of the wedding economy](/articles/indian-wedding-industry-breakdown).`,
    },
    {
      type: 'p',
      text: `Very little of this is organised. A pilgrim arriving in Jammu often finds transport through a taxi stand, a hotel desk or a number from a relative. That is a gap an organised operator can close with reliability and prices published in advance.`,
    },

    { type: 'h2', text: 'What are the risks for businesses that serve pilgrims?' },
    {
      type: 'p',
      text: `Pilgrim traffic is exposed to forces nobody in the local economy controls, and my [Push and Absorb framework](/articles/push-and-absorb-framework) is useful for sorting them. Reporting on the 2024 figures linked that year's dip to the Lok Sabha and Assembly elections and to the attack on a bus carrying pilgrims to Shiv Khori in June. Those are fast shocks, and a business with reserves can take the hit until numbers recover, as they did.`,
    },
    {
      type: 'p',
      text: `Rail is a different kind of force. Direct trains now run from New Delhi to Katra in about eight hours, which lets more pilgrims skip Jammu and a road transfer altogether. It is slow and permanent, the combination the framework flags as the most dangerous, because no single month feels like a crisis. For a Jammu transport business the right response is to adapt: follow the pilgrim to Katra itself, and build demand from the city and the airport that does not depend on the transfer.`,
    },

    { type: 'h2', text: 'What I would look for in a business serving pilgrims' },
    {
      type: 'ul',
      items: [
        'Revenue by week across a full year, to see how deep the gaps between festivals are.',
        'Capacity at peak, and what happens to customers the business cannot serve.',
        'How much of the business depends on one route or one shrine.',
        'Prices published in advance, which matter more to a first-time visitor than to a local.',
        'Exposure to changes in how pilgrims arrive, such as new rail or road links.',
      ],
    },

    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[PIB: Ministry of Tourism year-end review 2024](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2087824&reg=3&lang=2)',
        '[All India Radio: Domestic tourist visits rise from 120 crore in 2014 to 250 crore in 2023](https://www.newsonair.gov.in/domestic-tourist-visits-in-india-rise-from-120-crore-in-2014-to-250-crore-in-2023-tourism-minister-gajendra-singh-shekhawat)',
        '[Travel Trends Today: 11 crore tourists visited Ayodhya in the first six months of 2024](https://www.traveltrendstoday.in/record-11-crore-tourists-visited-ayodhya-in-first-six-months-of-2024-tourism-dept)',
        '[Travel Trends Today: Ayodhya sees 29.95 crore visitors in 2025, up from 16.44 crore in 2024](https://www.traveltrendstoday.in/ayodhya-sees-2995-cr-visitors-in-2025-up-from-1644-cr-in-2024)',
        '[Daily Excelsior: 9.5 million pilgrims visited the Vaishno Devi shrine in 2024](https://www.dailyexcelsior.com/9-5-million-pilgrims-visited-mata-vaishno-devi-shrine-in-2024/)',
        '[Wikipedia: New Delhi to Shri Mata Vaishno Devi Katra Vande Bharat Express](https://en.wikipedia.org/wiki/New_Delhi%E2%80%93Shri_Mata_Vaishno_Devi_Katra_Vande_Bharat_Express)',
      ],
    },
  ],
  faq: [
    {
      q: 'How big is religious tourism in India?',
      a: 'India recorded about 250 crore domestic tourist visits in 2023, and religious travel is a large share. Ayodhya alone drew 16.44 crore visitors in 2024 and 29.95 crore in 2025, according to the Uttar Pradesh tourism department.',
    },
    {
      q: 'How many pilgrims visit Vaishno Devi every year?',
      a: 'The Shri Mata Vaishno Devi Shrine Board recorded 94.8 lakh pilgrims in 2024 and 95.22 lakh in 2023, about 26,000 a day on average. The all-time high was 1.04 crore in 2012.',
    },
    {
      q: 'What are the main risks for businesses that serve pilgrims?',
      a: 'Short shocks such as elections or security incidents, which recover, and slow permanent shifts such as new direct rail links that change how pilgrims arrive, which require a business to adapt its routes and demand base.',
    },
    {
      q: 'How many people visit Ayodhya every year?',
      a: 'The Uttar Pradesh tourism department counted 16.44 crore visitors to Ayodhya in 2024 and 29.95 crore in 2025.',
    },
  ],
};

export const upiPayments: Article = {
  slug: 'upi-payments-india-economics',
  title: 'UPI moved ₹300 lakh crore in 2025. Who makes money from it?',
  seoTitle: 'UPI in India: Volumes, Economics and Who Earns',
  description:
    'UPI processed 228 billion payments worth ₹299.7 lakh crore in 2025 at an average of about ₹1,300. What that scale means for merchants, fintechs and investors.',
  excerpt: `UPI handled 228 billion payments in 2025, about ₹1,300 each on average. It is the most successful piece of public infrastructure in Indian commerce, and it makes almost no one money directly.`,
  category: 'Sector Breakdown',
  keywords: ['UPI transactions 2025', 'UPI statistics', 'digital payments India', 'NPCI', 'fintech business model India', 'merchant payments'],
  published: '2026-09-27',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `Almost every business in India now takes money through UPI, and the numbers have become so large that it is easy to stop noticing them. They are worth reading closely, because they explain why payments stopped being a business model in India and became a feature.`,
    },
    { type: 'h2', text: 'How big is UPI? Transactions and value in 2025' },
    {
      type: 'p',
      text: `UPI processed 228.3 billion transactions worth ₹299.7 lakh crore in 2025, up from 172.2 billion in 2024. Volume grew 29% and value 20%. December 2025 was the largest month on record, at 21.63 billion transactions worth ₹27.97 lakh crore.`,
    },
    {
      type: 'table',
      head: ['Measure', '2025', 'Working'],
      rows: [
        ['Transactions', '228.3 billion', 'Up 29% on 2024'],
        ['Value', '₹299.7 lakh crore', 'Up 20% on 2024'],
        ['Average payment', 'About ₹1,313', '₹299.7 lakh crore ÷ 228.3 billion'],
        ['Payments a day', 'About 62.5 crore', '228.3 billion ÷ 365'],
      ],
      caption: 'Totals as reported for 2025; the average and daily figures are my arithmetic.',
    },
    {
      type: 'p',
      text: `Value growing more slowly than volume means the average payment is getting smaller. UPI is moving from bills and transfers into everyday spending: tea, groceries, auto fares. That is what full penetration looks like.`,
    },
    { type: 'h2', text: 'How do UPI apps make money?' },
    {
      type: 'p',
      text: `Most UPI payments carry no merchant fee, so a payment company that only moves money earns almost nothing on the transaction itself. The apps with the most UPI volume make their money elsewhere: lending, merchant services such as soundboxes and point-of-sale devices, insurance and distribution. Payments became the way to acquire a customer cheaply, and the money comes from what is sold to that customer next.`,
    },
    {
      type: 'p',
      text: `This is the same shift I describe in ride-hailing, where zero-commission apps turned a percentage fee into a subscription, in [open networks worked first in mobility](/articles/open-networks-mobility-namma-yatri). When a public rail makes the core transaction free, value moves to the services around it.`,
    },
    { type: 'h2', text: 'What UPI changed for small businesses' },
    {
      type: 'p',
      text: `For a small merchant, UPI removed the cost and delay of cash handling and card fees at once, and it created a transaction record where there was none. That record is what lenders use to underwrite credit for businesses that never had a formal financial history. For operators, it means a new business can accept payment from day one with nothing more than a QR code, which lowers the cost of starting almost anything.`,
    },
    { type: 'h2', text: 'What I would look for as an investor' },
    {
      type: 'ul',
      items: [
        'Revenue per user from products other than payments, and how fast it is growing.',
        'Credit losses on loans underwritten from payment data, by vintage.',
        'Merchant retention on paid devices and services.',
        'Dependence on any regulatory change to fees or market-share caps.',
      ],
    },
    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[Elets BFSI: UPI records 21.6 billion transactions in December 2025](https://bfsi.eletsonline.com/upi-smashes-records-with-21-6-billion-transactions-in-december-2025/)',
        '[Business Standard: UPI transactions hit a record 19.47 billion in July 2025](https://www.business-standard.com/markets/capital-market-news/upi-transactions-hit-record-19-47-billion-in-july-2025-cross-rs-25-lakh-crore-in-value-125080200723_1.html)',
        '[PIB: UPI completes 10 years](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2257087&reg=3&lang=2)',
      ],
    },
  ],
  faq: [
    { q: 'How many UPI transactions happened in 2025?', a: 'About 228.3 billion transactions worth ₹299.7 lakh crore, up from 172.2 billion in 2024. December 2025 was the record month, with 21.63 billion transactions.' },
    { q: 'How do UPI apps make money?', a: 'Most UPI payments carry no merchant fee, so the apps earn from what they sell alongside payments: lending, merchant devices and services, insurance and distribution.' },
    {
      q: 'What is the average UPI payment?',
      a: 'About ₹1,313 in 2025, from ₹299.7 lakh crore across 228.3 billion payments. It is getting smaller, because UPI is moving into everyday spending such as tea, groceries and auto fares.',
    },
    {
      q: 'How does UPI help small businesses get loans?',
      a: 'UPI gives a small merchant a record of transactions where there was none. Lenders use that record to underwrite credit for businesses with no formal financial history.',
    },
  ],
};

export const logisticsCost: Article = {
  slug: 'india-logistics-cost-gdp',
  title: "India's logistics cost is 7.97% of GDP. The old 14% figure was wrong",
  seoTitle: 'India Logistics Cost as a Share of GDP: What It Means',
  description:
    'India’s logistics cost is 7.97% of GDP, by the DPIIT-NCAER study, close to the US and Germany. What the average hides and where the opportunity sits now.',
  excerpt: `For years the accepted figure was that logistics cost India 13% to 14% of GDP. A government-commissioned study now puts it at 7.97%, close to the US and Germany. The average hides where the real costs are.`,
  category: 'Sector Breakdown',
  keywords: ['logistics cost India GDP', 'NCAER logistics report', 'DPIIT logistics', 'supply chain India', 'freight cost', 'logistics startups India'],
  published: '2026-09-27',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `Pitches for logistics startups in India have long opened with the same line: logistics costs the country 13% to 14% of GDP, twice what developed economies pay. The official number has since changed, and it changes the argument.`,
    },
    { type: 'h2', text: 'What is India’s logistics cost, by the DPIIT-NCAER study?' },
    {
      type: 'p',
      text: `A study by NCAER for the Department for Promotion of Industry and Internal Trade estimated India's logistics cost in FY24 at 7.97% of GDP, or ₹24.01 lakh crore. It combined secondary data with surveys of more than 500 industry users and 3,000 service providers. An earlier NCAER estimate for FY22 was 7.8% to 8.9%. For comparison the study cites the US at 8.8%, Germany at 8% and Australia at 8.6%.`,
    },
    {
      type: 'p',
      text: `The 13% to 14% figure was never measured this way, and the new estimate puts India in the same range as advanced economies. For anyone building or investing in logistics, the story of a country paying double is gone.`,
    },
    { type: 'h2', text: 'Where are logistics costs highest?' },
    {
      type: 'p',
      text: `A national average across every industry says little about any single one. Heavy, low-value goods such as cement, sand and steel spend a far larger share of their value on moving them than electronics or pharmaceuticals do. Construction, the sector I worked in at MCCS Infra and sold to at Equip9, sits at the expensive end, because freight is a large share of the value of what it moves.`,
    },
    {
      type: 'p',
      text: `The same is true by geography. A corridor between two large cities with good roads and full return loads is cheap per tonne-kilometre. A route into a smaller city, where trucks come back empty, is not.`,
    },
    { type: 'h2', text: 'Where is the opportunity for logistics startups now?' },
    {
      type: 'p',
      text: `If the national number is already reasonable, the opportunity is in specific segments and specific frictions: empty return trips, waiting time at loading points, fragmented truck ownership, and the coordination between the owner of a load and the owner of a vehicle. Those are marketplace and utilisation problems, the same kind I describe in [construction equipment rental](/articles/construction-equipment-rental-india) and in [the unit economics of an electric cab fleet](/articles/ev-cab-fleet-unit-economics-tier-2-india).`,
    },
    { type: 'h2', text: 'What I would ask a logistics startup' },
    {
      type: 'ul',
      items: [
        'Which segment and which corridor, and what logistics costs as a share of the goods moved there.',
        'Empty running before and after the product, measured in kilometres.',
        'Utilisation of the trucks or warehouses on the platform.',
        'Whether the pitch still relies on the 13% to 14% figure.',
      ],
    },
    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[DPIIT: Assessment of Logistics Cost in India (PDF)](https://www.dpiit.gov.in/static/uploads/2025/07/b6c9db15ce083fd10caa9787bf8a281f.pdf)',
        "[Maritime Gateway: India's logistics costs at 7.97% of GDP in FY24](https://www.maritimegateway.com/indias-logistics-costs-fall-to-7-97-of-gdp-in-fy-2023-24-dpiit/)",
        '[Business Standard: Logistics cost 7.8% to 8.9% of GDP in FY22, NCAER](https://www.business-standard.com/amp/economy/news/india-s-logistics-cost-between-7-8-and-8-9-of-gdp-in-fy22-ncaer-123121401099_1.html)',
      ],
    },
  ],
  faq: [
    { q: "What is India's logistics cost as a share of GDP?", a: 'A DPIIT-NCAER study estimated it at 7.97% of GDP in FY24, or ₹24.01 lakh crore, close to the US at 8.8% and Germany at 8%. The widely quoted 13% to 14% figure was not based on this kind of measurement.' },
    { q: 'Where are logistics costs highest in India?', a: 'For heavy, low-value goods such as construction materials, and on routes where trucks return empty. The national average hides large differences by industry and corridor.' },
    {
      q: 'Is India’s logistics cost really 13% to 14% of GDP?',
      a: 'No. That figure was repeated for years but was never measured this way. The DPIIT-NCAER study, which surveyed more than 500 industry users and 3,000 service providers, puts it at 7.97% for FY24.',
    },
    {
      q: 'How does India’s logistics cost compare with other countries?',
      a: 'At 7.97% of GDP it is in the same range as the figures the study cites for the US (8.8%), Australia (8.6%) and Germany (8%).',
    },
  ],
};

export const gccIndia: Article = {
  slug: 'global-capability-centres-india',
  title: 'Global capability centres are now where multinationals run strategy in India',
  seoTitle: 'Global Capability Centres in India: Scale and What They Do',
  description:
    'India has 2,117 global capability centres employing about 2.36 million people. How GCCs moved from back office to strategy and AI, and what it means for talent.',
  excerpt: `India hosts more than 2,100 global capability centres employing about 2.36 million people. They started as back offices. Many now run strategy, analytics and AI for their parent companies, and they compete for the same talent as startups.`,
  category: 'Sector Breakdown',
  keywords: ['global capability centres India', 'GCC India', 'Zinnov nasscom GCC report', 'GCC jobs', 'captive centres', 'India talent market'],
  published: '2026-09-27',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `Most discussion of careers in Indian business still centres on Indian companies and startups. A fast-growing part of the market for strategy and operations talent is the Indian arms of global companies, and the numbers show how large it has become.`,
    },
    { type: 'h2', text: 'How many GCCs are there in India?' },
    {
      type: 'p',
      text: `Zinnov and nasscom counted more than 1,700 GCCs in India in FY24, generating about $64.6 billion in revenue and employing more than 1.9 million people. Their FY26 count is 2,117 GCCs across 3,728 units, employing about 2.36 million people, with the number of GCCs up 32% since FY21. About 506 of the Forbes Global 2000 companies now run operations from India. Mid-market firms account for a growing share: more than 480 centres with over 210,000 professionals, 27% of all GCCs in India.`,
    },
    {
      type: 'table',
      head: ['Measure', 'Figure'],
      rows: [
        ['GCCs in India (FY26)', '2,117, across 3,728 units'],
        ['People employed (FY26)', 'About 2.36 million'],
        ['Revenue (FY24)', 'About $64.6 billion'],
        ['Forbes Global 2000 companies with a GCC in India', 'About 506'],
        ['Growth in number of GCCs since FY21', '32%'],
      ],
    },
    { type: 'h2', text: 'What do GCCs do? From back office to strategy' },
    {
      type: 'p',
      text: `The early centres handled processing, support and maintenance work that was cheaper to do in India. Zinnov and nasscom now describe Indian GCCs as increasingly leading AI mandates for their parent companies. The work has moved up to product, analytics, risk and strategy, which means these centres hire the same people startups and consulting firms want: people who can frame a problem, size it and make something happen across teams.`,
    },
    { type: 'h2', text: 'What GCCs mean for startups and consulting firms' },
    {
      type: 'p',
      text: `For startups, GCCs are both a competitor for talent and a customer. They pay well and offer stability, which raises the bar a startup's offer has to clear. They also buy software and services, and an Indian startup that sells into GCCs gets a buyer that already works in the Indian context.`,
    },
    {
      type: 'p',
      text: `For consulting firms, GCCs are clients that increasingly do in-house what they once bought. The work that remains is the kind that needs an outside view: transformation, controls and the design of how the centre itself operates. That is close to the process and decision-rights work I describe in [where margin leaks in Indian companies](/articles/where-margin-leaks-indian-companies).`,
    },
    { type: 'h2', text: 'What I would watch' },
    {
      type: 'ul',
      items: [
        'Whether GCC hiring keeps moving toward strategy and AI roles, or pauses with global budgets.',
        'Growth in cities beyond Bengaluru, Hyderabad and Pune, which would widen the talent market.',
        'How many startups are founded by people leaving GCCs, a new source of experienced founders.',
      ],
    },
    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[Zinnov: India GCC landscape report 2026](https://zinnov.com/centers-of-excellence/zinnov-nasscom-india-gcc-landscape-2026-report/)',
        '[Zinnov: Mid-market GCCs report 2025](https://zinnov.com/centers-of-excellence/zinnov-nasscom-mid-market-global-capability-centers-gccs-2025-report/)',
        '[nasscom: India GCC landscape report, the five-year journey](https://nasscom.in/knowledge-center/publications/india-gcc-landscape-report-5-year-journey)',
        "[Yahoo Finance: India's GCCs increasingly leading the AI mandate, nasscom-Zinnov](https://finance.yahoo.com/technology/ai/articles/india-gccs-increasingly-leading-ai-055700455.html)",
      ],
    },
  ],
  faq: [
    { q: 'How many global capability centres are there in India?', a: 'Zinnov and nasscom counted 2,117 GCCs across 3,728 units in FY26, employing about 2.36 million people, up from more than 1,700 GCCs and 1.9 million people in FY24.' },
    { q: 'What do GCCs in India do?', a: 'They began with processing and support work and now increasingly run product, analytics, risk, strategy and AI work for their parent companies.' },
    {
      q: 'How much revenue do GCCs in India generate?',
      a: 'About $64.6 billion in FY24, according to Zinnov and nasscom.',
    },
    {
      q: 'How do GCCs affect Indian startups?',
      a: 'They compete for the same strategy, product and operations people, with better pay and stability. They are also customers: an Indian startup that sells to GCCs gets a buyer that already works in the Indian context.',
    },
  ],
};

export const bikeTaxis: Article = {
  slug: 'bike-taxis-india-regulation',
  title: "Bike taxis and the Karnataka ban: regulation as a business risk",
  seoTitle: 'Bike Taxis in India: The Karnataka Ban and Its Lessons',
  description:
    'Karnataka banned bike taxis in 2025 and its High Court lifted the ban in January 2026. What the episode shows about regulatory risk in Indian mobility.',
  excerpt: `In June 2025 Rapido, Uber and Ola had to stop bike taxis across Karnataka. In January 2026 the High Court lifted the ban. For anyone in Indian mobility, the episode is a clear case study in regulatory risk.`,
  category: 'Sector Breakdown',
  keywords: ['bike taxi ban Karnataka', 'bike taxi India', 'Rapido bike taxi', 'mobility regulation India', 'regulatory risk startups', 'Motor Vehicles Act'],
  published: '2026-09-27',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `Running strategy for a cab service means paying attention to regulation as closely as to competitors, because a rule can remove a product overnight. The Karnataka bike-taxi case is the clearest recent example in Indian mobility.`,
    },
    { type: 'h2', text: 'What happened to bike taxis in Karnataka? A timeline' },
    {
      type: 'table',
      head: ['Date', 'Event'],
      rows: [
        ['2 April 2025', 'A single bench of the Karnataka High Court rules that Rapido, Ola and Uber cannot run bike taxis until the state notifies guidelines and frames rules under the Motor Vehicles Act'],
        ['16 June 2025', 'The ban takes effect after the court declines to extend relief'],
        ['June to late 2025', 'Some platforms offer bike parcel or courier services; the state argues in court that a motorcycle cannot be a transport vehicle'],
        ['January 2026', 'A division bench lifts the ban and asks operators to apply to register two-wheelers as transport vehicles'],
      ],
    },
    { type: 'h2', text: 'Why do bike taxis exist?' },
    {
      type: 'p',
      text: `A bike taxi is the cheapest motorised way to move one person through a congested city, and it gives two-wheeler owners a way to earn from a vehicle they already have. For platforms it adds supply quickly without anyone buying a car. Those are strong economics, and they are exactly why the category draws pushback from the taxi and auto trades it competes with.`,
    },
    { type: 'h2', text: 'Reading it with Push and Absorb' },
    {
      type: 'p',
      text: `For the platforms, the ban arrived as somebody else's decision, which puts it in the Absorb half of my [Push and Absorb framework](/articles/push-and-absorb-framework). It was fast, and at the time nobody could tell whether it would pass or be permanent. The framework says to state the assumption out loud and set a trigger that tells you when it was wrong. The platforms' posture, pivoting the same riders and bikes to parcel delivery, was adapt while they appealed.`,
    },
    {
      type: 'p',
      text: `Tracing back to a lever is the step that matters for anyone building in a regulated category. The layer the platforms could act on was the legal basis of the service: registration of the vehicles as transport vehicles. The January 2026 order points back to exactly that.`,
    },
    { type: 'h2', text: 'What it means for anyone building in mobility' },
    {
      type: 'ul',
      items: [
        'Know the legal basis of every product line, and which rule or court order could remove it.',
        'Keep a second use for the same supply, as the platforms did with parcels.',
        'Model a regional ban as a scenario in the financial plan, with its revenue impact and a response written in advance.',
        'Treat compliance that makes a product legally durable, such as proper vehicle registration, as part of the moat.',
      ],
    },
    {
      type: 'p',
      text: `The other big change in the sector came from competition, and I cover it in [the zero-commission shift, seen from every chair](/articles/zero-commission-shift-push-and-absorb).`,
    },
    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[LiveLaw: Karnataka High Court revokes the bike taxi ban](https://www.livelaw.in/amp/high-court/karnataka-high-court/karnataka-high-court-bike-taxi-ban-set-aside-520439)',
        '[Inc42: Relief for Rapido and Uber as Karnataka HC lifts the bike taxi ban](https://inc42.com/buzz/relief-for-rapido-uber-karnataka-hc-lifts-bike-taxi-ban/)',
        '[MediaNama: Karnataka defends the bike taxi ban](https://www.medianama.com/2025/11/223-karnataka-bike-taxi-ban-hc-motorcycles-passengers/)',
        '[Wikipedia: Motorcycle taxis in India](https://en.wikipedia.org/wiki/Motorcycle_taxis_in_India)',
      ],
    },
  ],
  faq: [
    { q: 'Are bike taxis legal in Karnataka?', a: 'A single bench of the Karnataka High Court stopped bike taxis from 16 June 2025. In January 2026 a division bench lifted the ban and asked operators to apply to register two-wheelers as transport vehicles.' },
    { q: 'How should startups handle regulatory risk?', a: 'Know the legal basis of each product, model a ban as a scenario with a written response, keep an alternative use for the same supply, and invest in the compliance that makes a product durable.' },
    {
      q: 'Why were bike taxis banned in Karnataka?',
      a: 'On 2 April 2025 the High Court ruled that Rapido, Ola and Uber could not run bike taxis until the state notified guidelines and framed rules under the Motor Vehicles Act. The ban took effect on 16 June 2025.',
    },
    {
      q: 'What did the platforms do during the ban?',
      a: 'Some offered bike parcel or courier services with the same riders and bikes while they appealed.',
    },
  ],
};

export const evCharging: Article = {
  slug: 'ev-charging-infrastructure-india',
  title: 'India has 29,000 public EV chargers. The question is where they are',
  seoTitle: 'EV Charging Infrastructure in India: Numbers and Gaps',
  description:
    'India’s public EV charging network grew from 5,151 stations in 2022 to about 29,300 in 2025. Why location matters more than the count, especially for fleets.',
  excerpt: `Public EV charging stations in India grew more than fivefold in under three years, to about 29,300. For fleets, the count matters less than where the chargers sit and how busy they are.`,
  category: 'Sector Breakdown',
  keywords: ['EV charging stations India', 'public charging infrastructure', 'charge point operators India', 'EV fleet charging', 'PM E-DRIVE charging', 'BEE'],
  published: '2026-09-27',
  updated: '2026-12-24',
  blocks: [
    {
      type: 'p',
      text: `For an electric fleet, charging sits behind every expansion decision. The national numbers have grown fast, and they still leave the questions a fleet operator actually has to answer.`,
    },
    { type: 'h2', text: 'How many public EV chargers does India have?' },
    {
      type: 'p',
      text: `The Ministry of Power reported 29,277 public charging stations run by 83 charge point operators as of 2025. The count grew from 5,151 in December 2022 to 25,202 in December 2024 and about 29,300 by August 2025. The PM E-DRIVE scheme set aside ₹2,000 crore for public charging, and the Bureau of Energy Efficiency is the central agency for the rollout.`,
    },
    {
      type: 'p',
      text: `That is more than five times as many stations in under three years. Set against India's EV sales, which I cover in [India's EV transition is running on three wheels](/articles/india-ev-adoption-two-three-wheelers), it is still a thin network, and most electric two- and three-wheelers charge at home or at the owner's base.`,
    },
    { type: 'h2', text: 'Why charger location matters more than the count' },
    {
      type: 'p',
      text: `A commercial vehicle charges where it rests: at a depot, a driver's home or a stand between shifts. A public charger on a highway or in a mall car park helps a private car on a long trip and does little for a cab that needs to charge between rides in the city. For fleets, the useful network is the one near where the vehicles already stop.`,
    },
    {
      type: 'p',
      text: `Chargers also have their own utilisation problem. A charger is a fixed asset that earns only when a vehicle is plugged in, the same economics as a dark store or a cab. A charger in the wrong place stays idle and loses money, which is why operators cluster them where demand already exists.`,
    },
    { type: 'h2', text: 'How should an electric fleet plan its charging?' },
    {
      type: 'ul',
      items: [
        'Plan charging around where the vehicles rest, and treat public charging as backup.',
        'Count charging time as lost earning time, so it enters the utilisation calculation.',
        'Model electricity cost per kilometre at depot rates and at public rates separately.',
        'In a smaller city, expect to build or arrange most charging yourself.',
      ],
    },
    { type: 'h2', text: 'Sources' },
    {
      type: 'ul',
      items: [
        '[EVINDIA: India gets 27,000+ EV charging stations in 2025](https://evindia.online/news/india-gets-27000-ev-charging-stations-in-2025-report)',
        "[ORF: Charging infrastructure, the missing link in India's EV transition](https://www.orfonline.org/research/charging-infrastructure-the-missing-link-in-india-s-evs-transition)",
        '[Ministry of Heavy Industries: PM E-DRIVE operational guidelines for public charging (PDF)](https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf)',
      ],
    },
  ],
  faq: [
    { q: 'How many public EV charging stations are there in India?', a: 'About 29,300 as of August 2025, run by 83 charge point operators according to the Ministry of Power, up from 5,151 in December 2022.' },
    { q: 'How should an EV fleet plan charging?', a: 'Around where the vehicles rest, such as depots and driver homes, with public charging as backup, and with charging time counted as lost earning time in the utilisation model.' },
    {
      q: 'Is India’s public charging network big enough for its EVs?',
      a: 'It is still thin against the number of EVs being sold. Most electric two- and three-wheelers charge at home or at the owner’s base, so public stations matter most for cars on long trips and as backup for fleets.',
    },
    {
      q: 'Why do some EV charging stations lose money?',
      a: 'A charger is a fixed asset that earns only when a vehicle is plugged in. One in the wrong place stays idle, which is why operators cluster them where demand already exists.',
    },
  ],
};
