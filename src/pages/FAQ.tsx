import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import AffiliateWidget from "@/components/AffiliateWidget";
import HeroSection from "@/components/HeroSection";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { InfoBox, WarningBox } from "@/components/InfoBox";

const FAQ = () => {
  const breadcrumbSchema =
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://kos-car-rental.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "FAQ",
        "item": "https://kos-car-rental.com/kos-car-rental-faq"
      }
    ]
  };

  const faqSchema =
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does it cost to rent a car on Kos in 2026?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kos rental prices in 2026 start from about €9-12 per day for a Fiat Panda, Hyundai i10, Nissan Micra, Toyota Aygo, Citroen C1, or Opel Corsa in the low season, while a Renault Clio, Citroen C3, Kia Picanto, or Seat León can reach €35-45 per day in peak August. A Dacia Duster, Kia Stonic, or VW Taigo for beach routes and family trips often costs €30-50 in April-May and €65-85 in July-August, based on recent aggregator listings and local brokers such as Autoway Kos, Costas Car Rental, and Geo Rent A Car. Costas Car Rental’s own 2026 list (1 April to 30 November) starts at €25 per day for a Fiat Panda, €46 for a Kia Stonic, and €60 for a VW Taigo. Automatic cars are still a minority on Kos, so booking at least 4 weeks ahead is sensible if you need one for an arrival at KGS or a late-night pick-up from the arrivals hall. Kos Town, Mastichari, Kardamena, Tigaki, Marmari, Kefalos, Antimachia, Lambi, and Psalidi all show stronger peak pricing in summer because the island’s fleet is limited and demand rises quickly. Sixt, Hertz, Avis, Europcar, Enterprise, Thrifty, Firefly, Goldcar, and Alma often list higher rates for automatics and larger SUVs than local firms such as Trust Kos, Rentacar-Kos, Eco Rentals, Ilias Rentals, Exer, and IdealRentals."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need an International Driving Permit (IDP) to rent a car on Kos?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kos rental agencies do not require an IDP for drivers with an EU or EEA licence, and Greek Law 5209/2025 Article 98 §3 (FEK A 100, 13 Jun 2025) also accepts licences from the UK, US, Canada, Australia, and Gibraltar without an additional permit, although Geo Rent A Car and Rentacar-Kos still ask non-EU drivers for an IDP in their own terms. Kos companies such as Autoway Kos, King of Rent a Car, and Kosmos still require the original physical licence at the counter, plus a passport or ID card, especially at Kos International Airport and at off-airport desks in Kos Town or Mastichari. For drivers from other countries, Greek law requires both the original licence and a valid IDP, so the counter agent can verify eligibility before issuing the rental agreement. Kos travellers should also expect EES (Entry/Exit System) biometric border checks, fully in operation since 10 April 2026, to affect airport timing at KGS, because queues at the arrivals hall can lengthen the time between landing and vehicle handover. Your driving in Kos guide covers the practical rules for road signs, speed limits, and roundabouts across the island."
        }
      },
      {
        "@type": "Question",
        "name": "Can I drive my Kos rental onto the Bodrum ferry?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, Kos rental cars are not allowed on the ferry to Bodrum, Turkey, and that ban applies to agencies such as Autoway Kos, Costas Car Rental, Geo Rent A Car, and King of Rent a Car as well as international brands like Hertz and Europcar. A cross-border trip outside Greece usually voids the contract, cancels CDW and FDW protection, and can leave the renter responsible for the full excess or deductible if the vehicle is damaged or not returned. Some contracts also permit GPS tracking checks, so an unauthorised exit from Kos or the Dodecanese can be detected by the operator. For island travel, Kos drivers should keep the vehicle on Greek ferries only when the contract explicitly allows it, and most Kos contracts do not allow any non-EU border crossing. See the practical port-side options on our Mastichari Port car rental page if you plan to arrive by ferry instead of flying into KGS."
        }
      },
      {
        "@type": "Question",
        "name": "What's the deposit (security hold) on a Kos rental?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kos rental deposits are usually taken as a preauthorisation on the main driver’s credit card, and economy cars commonly require about €290-€390 while larger SUVs and premium models can reach €1,000 or more. Local terms vary widely: Eco Rentals lists €300-€500, Exer €800-€1,800 depending on category, while King of Rent a Car and Geo Rent A Car take no deposit. Autoway Kos, Trust Kos, and Exer typically require the card to be in the driver’s name, and local desks often reject debit cards and American Express even when the booking platform accepted them online. A deposit is not the same as a charge: the money is held as a security hold until the car is returned and the inspection is completed. Kos travellers who want lower risk should ask whether the quote includes CDW, SCDW, FDW, or zero excess, because those products can reduce the amount blocked on the card or reduce the deductible if damage occurs. The exact hold depends on car class, age rules, and whether the booking is made through Localrent or a direct local agency like Kosmos or Rentacar-Kos."
        }
      },
      {
        "@type": "Question",
        "name": "Can I drive to Cavo Paradiso in a compact car?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, Kos drivers should not take a standard compact car to Cavo Paradiso because the last stretch is a steep unpaved track that is better suited to a 4x4 such as a Suzuki Jimny or a Dacia Duster. Many rentals on Kos, including some vehicles from Eco Rentals and IdealRentals, use GPS tracking or inspection photos to flag off-road use, and damage on dirt roads can lead to a fixed extraction fee or a full repair bill. A compact hatchback like a Fiat Panda, Toyota Aygo, Hyundai i10, Citroen C1, or Kia Picanto is better reserved for asphalt routes to Kos Town, Tigaki, Marmari, or Psalidi. The same warning applies to other rough-access beaches around Agios Theologos, Camel Beach, Paradise Beach, Therma Beach, Limnionas, Agios Stefanos, Exotic Beach, and Lagada Beach, where surface quality can change after wind or rain. For route planning by coast and beach type, use our Kos beaches by car guide."
        }
      },
      {
        "@type": "Question",
        "name": "What are the parking fines in Kos Town?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kos Town parking fines follow the national road code, Law 5209/2025, as amended by Law 5370/2026: since 22 December 2026, stopping on a yellow edge line, double parking or leaving too little room for traffic costs €60 with no licence withdrawal, while parking on a pavement or square costs €150 plus a 20-day withdrawal. The ticket is payable within eight months of notification, at ELTA or the municipality cashier using OTA CODE 5433. Blue-zone parking in central Kos Town usually costs €1-2 per hour, while white-zone parking is free but scarce in July and August after about 9:00 AM. The police and municipal wardens focus on the busiest streets near the harbour, Eleftherias Square, and the old town pedestrian area. Kos drivers who visit Mandraki, the harbour district, or the central market should budget for parking rather than assuming a free space will be available. This rule is especially important for visitors staying in Lambi, Psalidi, or near Alikes salt lake, because day-trippers fill the central streets quickly during summer."
        }
      },
      {
        "@type": "Question",
        "name": "What's the young-driver / senior surcharge on Kos?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kos rental companies usually charge a daily young-driver fee of about €9-10 for drivers under 25, and some agencies also add a senior surcharge for drivers aged 71-80. Exer charges €9 per day for ages 21 to 23 and caps the young-driver fee at €90 total per rental, while Autoway Kos applies its own age-based fee structure for older drivers and may require a higher excess on some vehicle groups. The minimum rental age on Kos is usually 21, but King of Rent a Car and Geo Rent A Car set it at 23, and some companies such as Ilias Rentals may require at least one year of licence holding before handover, while King of Rent a Car asks for two. Kos travellers should check the age policy before booking a Fiat Talento, Toyota Proace, or larger family vehicle, because age rules can differ by category and by insurance package. If you are comparing options from Sixt, Hertz, Avis, Europcar, or Enterprise, read the age surcharge line in the final price rather than the headline rate."
        }
      },
      {
        "@type": "Question",
        "name": "Can I fly into KGS late and still collect my car?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, late car collection at Kos International Airport (KGS) is possible if the pick-up is arranged in advance, and most desks at the arrivals hall close around 21:00. Fraport Greece manages the airport, and after-hours collection usually costs about €20-25, with Autoway Kos advertising a €25 flat fee for out-of-hours handover and Exer listing €40 between 22:01 and 06:59. If your flight lands late but the booking includes your flight number, a meet-and-greet agent or shuttle bus operator can usually adjust the timing more safely than a self-service pickup. Kos travellers should also note that a delay of more than 60 minutes without a flight number can be treated as a no-show by some agencies, especially at peak times in July and August. Our Kos Airport car rental guide compares airport desks, shuttle collection, and late-night returns in more detail."
        }
      },
      {
        "@type": "Question",
        "name": "Is Kos Town drivable or should I leave the car at the hotel?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kos Town is drivable, but most visitors should park outside the historic core and explore on foot because the streets near Eleftherias Square are narrow, busy with bicycles, and have very limited parking. White-zone spaces in central Kos Town are usually gone by 9:00 AM in July and August, while the more practical plan is to leave the car near the hotel in Lambi, Psalidi, or Mandraki and walk into the centre. A short walk is also safer for your rental contract because minor scrapes in tight streets are often excluded from basic CDW if negligence is involved. Kos rental firms such as Costas Car Rental, Geo Rent A Car, and Trust Kos generally recommend the same approach for old-town visits, especially if you are driving a larger car like a Seat León or Dacia Duster. If your stay is mostly urban, a compact model such as a Renault Clio, Opel Corsa, or Citroen C3 is easier to park than a family SUV."
        }
      },
      {
        "@type": "Question",
        "name": "What happens if I damage the car on a gravel road to a beach?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You are usually responsible for the full repair cost if you damage a rental car on an unpaved road in Kos, because most contracts void CDW, SCDW, and FDW on non-asphalt surfaces. Autoway Kos states that coverage applies only on asphalt roads, and many local agencies including Kosmos, Eco Rentals, and Rentacar-Kos use the same rule to exclude undercarriage, tyre, and suspension damage. If the contract includes zero excess for paved-road incidents, that promise does not normally survive gravel-road use, off-road parking, or beach-track driving. Kos drivers heading to remote shores such as Limnionas, Agios Stefanos, Exotic Beach, Lagada Beach, or the rough track above Cavo Paradiso should choose a vehicle that matches the route and keep the signed terms in the glovebox. The safest way to compare coverage is to check the exact insurance wording before leaving Kos International Airport, the Kos Town office, or the shuttle bus stop."
        }
      }
    ]
  };

  return (
    <Layout>
      <SEOHead title="Kos Car Rental FAQ: Prices, IDP, Deposits & After-Hours" description="Answers to the 10 most common Kos car rental questions: pricing, IDP, deposits, insurance, Bodrum ferry, parking fines."
        canonical="https://kos-car-rental.com/kos-car-rental-faq/"
      />

      <Breadcrumbs items={[{ label: "FAQ" }]} />

      <HeroSection
        title="Ten Questions Every Renter Asks Before Landing at KGS"
        subtitle={<><p className="text-white drop-shadow-md">Straight answers on pricing, IDP rules, deposits, insurance on gravel, the Bodrum ferry, parking fines, and after-hours pickup.</p></>}
        image="/16.webp"
        imageAlt="Rental car keys and contract on a desk with a view of a Greek fishing village"
        ctaText="Compare Car Rental Deals"
        ctaHref="#compare-cars"
      />
      <AffiliateWidget />

      <section className="container mx-auto max-w-4xl px-4 py-10 mt-8">
      <FAQSection
        items={[
          { question: "How much does it cost to rent a car on Kos in 2026?", answer: "Kos rental prices in 2026 start from about €9-12 per day for a Fiat Panda, Hyundai i10, Nissan Micra, Toyota Aygo, Citroen C1, or Opel Corsa in the low season, while a Renault Clio, Citroen C3, Kia Picanto, or Seat León can reach €35-45 per day in peak August. A Dacia Duster, Kia Stonic, or VW Taigo for beach routes and family trips often costs €30-50 in April-May and €65-85 in July-August, based on recent aggregator listings and local brokers such as Autoway Kos, Costas Car Rental, and Geo Rent A Car. Costas Car Rental’s own 2026 list (1 April to 30 November) starts at €25 per day for a Fiat Panda, €46 for a Kia Stonic, and €60 for a VW Taigo. Automatic cars are still a minority on Kos, so booking at least 4 weeks ahead is sensible if you need one for an arrival at KGS or a late-night pick-up from the arrivals hall. Kos Town, Mastichari, Kardamena, Tigaki, Marmari, Kefalos, Antimachia, Lambi, and Psalidi all show stronger peak pricing in summer because the island’s fleet is limited and demand rises quickly. Sixt, Hertz, Avis, Europcar, Enterprise, Thrifty, Firefly, Goldcar, and Alma often list higher rates for automatics and larger SUVs than local firms such as Trust Kos, Rentacar-Kos, Eco Rentals, Ilias Rentals, Exer, and IdealRentals." },
          { question: "Do I need an International Driving Permit (IDP) to rent a car on Kos?", answer: "Kos rental agencies do not require an IDP for drivers with an EU or EEA licence, and Greek Law 5209/2025 Article 98 §3 (FEK A 100, 13 Jun 2025) also accepts licences from the UK, US, Canada, Australia, and Gibraltar without an additional permit, although Geo Rent A Car and Rentacar-Kos still ask non-EU drivers for an IDP in their own terms. Kos companies such as Autoway Kos, King of Rent a Car, and Kosmos still require the original physical licence at the counter, plus a passport or ID card, especially at Kos International Airport and at off-airport desks in Kos Town or Mastichari. For drivers from other countries, Greek law requires both the original licence and a valid IDP, so the counter agent can verify eligibility before issuing the rental agreement. Kos travellers should also expect EES (Entry/Exit System) biometric border checks, fully in operation since 10 April 2026, to affect airport timing at KGS, because queues at the arrivals hall can lengthen the time between landing and vehicle handover. Your <a href=\"/driving-in-kos/\" className=\"text-primary underline hover:text-accent\">driving in Kos</a> guide covers the practical rules for road signs, speed limits, and roundabouts across the island." },
          { question: "Can I drive my Kos rental onto the Bodrum ferry?", answer: "No, Kos rental cars are not allowed on the ferry to Bodrum, Turkey, and that ban applies to agencies such as Autoway Kos, Costas Car Rental, Geo Rent A Car, and King of Rent a Car as well as international brands like Hertz and Europcar. A cross-border trip outside Greece usually voids the contract, cancels CDW and FDW protection, and can leave the renter responsible for the full excess or deductible if the vehicle is damaged or not returned. Some contracts also permit GPS tracking checks, so an unauthorised exit from Kos or the Dodecanese can be detected by the operator. For island travel, Kos drivers should keep the vehicle on Greek ferries only when the contract explicitly allows it, and most Kos contracts do not allow any non-EU border crossing. See the practical port-side options on our <a href=\"/ferry-to-kos/\" className=\"text-primary underline hover:text-accent\">Mastichari Port car rental</a> page if you plan to arrive by ferry instead of flying into KGS." },
          { question: "What's the deposit (security hold) on a Kos rental?", answer: "Kos rental deposits are usually taken as a preauthorisation on the main driver’s credit card, and economy cars commonly require about €290-€390 while larger SUVs and premium models can reach €1,000 or more. Local terms vary widely: Eco Rentals lists €300-€500, Exer €800-€1,800 depending on category, while King of Rent a Car and Geo Rent A Car take no deposit. Autoway Kos, Trust Kos, and Exer typically require the card to be in the driver’s name, and local desks often reject debit cards and American Express even when the booking platform accepted them online. A deposit is not the same as a charge: the money is held as a security hold until the car is returned and the inspection is completed. Kos travellers who want lower risk should ask whether the quote includes CDW, SCDW, FDW, or zero excess, because those products can reduce the amount blocked on the card or reduce the deductible if damage occurs. The exact hold depends on car class, age rules, and whether the booking is made through Localrent or a direct local agency like Kosmos or Rentacar-Kos." },
          { question: "Can I drive to Cavo Paradiso in a compact car?", answer: "No, Kos drivers should not take a standard compact car to Cavo Paradiso because the last stretch is a steep unpaved track that is better suited to a 4x4 such as a Suzuki Jimny or a Dacia Duster. Many rentals on Kos, including some vehicles from Eco Rentals and IdealRentals, use GPS tracking or inspection photos to flag off-road use, and damage on dirt roads can lead to a fixed extraction fee or a full repair bill. A compact hatchback like a Fiat Panda, Toyota Aygo, Hyundai i10, Citroen C1, or Kia Picanto is better reserved for asphalt routes to Kos Town, Tigaki, Marmari, or Psalidi. The same warning applies to other rough-access beaches around Agios Theologos, Camel Beach, Paradise Beach, Therma Beach, Limnionas, Agios Stefanos, Exotic Beach, and Lagada Beach, where surface quality can change after wind or rain. For route planning by coast and beach type, use our <a href=\"/kos-beaches-by-car/\" className=\"text-primary underline hover:text-accent\">Kos beaches by car</a> guide." },
          { question: "What are the parking fines in Kos Town?", answer: "Kos Town parking fines follow the national road code, Law 5209/2025, as amended by Law 5370/2026: since 22 December 2026, stopping on a yellow edge line, double parking or leaving too little room for traffic costs €60 with no licence withdrawal, while parking on a pavement or square costs €150 plus a 20-day withdrawal. The ticket is payable within eight months of notification, at ELTA or the municipality cashier using OTA CODE 5433. Blue-zone parking in central Kos Town usually costs €1-2 per hour, while white-zone parking is free but scarce in July and August after about 9:00 AM. The police and municipal wardens focus on the busiest streets near the harbour, Eleftherias Square, and the old town pedestrian area. Kos drivers who visit Mandraki, the harbour district, or the central market should budget for parking rather than assuming a free space will be available. This rule is especially important for visitors staying in Lambi, Psalidi, or near Alikes salt lake, because day-trippers fill the central streets quickly during summer." },
          { question: "What's the young-driver / senior surcharge on Kos?", answer: "Kos rental companies usually charge a daily young-driver fee of about €9-10 for drivers under 25, and some agencies also add a senior surcharge for drivers aged 71-80. Exer charges €9 per day for ages 21 to 23 and caps the young-driver fee at €90 total per rental, while Autoway Kos applies its own age-based fee structure for older drivers and may require a higher excess on some vehicle groups. The minimum rental age on Kos is usually 21, but King of Rent a Car and Geo Rent A Car set it at 23, and some companies such as Ilias Rentals may require at least one year of licence holding before handover, while King of Rent a Car asks for two. Kos travellers should check the age policy before booking a Fiat Talento, Toyota Proace, or larger family vehicle, because age rules can differ by category and by insurance package. If you are comparing options from Sixt, Hertz, Avis, Europcar, or Enterprise, read the age surcharge line in the final price rather than the headline rate." },
          { question: "Can I fly into KGS late and still collect my car?", answer: "Yes, late car collection at Kos International Airport (KGS) is possible if the pick-up is arranged in advance, and most desks at the arrivals hall close around 21:00. Fraport Greece manages the airport, and after-hours collection usually costs about €20-25, with Autoway Kos advertising a €25 flat fee for out-of-hours handover and Exer listing €40 between 22:01 and 06:59. If your flight lands late but the booking includes your flight number, a meet-and-greet agent or shuttle bus operator can usually adjust the timing more safely than a self-service pickup. Kos travellers should also note that a delay of more than 60 minutes without a flight number can be treated as a no-show by some agencies, especially at peak times in July and August. Our <a href=\"/kos-airport-car-rental/\" className=\"text-primary underline hover:text-accent\">Kos Airport car rental</a> guide compares airport desks, shuttle collection, and late-night returns in more detail." },
          { question: "Is Kos Town drivable or should I leave the car at the hotel?", answer: "Kos Town is drivable, but most visitors should park outside the historic core and explore on foot because the streets near Eleftherias Square are narrow, busy with bicycles, and have very limited parking. White-zone spaces in central Kos Town are usually gone by 9:00 AM in July and August, while the more practical plan is to leave the car near the hotel in Lambi, Psalidi, or Mandraki and walk into the centre. A short walk is also safer for your rental contract because minor scrapes in tight streets are often excluded from basic CDW if negligence is involved. Kos rental firms such as Costas Car Rental, Geo Rent A Car, and Trust Kos generally recommend the same approach for old-town visits, especially if you are driving a larger car like a Seat León or Dacia Duster. If your stay is mostly urban, a compact model such as a Renault Clio, Opel Corsa, or Citroen C3 is easier to park than a family SUV." },
          { question: "What happens if I damage the car on a gravel road to a beach?", answer: "You are usually responsible for the full repair cost if you damage a rental car on an unpaved road in Kos, because most contracts void CDW, SCDW, and FDW on non-asphalt surfaces. Autoway Kos states that coverage applies only on asphalt roads, and many local agencies including Kosmos, Eco Rentals, and Rentacar-Kos use the same rule to exclude undercarriage, tyre, and suspension damage. If the contract includes zero excess for paved-road incidents, that promise does not normally survive gravel-road use, off-road parking, or beach-track driving. Kos drivers heading to remote shores such as Limnionas, Agios Stefanos, Exotic Beach, Lagada Beach, or the rough track above Cavo Paradiso should choose a vehicle that matches the route and keep the signed terms in the glovebox. The safest way to compare coverage is to check the exact insurance wording before leaving Kos International Airport, the Kos Town office, or the shuttle bus stop." }
        ]}
      />
      </section>

      <div className="flex justify-center pb-12 pt-8">
        <a href="/#compare-cars" className="cta-button">Compare Car Rental Deals</a>
      </div>
    </Layout>
  );
};

export default FAQ;
