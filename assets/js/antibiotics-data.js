(() => {
  const entries = [
    {
      type: "antibiotics",
      title: "Amoxicillin",
      summary: "A penicillin antibiotic used for selected bacterial infections, including acute otitis media.",
      keywords: "antibiotic amoxicillin acute otitis media ear infection child adult dose duration capsule tablet oral suspension fridge refrigerate",
      audienceDoses: {
        adults: [
          "Acute otitis media, when an antibiotic is appropriate: 500 mg by mouth three times daily for 5 to 7 days. Confirm the adult regimen against current local guidance and the prescriber's directions.",
        ],
        children: [
          "Acute otitis media: 1 month to 11 months, 125 mg three times daily; 1 year to 4 years, 250 mg three times daily; 5 years to 17 years, 500 mg three times daily. Treat for 5 to 7 days as prescribed. Confirm the child's age, weight, exact product strength and prescribed dose; do not calculate from an adult dose.",
        ],
      },
      sections: [
        ["Drug class", "Aminopenicillin beta-lactam antibiotic."],
        ["Mechanism of action", "Amoxicillin is a beta-lactam antibiotic that binds penicillin-binding proteins and inhibits bacterial cell-wall synthesis, leading to bacterial cell death."],
        ["Indications", "NICE example: acute otitis media when clinical assessment indicates an antibiotic (many cases need no antibiotic or a back-up prescription). Amoxicillin is also used for other bacterial infections, but those regimens are indication-specific and are not covered here."],
        ["Formulations", "Capsules or tablets commonly contain 250 mg or 500 mg. Oral suspension is commonly 125 mg/5 mL or 250 mg/5 mL. Check the dispensed product's exact strength before calculating a liquid volume."],
        ["Counselling and storage", "Space doses evenly and complete the prescribed course. It can be taken with or without food. Shake liquid well and measure with an oral syringe. Some reconstituted amoxicillin suspensions must be refrigerated at 2–8°C and used within 7 days; storage differs by manufacturer, so follow the dispensing label and discard date. Do not assume all products have identical storage instructions."],
        ["Important cautions and side effects", "Avoid with a history of serious penicillin/amoxicillin allergy. Check renal function, previous antibiotic-associated jaundice/liver problems, infectious mononucleosis and interactions (for example, warfarin or methotrexate). Nausea, diarrhoea and rash can occur. Facial/throat swelling, breathing difficulty or collapse is an emergency; severe rash or persistent diarrhoea needs prompt assessment."],
        ["Safety-netting", "For acute otitis media, seek medical advice if symptoms worsen rapidly, the person becomes very unwell or improvement has not started after 3 days. Urgent assessment is needed for swelling or redness behind the ear, facial weakness, neck stiffness, confusion or marked drowsiness."],
        ["Further resources", "NICE NG91: Otitis media (acute), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng91/chapter/Recommendations"],
      ],
    },
    {
      type: "antibiotics",
      title: "Phenoxymethylpenicillin (penicillin V)",
      summary: "A penicillin antibiotic used for selected sore-throat and acute-sinusitis presentations.",
      keywords: "antibiotic phenoxymethylpenicillin penicillin V sore throat tonsillitis pharyngitis sinusitis rhinosinusitis adult child dose duration tablet solution suspension fridge refrigerate",
      audienceDoses: {
        adults: [
          "Acute sore throat, if an antibiotic is indicated: 500 mg four times daily or 1 g twice daily for 5 to 10 days, as prescribed. Five days may be enough for symptom cure; 10 days may improve microbiological cure.",
          "Acute sinusitis, when an antibiotic is appropriate: 500 mg four times daily for 5 days.",
        ],
        children: [
          "Acute sore throat: 1 month to 11 months, 62.5 mg four times daily or 125 mg twice daily; 1 to 5 years, 125 mg four times daily or 250 mg twice daily; 6 to 11 years, 250 mg four times daily or 500 mg twice daily; 12 to 17 years, 500 mg four times daily or 1 g twice daily. Course: 5 to 10 days as prescribed.",
          "Acute sinusitis: 1 month to 11 months, 62.5 mg four times daily; 1 to 5 years, 125 mg four times daily; 6 to 11 years, 250 mg four times daily; 12 to 17 years, 500 mg four times daily. Course: 5 days.",
        ],
      },
      sections: [
        ["Drug class", "Natural penicillin beta-lactam antibiotic."],
        ["Mechanism of action", "Phenoxymethylpenicillin is a beta-lactam antibiotic that binds penicillin-binding proteins and inhibits bacterial cell-wall synthesis."],
        ["Indications", "Selected cases of acute sore throat and acute sinusitis, only when clinical assessment and current guidance support antibiotic treatment. Most sore throats and acute sinusitis episodes are viral and do not need antibiotics."],
        ["Formulations", "250 mg tablets and oral solution, commonly 125 mg/5 mL or 250 mg/5 mL. Check the bottle strength and prescribed volume."],
        ["Counselling and storage", "Take on an empty stomach: ideally at least 30 minutes before food or at least 2 hours after food. Space doses evenly and use the measured dose. Reconstituted oral solutions for some products require refrigeration and have a short in-use period (often 7 days); check the exact pharmacy label for fridge instructions and the discard date."],
        ["Important cautions and side effects", "Avoid with a history of serious penicillin allergy; check renal impairment and interacting medicines. It does not treat viral infections. Nausea, diarrhoea and rash can occur. Facial/throat swelling, breathing difficulty or collapse is an emergency; severe rash or persistent diarrhoea needs prompt assessment."],
        ["Safety-netting", "For sore throat, seek review if rapidly worsening, very unwell or not starting to improve within 3 to 5 days after starting an antibiotic. For sinusitis, seek urgent assessment for eye swelling, visual change, severe frontal headache, meningism, confusion or neurological symptoms."],
        ["Further resources", "NICE NG84: Sore throat (acute); NICE NG79: Sinusitis (acute).", "https://www.nice.org.uk/guidance/ng84/chapter/Recommendations"],
        ["Sinusitis guidance", "NICE NG79: Sinusitis (acute), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng79/chapter/Recommendations"],
      ],
    },
    {
      type: "antibiotics",
      title: "Doxycycline",
      summary: "A tetracycline antibiotic used for selected bacterial infections; here, an alternative for acute sinusitis in eligible people aged 12 and over.",
      keywords: "antibiotic doxycycline sinusitis rhinosinusitis adult child dose duration tablet capsule pregnancy",
      audienceDoses: {
        adults: [
          "Acute sinusitis when an antibiotic is appropriate and penicillin is unsuitable: 200 mg on day 1, then 100 mg once daily on days 2 to 5 (5 days total).",
        ],
        children: [
          "For acute sinusitis, NICE includes doxycycline as an option from age 12 years: 200 mg on day 1, then 100 mg once daily on days 2 to 5 (5 days total). It is not suitable under 12 years. Check the individual prescription and product information.",
        ],
      },
      sections: [
        ["Drug class", "Tetracycline antibiotic."],
        ["Mechanism of action", "Doxycycline binds the bacterial 30S ribosomal subunit and inhibits protein synthesis, usually producing a bacteriostatic effect."],
        ["Indications", "An alternative for acute sinusitis when an antibiotic is indicated and penicillin is unsuitable, for adults and eligible people aged 12 years and over. It is not a treatment for a routine viral cold or uncomplicated sinusitis that does not meet antibiotic criteria."],
        ["Formulations", "Usually 100 mg capsules or tablets; dispersible tablets are available for some products. Follow the specific product directions."],
        ["Counselling and storage", "Swallow with a full glass of water while sitting or standing, and stay upright for at least 30 minutes; do not take immediately before bed. Separate from antacids and iron, calcium or magnesium products as directed by the leaflet. It may increase sun sensitivity, so use suitable sun protection. Store as stated on the pack (commonly below 25°C); do not refrigerate unless the product label specifically says to."],
        ["Important cautions and side effects", "Avoid in pregnancy and in children under 12 years; seek prescriber advice if breastfeeding. Check interactions and history of oesophageal problems. Nausea, diarrhoea, oesophageal irritation and photosensitivity can occur. Severe allergic reaction, severe rash or painful/difficult swallowing needs prompt assessment."],
        ["Safety-netting", "For sinusitis, seek medical advice if symptoms worsen rapidly, the person becomes systemically very unwell or symptoms do not start improving within 3 to 5 days of antibiotic treatment. Eye swelling, visual change, severe frontal headache, meningism or neurological symptoms need urgent assessment."],
        ["Further resources", "NICE NG79: Sinusitis (acute), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng79/chapter/Recommendations"],
      ],
    },
    {
      type: "antibiotics",
      title: "Lymecycline",
      summary: "A tetracycline antibiotic used with topical treatment for moderate to severe acne in people aged 12 years and over.",
      keywords: "antibiotic lymecycline tetracycline acne spots adult child adolescent dose duration capsule pregnancy breastfeeding photosensitivity",
      audienceDoses: {
        adults: [
          "Moderate to severe acne: 408 mg by mouth once daily as part of a 12-week treatment course, alongside an appropriate topical non-antibiotic treatment. Review at 12 weeks; do not continue routinely without review.",
        ],
        children: [
          "Acne in adolescents aged 12 to 17 years: 408 mg by mouth once daily as part of a 12-week course, alongside an appropriate topical non-antibiotic treatment and under prescriber supervision. Do not use in children under 12 years. Review response and adverse effects at 12 weeks.",
        ],
      },
      sections: [
        ["Drug class", "Tetracycline antibiotic."],
        ["Mechanism of action", "Binds the bacterial 30S ribosomal subunit and inhibits protein synthesis. In acne, it reduces Cutibacterium acnes and inflammation."],
        ["Indications", "NICE NG198 includes oral lymecycline as one option for moderate to severe acne as part of a 12-week combination treatment with topical adapalene/benzoyl peroxide. Do not use oral antibiotic monotherapy or combine an oral antibiotic with a topical antibiotic. It is not for immediate treatment of individual spots."],
        ["Formulations", "408 mg capsules (equivalent to 300 mg tetracycline base). Check the product leaflet and prescription; do not substitute strengths or another tetracycline without prescriber advice."],
        ["Counselling and storage", "Swallow the capsule whole with a full glass of water; take it at a consistent time and remain upright after taking it to reduce oesophageal irritation. Separate the dose from antacids and supplements containing iron, calcium, magnesium, zinc or aluminium as directed by the leaflet or pharmacist. Use sun protection because photosensitivity can occur. Store as stated on the pack."],
        ["Important cautions and side effects", "Do not use during pregnancy or in children under 12 years because tetracyclines can affect developing teeth and bones. Seek prescriber advice if breastfeeding, planning pregnancy, or if there is significant kidney/liver disease. Do not take with oral retinoids such as isotretinoin unless specifically directed due to risk of raised intracranial pressure. Nausea, diarrhoea, headache, thrush and sun sensitivity can occur; severe headache with visual disturbance, painful swallowing, a severe rash or allergic symptoms needs urgent review."],
        ["Safety-netting", "Review acne response, tolerability and mental wellbeing at 12 weeks. If clear, stop the oral antibiotic and continue suitable topical maintenance. If improved but not clear, a prescriber may continue the antibiotic with topical treatment for up to another 12 weeks; longer antibiotic use should be exceptional, reviewed regularly and stopped as soon as possible. Seek clinical review for scarring, severe distress or worsening acne."],
        ["Further resources", "NICE NG198: Acne vulgaris — recommendations.", "https://www.nice.org.uk/guidance/ng198/chapter/Recommendations"],
        ["Medicine information", "NHS: Lymecycline — how and when to take it.", "https://www.nhs.uk/medicines/lymecycline/how-and-when-to-take-lymecycline/"],
        ["Medicine information", "NICE BNFC: Lymecycline.", "https://bnfc.nice.org.uk/drugs/lymecycline/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Levofloxacin",
      summary: "A fluoroquinolone reserved for severe community-acquired pneumonia when other recommended antibiotics are inappropriate.",
      keywords: "antibiotic levofloxacin fluoroquinolone severe community acquired pneumonia adult child dose duration interactions tendon neuropathy QT",
      audienceDoses: {
        adults: [
          "High-severity community-acquired pneumonia with penicillin allergy, only when other commonly recommended antibiotics are inappropriate and following clinical assessment: 500 mg by mouth or intravenously twice daily for 5 days. This is a restricted-use specialist/clinician decision, not a routine alternative. Check current NICE NG250 and local microbiology guidance.",
        ],
        children: [
          "Do not use systemic levofloxacin in children or young people under 18 years for this guide. Urgent paediatric assessment is required for suspected pneumonia; a specialist must choose an appropriate alternative based on age, severity, allergies and current guidance.",
        ],
      },
      sections: [
        ["Drug class", "Fluoroquinolone antibiotic."],
        ["Mechanism of action", "Inhibits bacterial DNA gyrase and topoisomerase IV, preventing DNA replication and repair."],
        ["Indications", "This guide covers high-severity community-acquired pneumonia in adults with penicillin allergy, only when other commonly recommended antibiotics are inappropriate and a clinician judges levofloxacin suitable. MHRA restrictions require systemic fluoroquinolones to be used only when commonly recommended alternatives are inappropriate; they can cause rare, disabling, potentially long-lasting or irreversible adverse effects."],
        ["Formulations", "Oral tablets commonly contain 250 mg or 500 mg; intravenous infusion is a hospital formulation. Oral and intravenous treatment decisions, dose, renal adjustment and duration are clinician-led. Do not use in people under 18 years."],
        ["Counselling and storage", "Take exactly as prescribed and swallow with water. Separate doses from iron, zinc, aluminium/magnesium antacids, sucralfate and other products that reduce absorption, following the patient leaflet or pharmacist's advice. Avoid excessive sunlight/UV exposure. Do not take a missed dose as a double dose; follow the leaflet. Store as directed on the pack."],
        ["Important cautions and side effects", "Do not use after a previous serious quinolone/fluoroquinolone reaction. Check renal function, heart-rhythm/QT risk, seizure history, tendon disorders and interacting medicines. Avoid concurrent corticosteroids where possible because tendon injury risk rises. Nausea, diarrhoea and dizziness can occur. Stop treatment and contact a clinician immediately at the first sign of tendon pain/swelling, muscle or joint symptoms, numbness/tingling, weakness, difficulty walking, severe mood/sleep changes or sensory disturbance; rest a painful tendon. Reactions can begin during treatment or months after it ends."],
        ["Safety-netting", "Pneumonia with severe breathlessness, blue/grey lips, confusion, collapse or rapidly worsening illness needs emergency assessment. Seek urgent review if symptoms worsen or do not begin improving within 3 days of treatment, or if fever persists. New tendon, nerve, muscle, joint, mental-health or sensory symptoms while taking levofloxacin require immediate contact with a clinician."],
        ["Further resources", "NICE NG250: Pneumonia — diagnosis and management.", "https://www.nice.org.uk/guidance/ng250/chapter/recommendations"],
        ["Safety information", "MHRA: Systemic fluoroquinolones only when other commonly recommended antibiotics are inappropriate.", "https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-must-now-only-be-prescribed-when-other-commonly-recommended-antibiotics-are-inappropriate"],
        ["Medicine information", "NICE BNF: Levofloxacin.", "https://bnf.nice.org.uk/drugs/levofloxacin/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Clarithromycin",
      summary: "A macrolide antibiotic used as an alternative for selected bacterial infections, including acute sore throat when penicillin is unsuitable.",
      keywords: "antibiotic clarithromycin macrolide sore throat tonsillitis pharyngitis adult child dose duration tablet oral suspension fridge refrigerate interactions",
      audienceDoses: {
        adults: [
          "Acute sore throat when an antibiotic is indicated and penicillin is unsuitable: 250 mg twice daily for 5 days; increase to 500 mg twice daily for severe infection as directed by the prescriber.",
        ],
        children: [
          "Acute sore throat for 5 days: under 8 kg, 7.5 mg/kg twice daily; 8 to 11 kg, 62.5 mg twice daily; 12 to 19 kg, 125 mg twice daily; 20 to 29 kg, 187.5 mg twice daily; 30 to 40 kg, 250 mg twice daily. Ages 12 to 17 years: 250 mg twice daily, increasing to 500 mg twice daily for severe infection if prescribed. Confirm the child's weight, dose, formulation and product age limits; never estimate a dose.",
        ],
      },
      sections: [
        ["Drug class", "Macrolide antibiotic."],
        ["Mechanism of action", "Clarithromycin binds the bacterial 50S ribosomal subunit and inhibits protein synthesis."],
        ["Indications", "NICE example: an alternative for acute sore throat when an antibiotic is indicated and penicillin is unsuitable. Sore throat is often viral, so clarithromycin is not routinely needed. Other infections have different doses and durations; do not transfer the regimen below to another indication."],
        ["Formulations", "Immediate-release tablets commonly contain 250 mg or 500 mg; paediatric oral suspension commonly contains 125 mg/5 mL or 250 mg/5 mL. Modified-release tablets are a different formulation and are not interchangeable with the twice-daily regimens above. Product age licensing varies; check the exact pack and prescription."],
        ["Counselling and storage", "Take doses evenly spaced and complete the prescribed course; immediate-release tablets can usually be taken with or without food. Shake suspension well and measure with an oral syringe; it can usually be taken with or without food, including milk. Some reconstituted clarithromycin suspensions must not be refrigerated and may have a 14-day in-use period; storage limits vary by manufacturer. Follow the dispensed bottle label and discard date, and do not put it in the fridge unless that product's label directs you to."],
        ["Important cautions and side effects", "Check for macrolide allergy, heart-rhythm problems or prolonged QT, liver or kidney problems, and interactions before use. Clarithromycin has important interactions, including with some statins, warfarin, colchicine and medicines that affect heart rhythm; a pharmacist or prescriber should check the full medication list. Nausea, vomiting, abdominal discomfort, diarrhoea and altered taste can occur. Seek urgent help for facial/throat swelling, breathing difficulty, fainting or a severe rash; seek prompt review for jaundice, severe diarrhoea or a fast/irregular heartbeat."],
        ["Safety-netting", "For sore throat, seek medical advice if symptoms worsen rapidly, the person becomes very unwell or symptoms do not start to improve within 3 to 5 days after starting treatment. Breathing difficulty, drooling, inability to swallow fluids, trismus or a muffled voice needs urgent assessment."],
        ["Further resources", "NICE NG84: Sore throat (acute), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng84/chapter/Recommendations"],
        ["Medicine information", "NHS: Clarithromycin — how and when to take it.", "https://www.nhs.uk/medicines/clarithromycin/how-and-when-to-take-clarithromycin/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Clindamycin",
      summary: "A lincosamide antibiotic restricted to specialist-directed second-line treatment of severe dental infections.",
      keywords: "antibiotic clindamycin lincosamide dental abscess second line severe infection adult child dose duration capsule oral solution fridge C difficile colitis diarrhoea",
      audienceDoses: {
        adults: [
          "Dental abscess only when first-line treatment has failed after review, or for severe infection with spreading cellulitis, and when a dentist or specialist considers it appropriate: 300 mg by mouth four times daily for 5 days. Severe infection may require up to 450 mg four times daily under the prescriber's direction. Ensure dental source control; do not use routinely as first-line treatment.",
        ],
        children: [
          "Ages 12 to 17 years: SDCEP dental guidance gives the adult regimen, 300 mg four times daily for 5 days; for severe infection, a prescriber may increase to 450 mg four times daily. Under 12 years: this dental guidance does not provide a routine clindamycin regimen; do not extrapolate or calculate from an adult dose. Seek urgent dental or specialist advice and current BNFC/local guidance.",
        ],
      },
      sections: [
        ["Drug class", "Lincosamide antibiotic."],
        ["Mechanism of action", "Binds the bacterial 50S ribosomal subunit and inhibits protein synthesis, usually producing a bacteriostatic effect."],
        ["Indications", "Restricted to second-line treatment of severe dental infection when the person has not responded to a full first-line course after reassessment, or when a specialist recommends it for severe spreading infection. Review diagnosis, adherence and dental source control first. Clindamycin is not a routine first-line dental antibiotic because of its comparatively high risk of antibiotic-associated colitis, including Clostridioides difficile infection."],
        ["Formulations", "Capsules commonly contain 150 mg or 300 mg. Oral solution is available in some products (for example, 75 mg/5 mL); check local availability, exact strength and age-specific licensing. Capsule regimens and liquid volumes are not interchangeable without calculation and prescription."],
        ["Counselling and storage", "Swallow capsules whole with a full glass of water and remain upright for at least 30 minutes to reduce the risk of oesophageal irritation. Take doses evenly spaced and complete only the prescribed course. Some reconstituted oral solution products require storage below 30°C, protection from light, no refrigeration and disposal after 14 days; instructions are product-specific, so follow the supplied label and discard date."],
        ["Important cautions and side effects", "Avoid or seek specialist advice with previous antibiotic-associated colitis or significant bowel disease. Diarrhoea, nausea, abdominal pain and rash can occur. Clindamycin has a particularly important risk of severe or bloody diarrhoea/colitis, which can occur during treatment or weeks after finishing: stop and seek urgent medical advice if this develops; do not self-treat with anti-diarrhoeal medicine. Check liver/kidney disease and interactions, including neuromuscular-blocking medicines and warfarin monitoring."],
        ["Safety-netting", "A dental abscess requires urgent dental assessment and source control; antibiotics alone will not cure it. Emergency assessment is needed for difficulty breathing or swallowing, rapidly spreading facial/neck swelling, swelling around the eye or severe systemic illness. Seek urgent medical advice for severe, persistent or bloody diarrhoea during or after clindamycin."],
        ["Further resources", "SDCEP: Dental abscess — clindamycin (second-line antibiotic).", "https://www.sdcepdentalprescribing.nhs.scot/guidance/bacterial-infections/dental-abscess/second-line-antibiotics/clindamycin/"],
        ["Further resources", "NICE BNFC: Clindamycin.", "https://bnfc.nice.org.uk/drugs/clindamycin/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Ciprofloxacin",
      summary: "A fluoroquinolone antibiotic for selected acute kidney infections only when other recommended antibiotics are inappropriate.",
      keywords: "antibiotic ciprofloxacin fluoroquinolone pyelonephritis kidney infection urinary infection adult child dose duration tendon neuropathy restrictions",
      audienceDoses: {
        adults: [
          "Acute pyelonephritis, age 16 years and over: 500 mg by mouth twice daily for 7 days, only when other commonly recommended antibiotics are inappropriate and the clinical assessment, culture results and local guidance support ciprofloxacin. This is not a routine first-choice antibiotic.",
        ],
        children: [
          "Under 16 years: acute pyelonephritis needs urgent paediatric assessment, urine culture and child-specific treatment. NICE does not give a routine ciprofloxacin oral dose in its child regimen; if a specialist decides it is necessary, the dose, route and duration must be set using current BNFC and local microbiology guidance. Do not use the adult dose or calculate one independently.",
        ],
      },
      sections: [
        ["Drug class", "Fluoroquinolone antibiotic."],
        ["Mechanism of action", "Inhibits bacterial DNA gyrase and topoisomerase IV, preventing DNA replication and repair."],
        ["Indications", "This guide covers acute pyelonephritis in people aged 16 years and over only when other commonly recommended antibiotics are inappropriate, and after considering urine culture and susceptibility. Systemic fluoroquinolones are restricted by MHRA because they can cause rare, disabling, potentially long-lasting or irreversible adverse effects. Do not use for mild, self-limiting or non-bacterial illness."],
        ["Formulations", "Oral tablets commonly contain 250 mg or 500 mg; 750 mg tablets and oral suspension are also available. Product and route choice, especially in children, is specialist-directed. Check the prescribed formulation and exact pack."],
        ["Counselling and storage", "Take doses evenly spaced with water and complete only the prescribed course. Do not take a dose with milk, yoghurt or calcium-fortified drinks; separate from antacids and mineral supplements such as iron, calcium or zinc as directed in the patient leaflet or by a pharmacist. Avoid excessive sunlight/UV exposure and use sun protection. Store according to the product label."],
        ["Important cautions and side effects", "Do not take if there has been a previous serious reaction to a quinolone/fluoroquinolone. Check interactions and risks including tendon disorders, epilepsy, myasthenia gravis, kidney impairment, heart-rhythm problems, warfarin and medicines that prolong QT; avoid concurrent corticosteroids where possible because tendon injury risk rises. Nausea and diarrhoea can occur. Stop ciprofloxacin and contact a clinician immediately at the first sign of tendon pain/swelling, muscle or joint symptoms, numbness/tingling, weakness, difficulty walking, severe mood/sleep changes or sensory disturbance; rest a painful tendon. Reactions can begin during treatment or months after it ends."],
        ["Safety-netting", "For suspected pyelonephritis, urgent same-day clinical assessment is needed for fever/shivering with flank or back pain, vomiting, pregnancy, severe illness or inability to keep fluids/medicines down. Seek emergency help for confusion, collapse or sepsis symptoms. Worsening or failure to improve within 48 hours after starting treatment needs prompt reassessment and review of urine culture."],
        ["Further resources", "NICE NG111: Pyelonephritis (acute), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng111/chapter/Recommendations"],
        ["Safety information", "MHRA: Fluoroquinolones must only be prescribed when other commonly recommended antibiotics are inappropriate.", "https://www.gov.uk/drug-safety-update/fluoroquinolone-antibiotics-must-now-only-be-prescribed-when-other-commonly-recommended-antibiotics-are-inappropriate"],
        ["Medicine information", "NICE BNFC: Ciprofloxacin.", "https://bnfc.nice.org.uk/drugs/ciprofloxacin/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Co-amoxiclav",
      summary: "A penicillin combination antibiotic used as a second-choice option for selected acute sinusitis when indicated.",
      keywords: "antibiotic co-amoxiclav amoxicillin clavulanic acid penicillin sinusitis rhinosinusitis adult child dose duration tablet suspension fridge",
      audienceDoses: {
        adults: [
          "Acute sinusitis when symptoms worsen despite a first-choice antibiotic or the person is systemically very unwell: 500 mg/125 mg by mouth three times daily for 5 days. Prescriber assessment is required; most acute sinusitis does not need an antibiotic.",
        ],
        children: [
          "Acute sinusitis, when a second-choice antibiotic is indicated, for 5 days: 1 to 11 months, 0.25 mL/kg three times daily of 125 mg/31.25 mg per 5 mL suspension; 1 to 5 years, 5 mL three times daily of 125 mg/31.25 mg per 5 mL suspension (or 0.25 mL/kg); 6 to 11 years, 5 mL three times daily of 250 mg/62.5 mg per 5 mL suspension (or 0.15 mL/kg); 12 to 17 years, 250 mg/125 mg or 500 mg/125 mg three times daily. A prescriber must confirm the child's weight, exact product and dose. Do not interchange suspension strengths or calculate a volume from a different strength.",
        ],
      },
      sections: [
        ["Drug class", "Aminopenicillin beta-lactam combined with a beta-lactamase inhibitor."],
        ["Mechanism of action", "Amoxicillin inhibits bacterial cell-wall synthesis by binding penicillin-binding proteins; clavulanic acid inhibits some bacterial beta-lactamases that would otherwise inactivate amoxicillin."],
        ["Indications", "This guide covers selected acute sinusitis when symptoms worsen despite a first-choice antibiotic or the person is systemically very unwell. Most acute sinusitis is viral and resolves without antibiotics; use clinical assessment and current NICE guidance. Other infections require their own indication-specific dose and duration."],
        ["Formulations", "Tablets commonly contain 250 mg/125 mg or 500 mg/125 mg. Oral suspensions include 125 mg/31.25 mg per 5 mL and 250 mg/62.5 mg per 5 mL; other ratios are available. The amoxicillin-to-clavulanate ratio matters: products and liquid volumes are not interchangeable dose-for-dose."],
        ["Counselling and storage", "Take at the start of a meal and space doses evenly. Finish the prescribed course. Shake suspension well and measure with an oral syringe. Reconstituted suspension commonly needs refrigeration and has a short in-use period (often 7 days), but instructions vary by product; follow the pharmacy label and discard date."],
        ["Important cautions and side effects", "Do not use with a serious penicillin allergy or previous co-amoxiclav-associated jaundice/liver dysfunction. Check renal function and interactions, including warfarin and methotrexate. Diarrhoea, nausea, vomiting, thrush and rash can occur. Seek prompt advice for jaundice, dark urine, severe/persistent diarrhoea or a widespread rash; facial/throat swelling, breathing difficulty or collapse is an emergency."],
        ["Safety-netting", "For sinusitis, seek urgent assessment for swelling/redness around the eye, double or reduced vision, severe frontal headache, meningism, confusion or neurological symptoms. Arrange reassessment if symptoms worsen rapidly, the person becomes very unwell or symptoms do not start improving after 3 to 5 days of antibiotic treatment."],
        ["Further resources", "NICE NG79: Sinusitis (acute), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng79/chapter/Recommendations"],
        ["Medicine information", "NICE BNFC: Co-amoxiclav.", "https://bnfc.nice.org.uk/drugs/co-amoxiclav/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Co-trimoxazole",
      summary: "A sulfonamide/trimethoprim combination reserved here as an alternative for whooping cough when macrolides cannot be used.",
      keywords: "antibiotic co-trimoxazole cotrimoxazole sulfamethoxazole trimethoprim pertussis whooping cough adult child dose duration tablet suspension pregnancy",
      audienceDoses: {
        adults: [
          "Whooping cough (pertussis), only if a macrolide is contraindicated or not tolerated: 960 mg by mouth twice daily for 7 days (one 160 mg/800 mg tablet per dose). Treatment is most useful early to reduce transmission; follow current UKHSA/public-health advice and local guidance.",
        ],
        children: [
          "Whooping cough, only if a macrolide is contraindicated or not tolerated; give twice daily for 7 days: age 6 weeks to 5 months, 120 mg per dose (100 mg sulfamethoxazole/20 mg trimethoprim); 6 months to 5 years, 240 mg per dose (200 mg/40 mg); 6 to 11 years, 480 mg per dose (400 mg/80 mg); 12 to 17 years, 960 mg per dose (800 mg/160 mg). Do not use in infants under 6 weeks. A prescriber must verify the exact formulation and dose; this medicine is contraindicated in pregnancy.",
        ],
      },
      sections: [
        ["Drug class", "Sulfonamide antibiotic combined with a dihydrofolate reductase inhibitor."],
        ["Mechanism of action", "Sulfamethoxazole inhibits bacterial dihydropteroate synthase and trimethoprim inhibits bacterial dihydrofolate reductase; together they block sequential steps in folate synthesis."],
        ["Indications", "This guide covers whooping cough (pertussis) when an antibiotic is indicated and a macrolide is contraindicated or not tolerated. A macrolide is preferred. Antibiotics are most useful early to reduce spread and may not shorten the cough once it is established. Suspected/confirmed pertussis is notifiable; follow current UKHSA and local health-protection advice, including decisions about close contacts."],
        ["Formulations", "Tablets commonly contain 80 mg trimethoprim/400 mg sulfamethoxazole or 160 mg/800 mg (Forte). Paediatric suspension commonly contains 40 mg trimethoprim/200 mg sulfamethoxazole per 5 mL. Check the order and product label carefully: strengths state two active ingredients, and adult and paediatric suspensions are different concentrations."],
        ["Counselling and storage", "Take doses about 12 hours apart with food or drink if this helps nausea, and drink plenty of water unless a clinician has advised fluid restriction. Shake suspension well and measure with an oral syringe; never use a kitchen spoon. Follow the exact product's storage directions and finish the prescribed course. Tell the prescriber/pharmacist about all medicines, especially warfarin, methotrexate, ACE inhibitors/ARBs, spironolactone and other medicines that can raise potassium."],
        ["Important cautions and side effects", "Do not use during pregnancy or in infants under 6 weeks for this indication. Check sulfonamide/trimethoprim allergy, severe kidney or liver disease, folate deficiency, blood disorders, G6PD deficiency and interacting medicines before use. Common effects include nausea, diarrhoea and rash; serious risks include severe skin reactions, blood-cell disorders, high potassium and kidney problems. Stop and seek urgent medical advice for a blistering/peeling rash, mouth or eye sores, facial swelling, breathing difficulty, unusual bruising/bleeding, severe weakness or palpitations. Extra monitoring may be needed for kidney function, blood counts and potassium in people at increased risk or with longer treatment."],
        ["Safety-netting", "Whooping cough can cause dangerous breathing pauses, particularly in young babies. Call emergency services for difficulty breathing, pauses in breathing, blue/grey lips or skin, collapse or seizures. Seek urgent same-day assessment for an infant under 6 months who is acutely unwell, poor feeding/dehydration, chest pain or worsening symptoms. Antibiotics do not replace public-health advice to reduce transmission."],
        ["Further resources", "NICE CKS: Whooping cough — co-trimoxazole prescribing information.", "https://cks.nice.org.uk/topics/whooping-cough/prescribing-information/co-trimoxazole/"],
        ["Further resources", "UKHSA: Pertussis guidelines for public health management.", "https://www.gov.uk/government/publications/pertussis-guidelines-for-public-health-management"],
        ["Medicine information", "NICE BNFC: Co-trimoxazole.", "https://bnfc.nice.org.uk/drugs/co-trimoxazole/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Azithromycin",
      summary: "A macrolide antibiotic used as first-line treatment for selected cases of whooping cough.",
      keywords: "antibiotic azithromycin macrolide pertussis whooping cough adult child dose duration tablet capsule suspension fridge refrigerate",
      audienceDoses: {
        adults: [
          "Whooping cough (pertussis): 500 mg by mouth once daily for 3 days, when antibiotic treatment is indicated. Follow current UKHSA/public-health advice and local guidance.",
        ],
        children: [
          "Whooping cough, once daily for 3 days: age 1 to 6 months, 10 mg/kg per dose; over 6 months to 17 years, 10 mg/kg per dose (maximum 500 mg). Neonates under 1 month require specialist advice; clarithromycin is generally preferred for neonates. Confirm age, weight, exact product strength and prescribed dose; do not estimate a liquid volume.",
        ],
      },
      sections: [
        ["Drug class", "Macrolide antibiotic."],
        ["Mechanism of action", "Binds the bacterial 50S ribosomal subunit and inhibits protein synthesis."],
        ["Indications", "This guide covers whooping cough (pertussis), for which azithromycin is a preferred macrolide option when antibiotic treatment is indicated. Antibiotics are most useful early to reduce spread and may not shorten the cough once it is established. Suspected or confirmed pertussis is notifiable; follow current UKHSA and local health-protection advice, including decisions about close contacts."],
        ["Formulations", "Tablets commonly contain 250 mg or 500 mg; capsules are also available. Oral suspension commonly contains 200 mg/5 mL. Check the exact strength and product directions; formulations are not interchangeable without checking the prescribed dose."],
        ["Counselling and storage", "Take once daily for the prescribed 3-day course. Tablets can generally be taken with or without food; capsule and liquid directions may differ, so follow the specific leaflet. Shake suspension well and measure with an oral syringe. Some suspensions must not be refrigerated and have short in-use periods; storage and discard dates vary by product, so follow the dispensed bottle label."],
        ["Important cautions and side effects", "Check for macrolide allergy, previous azithromycin-related liver problems, heart-rhythm/QT prolongation, low potassium or magnesium, and interacting medicines (including medicines affecting heart rhythm, warfarin and some antacids). Nausea, abdominal discomfort and diarrhoea can occur. Seek prompt advice for jaundice, severe/persistent diarrhoea or a fast/irregular heartbeat; facial/throat swelling, breathing difficulty or a severe blistering rash is an emergency."],
        ["Safety-netting", "Whooping cough can cause dangerous breathing pauses, particularly in young babies. Call emergency services for difficulty breathing, pauses in breathing, blue/grey lips or skin, collapse or seizures. Seek urgent same-day assessment for an infant under 6 months who is acutely unwell, poor feeding/dehydration, chest pain or worsening symptoms. Antibiotics do not replace public-health advice to reduce transmission."],
        ["Further resources", "NICE CKS: Whooping cough — azithromycin prescribing information.", "https://cks.nice.org.uk/topics/whooping-cough/prescribing-information/azithromycin/"],
        ["Further resources", "UKHSA: Pertussis guidelines for public health management.", "https://www.gov.uk/government/publications/pertussis-guidelines-for-public-health-management"],
        ["Medicine information", "NHS: Azithromycin — how and when to take it.", "https://www.nhs.uk/medicines/azithromycin/how-and-when-to-take-azithromycin/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Erythromycin",
      summary: "A macrolide option for selected infections in pregnancy when penicillin is unsuitable and antibiotic treatment is indicated.",
      keywords: "antibiotic erythromycin macrolide sore throat sinusitis pregnancy adult child dose duration tablets capsules oral suspension fridge refrigerate interactions",
      audienceDoses: {
        adults: [
          "Acute sore throat in pregnancy, when an antibiotic is indicated and penicillin is unsuitable: 250 mg to 500 mg four times daily or 500 mg to 1,000 mg twice daily for 5 days, as prescribed.",
          "Acute sinusitis in pregnancy, only when antibiotic treatment is appropriate and penicillin cannot be used: 250 mg to 500 mg four times daily or 500 mg to 1,000 mg twice daily for 5 days.",
        ],
        children: [
          "Acute sore throat in pregnancy, ages 8 to 17 years, when an antibiotic is indicated and penicillin is unsuitable: 250 mg to 500 mg four times daily or 500 mg to 1,000 mg twice daily for 5 days. This NICE pregnancy alternative is not a general child regimen. For children under 8 years or for other indications, do not estimate a dose; seek current BNFC/local specialist guidance.",
        ],
      },
      sections: [
        ["Drug class", "Macrolide antibiotic."],
        ["Mechanism of action", "Erythromycin binds the bacterial 50S ribosomal subunit and inhibits protein synthesis."],
        ["Indications", "NICE examples covered here are acute sore throat and acute sinusitis during pregnancy, when an antibiotic is clinically indicated and penicillin is unsuitable. Erythromycin is preferred if a macrolide is needed in pregnancy. Most sore throats and acute sinusitis episodes are viral and do not need antibiotics; use the relevant guidance and clinical assessment."],
        ["Formulations", "Immediate-release tablets/capsules and oral suspension are available; paediatric suspensions commonly contain 125 mg/5 mL or 250 mg/5 mL. Erythromycin products may contain different salts or release forms, so check the prescribed formulation and exact product directions."],
        ["Counselling and storage", "Follow the specific product's instructions about food because directions vary by formulation; take doses evenly spaced and complete the prescribed course. Shake liquid and measure with an oral syringe. Some reconstituted erythromycin suspensions need refrigeration at 2–8°C and should be discarded after the product's stated in-use period (often 14 days); other products may have different instructions. Follow the dispensed bottle label and discard date."],
        ["Important cautions and side effects", "Check for macrolide allergy, heart-rhythm problems/prolonged QT, liver or kidney problems, and interactions before use. Erythromycin can interact with medicines including some statins, warfarin, colchicine and medicines that affect heart rhythm; review the full medication list with a pharmacist or prescriber. Nausea, vomiting, abdominal discomfort and diarrhoea are common. Seek urgent help for facial/throat swelling, breathing difficulty, fainting or a severe rash; seek prompt review for jaundice, severe diarrhoea or a fast/irregular heartbeat."],
        ["Safety-netting", "For sore throat, seek medical advice if symptoms worsen rapidly, the person becomes very unwell or symptoms do not start to improve within 3 to 5 days after starting treatment. For sinusitis, seek urgent assessment for eye swelling, visual changes, severe frontal headache, meningism, confusion or neurological symptoms."],
        ["Further resources", "NICE NG84: Sore throat (acute), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng84/chapter/Recommendations"],
        ["Sinusitis guidance", "NICE NG79: Sinusitis (acute), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng79/chapter/Recommendations"],
        ["Medicine information", "BNFC: Erythromycin.", "https://bnfc.nice.org.uk/drugs/erythromycin/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Nitrofurantoin",
      summary: "An antibiotic for selected lower urinary tract infections; suitability depends on kidney function and infection site.",
      keywords: "antibiotic nitrofurantoin UTI cystitis urinary infection adult child age weight dose duration capsule tablet suspension renal kidney pregnancy",
      audienceDoses: {
        adults: [
          "Non-pregnant women aged 16 years and over: 100 mg modified-release twice daily, or 50 mg four times daily if modified-release is unavailable, for 3 days (eGFR usually 45 mL/minute or more).",
          "Men and pregnant women: 100 mg modified-release twice daily, or 50 mg four times daily if appropriate, for 7 days. Pregnancy treatment requires culture and prescriber review. Do not use if prostate involvement is suspected.",
        ],
        children: [
          "Lower UTI, ages 3 months to 11 years: 750 micrograms/kg four times daily for 3 days.",
          "Lower UTI, ages 12 to 15 years: 50 mg four times daily or 100 mg modified-release twice daily for 3 days. A clinician must select and check the dose, liquid volume and formulation against the child's age, weight and current guidance. Suspected UTI under 3 months needs urgent paediatric assessment.",
        ],
      },
      sections: [
        ["Drug class", "Nitrofuran antibiotic."],
        ["Mechanism of action", "Nitrofurantoin is reduced by bacterial enzymes to reactive intermediates that damage bacterial ribosomal proteins, DNA and other cellular components."],
        ["Indications", "Selected uncomplicated lower UTIs when the organism and clinical picture are suitable. It does not treat kidney infection and is not recommended for men with suspected prostate involvement because it does not reach adequate prostate levels."],
        ["Formulations", "50 mg immediate-release tablets/capsules, 100 mg modified-release capsules, and oral suspension commonly 25 mg/5 mL. Immediate-release and modified-release products are not interchangeable dose-for-dose without checking the prescription."],
        ["Counselling and storage", "Take with or after food or milk; complete the prescribed course. Urine may become dark yellow or brown. Measure liquid with an oral syringe. Refrigeration is not universal: for example, a 25 mg/5 mL product may instruct storage below 25°C after opening, not in the fridge. Follow the exact bottle label, including its in-use date."],
        ["Important cautions and side effects", "Check eGFR, G6PD deficiency, previous nitrofurantoin lung/liver reactions and pregnancy stage; avoid at term or when delivery is imminent. Nausea, headache and dark urine can occur. New cough, breathlessness, chest pain, jaundice, numbness or tingling needs prompt medical review."],
        ["Safety-netting", "Seek medical advice if symptoms worsen or have not started to improve within 48 hours. Fever, shivering, flank/back pain, vomiting or systemic illness may indicate kidney infection and needs urgent same-day assessment."],
        ["Further resources", "NICE NG109: Urinary tract infection (lower), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng109/chapter/recommendations"],
      ],
    },
    {
      type: "antibiotics",
      title: "Trimethoprim",
      summary: "An antibiotic option for selected lower urinary tract infections when resistance risk and patient factors allow.",
      keywords: "antibiotic trimethoprim UTI cystitis urinary infection adult child age weight dose duration tablet suspension pregnancy",
      audienceDoses: {
        adults: [
          "Non-pregnant women aged 16 years and over: 200 mg twice daily for 3 days, only when the risk of resistance is low.",
          "Men and pregnant women: 200 mg twice daily for 7 days when appropriate. Obtain a urine culture before treatment in pregnancy and in men; pregnancy treatment must be selected by a prescriber.",
        ],
        children: [
          "Lower UTI for 3 days: 3 to 5 months, 4 mg/kg (maximum 200 mg per dose) or 25 mg twice daily; 6 months to 5 years, 4 mg/kg (maximum 200 mg per dose) or 50 mg twice daily; 6 to 11 years, 4 mg/kg (maximum 200 mg per dose) or 100 mg twice daily; 12 to 15 years, 200 mg twice daily.",
          "Use only a clinician-confirmed dose based on the child's exact age, weight and prescribed formulation. A common liquid strength is 50 mg/5 mL; use an oral syringe and check the exact label.",
        ],
      },
      sections: [
        ["Drug class", "Dihydrofolate reductase-inhibiting antibiotic (diaminopyrimidine)."],
        ["Mechanism of action", "Trimethoprim inhibits bacterial dihydrofolate reductase, reducing tetrahydrofolate needed for bacterial DNA synthesis."],
        ["Indications", "An option for lower UTI when the likely organism is susceptible and local resistance risk is low. Choice depends on culture results, previous antibiotic use, pregnancy, age, renal function and other medicines."],
        ["Formulations", "100 mg or 200 mg tablets and oral suspension commonly 50 mg/5 mL. Check the exact concentration before measuring a child dose."],
        ["Counselling and storage", "Take doses evenly spaced with water and finish the prescribed course. Shake liquid if directed and measure using an oral syringe. Storage requirements vary by product; follow the supplied label and do not refrigerate unless it specifically instructs this."],
        ["Important cautions and side effects", "Trimethoprim is generally avoided in the first trimester of pregnancy and needs extra caution with kidney impairment, folate deficiency or blood disorders, and with warfarin, methotrexate or medicines that increase potassium. Nausea and rash can occur; rarely, blood-cell or potassium abnormalities develop. Severe rash, mouth sores, unusual bruising or weakness needs prompt assessment."],
        ["Safety-netting", "Seek medical advice if symptoms worsen or have not started improving within 48 hours. Fever, shivering, flank/back pain, vomiting or systemic illness needs urgent assessment for possible kidney infection."],
        ["Further resources", "NICE NG109: Urinary tract infection (lower), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng109/chapter/recommendations"],
      ],
    },
    {
      type: "antibiotics",
      title: "Flucloxacillin",
      summary: "A penicillin antibiotic used for suspected cellulitis and other selected bacterial skin infections.",
      keywords: "antibiotic flucloxacillin cellulitis skin infection adult child dose duration capsule tablet oral solution suspension fridge refrigerate",
      audienceDoses: {
        adults: [
          "Cellulitis: 500 mg to 1 g by mouth four times daily for 5 to 7 days. The prescriber selects the dose based on severity and clinical assessment.",
        ],
        children: [
          "Cellulitis: 1 month to 1 year, 62.5 mg to 125 mg four times daily; 2 to 9 years, 125 mg to 250 mg four times daily; 10 to 17 years, 250 mg to 500 mg four times daily. Course: 5 to 7 days. Confirm the dose for the child's age, weight and exact formulation.",
        ],
      },
      sections: [
        ["Drug class", "Penicillinase-resistant penicillin; beta-lactam antibiotic."],
        ["Mechanism of action", "Flucloxacillin is a beta-lactam penicillin that binds penicillin-binding proteins and inhibits bacterial cell-wall synthesis; it resists staphylococcal penicillinase."],
        ["Indications", "Suspected cellulitis when antibiotic treatment is indicated after clinical assessment. Other infections have different regimens. Rapidly spreading infection, severe pain, systemic illness or suspected sepsis needs urgent assessment."],
        ["Formulations", "250 mg or 500 mg capsules/tablets and oral solution commonly 125 mg/5 mL or 250 mg/5 mL. Confirm the product strength and dose volume."],
        ["Counselling and storage", "Take on an empty stomach, at least 1 hour before or 2 hours after food, with doses evenly spaced and at least 4 hours apart. Shake liquid as directed and measure with an oral syringe. Reconstituted flucloxacillin oral solution products may require refrigeration at 2–8°C and use within 7 days; follow the exact pharmacy label and discard date."],
        ["Important cautions and side effects", "Avoid with serious penicillin allergy or previous flucloxacillin-associated jaundice/liver disorder. Nausea, vomiting, diarrhoea and rash can occur; rare liver injury may appear after treatment. Jaundice, dark urine, pale stools or severe itching needs prompt medical advice."],
        ["Safety-netting", "Cellulitis may take time to settle, but seek review if redness spreads, symptoms worsen, the person becomes unwell or improvement has not started within 2 to 3 days. Rapid spread, severe pain, blistering/discoloured skin, red streaking or systemic illness needs urgent same-day assessment."],
        ["Further resources", "NICE NG141: Cellulitis and erysipelas, antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng141/chapter/Recommendations"],
      ],
    },
    {
      type: "antibiotics",
      title: "Metronidazole",
      summary: "An antibiotic active against anaerobic bacteria, used for selected dental infections.",
      keywords: "antibiotic metronidazole anaerobic dental abscess tooth infection penicillin allergy adult child dose duration tablets suspension alcohol warfarin",
      audienceDoses: {
        adults: [
          "Dental abscess when antibiotic treatment is indicated: 400 mg by mouth three times daily for 5 days. Some dental guidance recommends an overall 3-to-5-day course with review, so follow current local guidance and the prescriber's directions.",
        ],
        children: [
          "Dental abscess for 5 days: ages 1 to 2 years, 50 mg three times daily; 3 to 6 years, 100 mg twice daily; 7 to 9 years, 100 mg three times daily; 10 to 17 years, 200 mg three times daily. Not licensed for children under 1 year for this dental regimen. Confirm exact age, weight, product concentration and prescribed volume; use an oral syringe and do not estimate a dose.",
        ],
      },
      sections: [
        ["Drug class", "Nitroimidazole antibiotic."],
        ["Mechanism of action", "In susceptible anaerobic bacteria, metronidazole is reduced to reactive metabolites that damage DNA and inhibit nucleic-acid synthesis."],
        ["Indications", "Selected dental abscesses when antibiotic treatment is indicated, including penicillin allergy; it may be used alongside a penicillin for severe spreading infection or systemic involvement when prescribed. Antibiotics do not replace urgent dental treatment such as drainage or other source control."],
        ["Formulations", "Tablets commonly contain 200 mg or 400 mg. Oral suspension is available, for example 200 mg/5 mL, though strengths and licensed ages vary by product. Check the exact concentration and prescription before measuring a dose."],
        ["Counselling and storage", "Take doses evenly spaced and with or just after food if this helps stomach upset; complete the prescribed course. Do not drink alcohol during treatment or for 48 hours after the last dose. Check labels for alcohol in medicines or mouthwashes. Shake suspension if directed and measure with an oral syringe. Most products do not need refrigeration; follow the exact product label, protect from light if instructed and observe its in-use discard date."],
        ["Important cautions and side effects", "Check for interactions before prescribing; dental prescribing guidance advises not to prescribe with warfarin because anticoagulant effect can increase. Also review liver disease, neurological disorders and other interacting medicines. Nausea, diarrhoea and a metallic taste can occur. Seek prompt advice for numbness/tingling, unsteadiness, jaundice or severe/persistent diarrhoea; emergency help for a serious allergic reaction."],
        ["Safety-netting", "Dental abscess needs urgent dental assessment; seek emergency care for difficulty breathing or swallowing, rapidly spreading facial/neck swelling, swelling around the eye, or severe systemic illness. Arrange review if symptoms worsen or are not improving; antibiotics alone will not cure the source of a dental abscess."],
        ["Further resources", "SDCEP: Drug Prescribing for Dentistry — Dental abscess, metronidazole.", "https://www.sdcepdentalprescribing.nhs.scot/guidance/bacterial-infections/dental-abscess/first-line-antibiotics/metronidazole/"],
        ["NICE CKS reference", "NICE CKS: Dental abscess — metronidazole prescribing information.", "https://cks.nice.org.uk/topics/dental-abscess/prescribing-information/metronidazole/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Fusidic acid (topical)",
      summary: "A topical antibiotic reserved for suitable localised impetigo when first-choice care is unsuitable or ineffective.",
      keywords: "antibiotic fusidic acid impetigo topical cream ointment localised skin infection child adult dose duration storage",
      audienceDoses: {
        adults: [
          "Localised impetigo: apply a thin layer of fusidic acid 2% cream or ointment to affected skin three times daily, usually for 5 days; NICE allows 5 to 7 days based on clinical judgement.",
        ],
        children: [
          "Localised impetigo: apply a thin layer of fusidic acid 2% cream or ointment to affected skin three times daily, usually for 5 days; only extend to 7 days if directed after clinical review. Check the specific product's age restrictions.",
        ],
      },
      sections: [
        ["Drug class", "Topical steroidal antibiotic (fusidane antibiotic)."],
        ["Mechanism of action", "Fusidic acid inhibits bacterial protein synthesis by preventing elongation factor G from moving the ribosome along messenger RNA."],
        ["Indications", "Localised non-bullous impetigo when hydrogen peroxide 1% cream is unsuitable or ineffective. Widespread or bullous impetigo, systemic illness, or infection near the eye needs clinical assessment. Repeated or prolonged topical antibiotic use increases resistance."],
        ["Formulations", "Fusidic acid 2% (20 mg/g) cream or ointment for skin use. Do not use a skin product in the eye."],
        ["Counselling and storage", "Wash hands before and after application unless treating the hands. Apply a thin layer only to affected skin and use for the prescribed duration. Avoid sharing towels and maintain hand hygiene. Store the tube as stated on its label; some products specify below 25°C. It is not normally a fridge item unless the product label says otherwise."],
        ["Important cautions and side effects", "Avoid if allergic to fusidic acid or a product ingredient; avoid eyes and mucous membranes. Local stinging, irritation, itching or rash can occur. Stop and seek advice if severe or worsening; facial/throat swelling or breathing difficulty is an emergency."],
        ["Safety-netting", "Seek medical advice if lesions spread, symptoms worsen rapidly, fever develops, the person becomes unwell or there is no improvement after treatment. Infection near the eye or widespread blistering needs urgent assessment."],
        ["Further resources", "NICE NG153: Impetigo, antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng153/chapter/recommendations"],
      ],
    },
    {
      type: "antibiotics",
      title: "Cefalexin",
      summary: "A cephalosporin antibiotic used as an alternative for selected lower urinary tract infections.",
      keywords: "antibiotic cefalexin cephalexin cephalosporin lower UTI cystitis urinary infection adult child dose duration capsule tablet oral suspension kidney renal allergy",
      audienceDoses: {
        adults: [
          "Selected lower UTI when cefalexin is appropriate after clinical assessment and first-choice options are unsuitable or not advised: 500 mg by mouth twice daily for 7 days. Follow culture results, current local guidance and the prescribed regimen.",
        ],
        children: [
          "Lower UTI, ages 3 months to 11 months: 12.5 mg/kg or 125 mg twice daily for 3 days.",
          "Ages 1 year to 4 years: 12.5 mg/kg twice daily or 125 mg three times daily for 3 days.",
          "Ages 5 years to 11 years: 12.5 mg/kg twice daily or 250 mg three times daily for 3 days.",
          "Ages 12 years to 15 years: 500 mg twice daily for 3 days. A clinician must confirm the child's age, weight, exact product strength and prescribed dose. Suspected UTI in a child under 3 months needs urgent paediatric assessment.",
        ],
      },
      sections: [
        ["Drug class", "First-generation cephalosporin; beta-lactam antibiotic."],
        ["Mechanism of action", "Cefalexin binds bacterial penicillin-binding proteins and inhibits cell-wall synthesis, leading to bacterial cell death in susceptible organisms."],
        ["Indications", "This guide covers cefalexin as an alternative option for selected lower urinary tract infection (UTI) when clinical assessment and current guidance support its use. Choice depends on likely or cultured susceptibility, previous antibiotics, age, pregnancy, kidney function, allergy history and local resistance patterns. Cefalexin is not suitable for suspected kidney infection without further clinical assessment."],
        ["Formulations", "Capsules or tablets commonly contain 250 mg or 500 mg. Oral suspension is available in strengths such as 125 mg/5 mL and 250 mg/5 mL. Check the prescribed product and exact concentration before measuring a liquid dose."],
        ["Counselling and storage", "Take doses at evenly spaced times and complete the prescribed course. It may be taken with or without food. Shake suspension as directed and measure with an oral syringe. Follow the exact product label for storage and the in-use discard date; instructions vary between products."],
        ["Important cautions and side effects", "Do not use with a previous serious allergy to cefalexin or cephalosporins; check carefully for a history of serious penicillin allergy because cross-sensitivity may occur. Kidney impairment may require a prescriber to adjust the dose. Diarrhoea, nausea, vomiting, abdominal discomfort and rash can occur. Seek urgent help for facial or throat swelling, breathing difficulty, collapse, severe blistering rash or a widespread rash with fever. Seek prompt medical advice for severe or persistent diarrhoea, jaundice, unusual bruising or marked weakness."],
        ["Safety-netting", "For lower UTI, seek medical advice if symptoms worsen or do not start improving within 48 hours of starting treatment. Fever, chills, flank or back pain, vomiting, or becoming systemically unwell may indicate kidney infection and needs urgent same-day assessment. New confusion or rapid deterioration needs urgent help."],
        ["Further resources", "NICE NG109: Urinary tract infection (lower), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng109/chapter/recommendations"],
        ["BNF", "BNF: Cefalexin.", "https://bnf.nice.org.uk/drugs/cefalexin/"],
        ["BNFC", "BNFC: Cefalexin.", "https://bnfc.nice.org.uk/drugs/cefalexin/"],
        ["eMC medicine leaflet", "eMC: Cefalexin Capsules 250 mg and 500 mg patient leaflet.", "https://www.medicines.org.uk/emc/files/pil.555.pdf"],
      ],
    },
    {
      type: "antibiotics",
      title: "Ampicillin",
      summary: "A penicillin antibiotic mainly used in hospital for selected serious infections; treatment and dosing depend on the infection and specialist assessment.",
      keywords: "antibiotic ampicillin penicillin hospital intravenous neonatal meningitis listeria enterococcus adult child dose",
      audienceDoses: {
        adults: [
          "There is no single general dose: ampicillin is usually prescribed for a specific infection in hospital, and the dose, route and duration depend on severity, culture results and kidney function. Use the current BNF and local specialist protocol; do not transfer a regimen between infections.",
        ],
        children: [
          "There is no single paediatric dose. The dose depends on the infection, age, weight, gestational and postnatal age, route and kidney function. Neonatal and serious-infection regimens require a paediatric or neonatal prescriber and current BNFC guidance.",
        ],
      },
      sections: [
        ["Drug class", "Aminopenicillin beta-lactam antibiotic."],
        ["Mechanism of action", "Ampicillin binds bacterial penicillin-binding proteins and inhibits cell-wall synthesis, leading to death of susceptible bacteria."],
        ["Indications", "A prescription antibiotic for susceptible bacterial infections, including selected serious hospital infections. It is not a routine self-care or community antibiotic; the responsible clinician selects treatment using the suspected infection, cultures, resistance patterns and local guidance."],
        ["Formulations", "Ampicillin sodium is supplied for injection. Availability of oral formulations varies; confirm the exact product, route and prescription rather than assuming products are interchangeable."],
        ["Counselling and safety", "Use only under the prescriber's directions and complete the prescribed course unless advised otherwise. Check for penicillin allergy and discuss kidney problems, previous antibiotic-associated diarrhoea and other medicines with the treating team. Rash, nausea and diarrhoea can occur. Facial or throat swelling, breathing difficulty or collapse is an emergency; severe rash or persistent diarrhoea needs prompt assessment."],
        ["Key clinical considerations", "Ampicillin is not suitable for viral infections. Antibiotic choice should be reviewed when microbiology results are available. Dose adjustment may be required in renal impairment; serious infection requires urgent assessment rather than oral self-treatment."],
        ["Further resources", "NICE BNF: Ampicillin.", "https://bnf.nice.org.uk/drugs/ampicillin/"],
        ["Further resources", "NICE BNFC: Ampicillin.", "https://bnfc.nice.org.uk/drugs/ampicillin/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Demeclocycline",
      summary: "A tetracycline antibiotic with limited modern antibacterial use; specialist use for SIADH is non-routine and requires close safety review.",
      keywords: "antibiotic demeclocycline tetracycline SIADH hyponatraemia sodium adult child dose kidney",
      audienceDoses: {
        adults: [
          "There is no routine antibacterial regimen in this guide. For specialist treatment of persistent SIADH-related hyponatraemia, the BNF lists an initial 900–1,200 mg daily in divided doses, then usually 600–900 mg daily; the treating specialist must individualise treatment and check the current BNF and product information.",
        ],
        children: [
          "Not a routine antibiotic for children and no general paediatric dose is provided here. Tetracyclines are generally avoided under 12 years; any exceptional specialist use requires current BNFC advice and an individual risk assessment.",
        ],
      },
      sections: [
        ["Drug class", "Tetracycline antibiotic."],
        ["Mechanism of action", "Like other tetracyclines, demeclocycline inhibits bacterial protein synthesis by binding to the 30S ribosomal subunit. Its specialist use in SIADH is unrelated to treating an infection."],
        ["Indications", "Demeclocycline is not a routine choice for bacterial infection. In UK practice its notable specialist use is sometimes for persistent hyponatraemia associated with SIADH when other measures are unsuitable or ineffective. This use is non-routine and carries important renal and electrolyte risks."],
        ["Formulations", "Oral tablets; availability and product information should be checked in the current BNF and with the supplying pharmacy."],
        ["Counselling and safety", "Specialist monitoring is required. Demeclocycline can cause kidney injury, excessive water loss and changes in sodium; do not start, adjust or stop it without the treating team. It may cause photosensitivity and gastrointestinal effects. Tetracyclines can interact with antacids and supplements containing iron, calcium, magnesium or zinc."],
        ["Contraindications and cautions", "Avoid in pregnancy and in children under 12 years because of effects on developing teeth and bones. Kidney impairment, dehydration and liver disease need careful specialist consideration. Seek urgent advice for markedly reduced urine, severe thirst, confusion, severe rash or signs of an allergic reaction."],
        ["Further resources", "NICE BNF: Demeclocycline hydrochloride.", "https://bnf.nice.org.uk/drugs/demeclocycline-hydrochloride/"],
        ["Further resources", "NICE BNFC: use the current formulary for specialist paediatric advice; this guide does not provide a paediatric regimen.", "https://bnfc.nice.org.uk/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Fosfomycin",
      summary: "An antibiotic sachet used for selected uncomplicated bladder infections in women and female adolescents; it is not suitable for every urinary infection.",
      keywords: "antibiotic fosfomycin cystitis lower UTI bladder infection sachet adult child female dose duration",
      audienceDoses: {
        adults: [
          "Selected non-pregnant women aged 16 years and over with acute uncomplicated lower UTI, when a second-choice antibiotic is appropriate: 3 g by mouth once as a single sachet dose. Follow current NICE guidance, culture results and the prescription. Do not repeat the dose unless specifically prescribed.",
        ],
        children: [
          "The BNFC includes fosfomycin for selected acute uncomplicated lower UTI in females; the 3 g sachet regimen may be used for eligible female adolescents when specifically prescribed. Do not use this as a general child dose: check current BNFC/product age limits and seek paediatric advice, particularly for children under 12 years.",
        ],
      },
      sections: [
        ["Drug class", "Phosphonic acid antibiotic."],
        ["Mechanism of action", "Fosfomycin inhibits an early step in bacterial cell-wall synthesis."],
        ["Indications", "A single-dose oral treatment option for selected acute uncomplicated lower UTI in women and eligible female adolescents. NICE lists it as a second-choice option for non-pregnant women when first-choice treatment is unsuitable or has not worked. It is not a treatment for kidney infection, sepsis or suspected prostate infection."],
        ["Formulations", "Oral fosfomycin trometamol granules supplied as a 3 g sachet. Do not confuse this with intravenous fosfomycin, which is a different hospital-only formulation."],
        ["Counselling and safety", "Take exactly as prescribed and dissolve the sachet as directed on its leaflet. Diarrhoea, nausea and headache can occur. Check allergy history, kidney function, pregnancy and interacting medicines with a prescriber or pharmacist. Do not use leftover sachets or share treatment."],
        ["Safety-netting", "Seek medical advice if symptoms worsen or do not begin improving within 48 hours. Fever, chills, flank/back pain, vomiting, pregnancy, blood in urine or becoming systemically unwell needs prompt clinical assessment; urgent help is needed for severe illness."],
        ["Further resources", "NICE NG109: Urinary tract infection (lower), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng109/chapter/recommendations"],
        ["Further resources", "NICE BNF: Fosfomycin.", "https://bnf.nice.org.uk/drugs/fosfomycin/"],
        ["Further resources", "NICE BNFC: Fosfomycin.", "https://bnfc.nice.org.uk/drugs/fosfomycin/"],
        ["eMC product information", "eMC: Monuril 3 g granules patient leaflet.", "https://www.medicines.org.uk/emc/files/pil.7329.pdf?view=pil"],
      ],
    },
    {
      type: "antibiotics",
      title: "Oxytetracycline",
      summary: "An older tetracycline antibiotic used for selected susceptible infections and, less commonly, acne; it is unsuitable for young children and pregnancy.",
      keywords: "antibiotic oxytetracycline tetracycline acne susceptible infections adult child dose duration pregnancy photosensitivity",
      audienceDoses: {
        adults: [
          "For acne, when a prescriber selects oxytetracycline: 500 mg by mouth twice daily, usually for 6–12 weeks. Review treatment and avoid prolonged or repeated antibiotic courses without clinical review; current NICE acne pathways generally use other oral antibiotics with topical treatment.",
        ],
        children: [
          "Not suitable under 12 years. For selected indications in ages 12–17, use only if prescribed; the dose depends on the indication and the BNFC/product information. Do not assume the adult acne regimen is suitable for every adolescent or infection.",
        ],
      },
      sections: [
        ["Drug class", "Tetracycline antibiotic."],
        ["Mechanism of action", "Oxytetracycline binds the bacterial 30S ribosomal subunit and inhibits protein synthesis, usually slowing bacterial growth."],
        ["Indications", "Used for infections caused by susceptible organisms and may be prescribed for acne. It is not a preferred routine first-line acne antibiotic in current NICE guidance; antibiotic choice should be based on the diagnosis, current guidance and previous treatment."],
        ["Formulations", "Oral tablets, commonly 250 mg. Confirm the exact product and directions on the prescription and patient leaflet."],
        ["Counselling and safety", "Take as directed and complete the prescribed course. Separate from antacids and supplements containing iron, calcium, magnesium or zinc as instructed, because they can reduce absorption. It can cause sun sensitivity; use suitable protection. Nausea, diarrhoea and oesophageal irritation can occur."],
        ["Contraindications and cautions", "Do not use in children under 12 years, or during pregnancy or breastfeeding, unless a specialist has made an exceptional decision. Avoid in significant kidney or liver impairment unless specifically directed. Seek prompt advice for severe headache or visual changes, painful swallowing, a severe rash or allergic symptoms."],
        ["Further resources", "NICE BNF: Oxytetracycline.", "https://bnf.nice.org.uk/drugs/oxytetracycline/"],
        ["Further resources", "NICE BNFC: Oxytetracycline.", "https://bnfc.nice.org.uk/drugs/oxytetracycline/"],
        ["Further resources", "NICE NG198: Acne vulgaris — recommendations.", "https://www.nice.org.uk/guidance/ng198/chapter/Recommendations"],
      ],
    },
    {
      type: "antibiotics",
      title: "Pivmecillinam",
      summary: "A penicillin antibiotic used for selected uncomplicated lower urinary tract infections in women; it is not a treatment for kidney infection.",
      keywords: "antibiotic pivmecillinam penicillin UTI cystitis lower urinary tract infection adult child female dose duration",
      audienceDoses: {
        adults: [
          "Selected non-pregnant women aged 16 years and over with acute uncomplicated lower UTI, when a second-choice antibiotic is appropriate: 400 mg by mouth once, then 200 mg every 8 hours for a total of 3 days. Follow current NICE guidance, culture results and the prescription.",
        ],
        children: [
          "BNFC includes pivmecillinam for selected acute uncomplicated lower UTI in female adolescents. If specifically prescribed for an eligible adolescent, the regimen is 400 mg once, then 200 mg every 8 hours for a total of 3 days. Do not extrapolate to younger children; check current BNFC and local paediatric guidance.",
        ],
      },
      sections: [
        ["Drug class", "Penicillin beta-lactam antibiotic."],
        ["Mechanism of action", "Pivmecillinam is converted to mecillinam, which binds bacterial penicillin-binding proteins and inhibits cell-wall synthesis."],
        ["Indications", "A second-choice option for selected acute uncomplicated lower UTI in non-pregnant women when first-choice antibiotics are unsuitable or have not worked. It is not suitable for suspected kidney infection or systemic illness; other patient groups require an individual clinician assessment."],
        ["Formulations", "Oral tablets, commonly 200 mg. Check the prescribed strength and take the dose exactly as directed."],
        ["Counselling and safety", "Swallow tablets with a full glass of water while sitting or standing, and do not lie down immediately after taking them, to reduce the risk of oesophageal ulceration. Take with food if directed by the product information. Check for penicillin allergy, acute porphyria, carnitine deficiency and use of valproate or other pivalate-generating medicines."],
        ["Safety-netting", "Seek medical advice if symptoms worsen or do not start improving within 48 hours. Fever, chills, flank/back pain, vomiting, pregnancy or becoming systemically unwell needs prompt clinical assessment; these may indicate infection beyond the bladder."],
        ["Further resources", "NICE NG109: Urinary tract infection (lower), antimicrobial prescribing.", "https://www.nice.org.uk/guidance/ng109/chapter/recommendations"],
        ["Further resources", "NICE BNF: Pivmecillinam hydrochloride.", "https://bnf.nice.org.uk/drugs/pivmecillinam-hydrochloride/"],
        ["Further resources", "NICE BNFC: Pivmecillinam hydrochloride.", "https://bnfc.nice.org.uk/drugs/pivmecillinam-hydrochloride/"],
      ],
    },
    {
      type: "antibiotics",
      title: "Rifampicin",
      summary: "A rifamycin antibiotic used with other medicines for tuberculosis and selected specialist indications; never use it alone to treat active TB.",
      keywords: "antibiotic rifampicin rifampin tuberculosis TB meningitis prophylaxis adult child dose interactions contraception orange urine",
      audienceDoses: {
        adults: [
          "For active tuberculosis as part of a specialist-selected multi-drug regimen: commonly 450 mg once daily for adults weighing under 50 kg, or 600 mg once daily at 50 kg or above. Treatment is generally part of a 6-month combination course for pulmonary TB, but regimen and duration depend on the site, susceptibility and clinical plan.",
        ],
        children: [
          "For tuberculosis as part of a specialist-selected multi-drug regimen: BNFC example 15 mg/kg by mouth once daily (maximum 600 mg per dose). The child's age, weight, formulation, infection site and regimen must be checked by the TB team using current BNFC guidance; do not use rifampicin alone.",
        ],
      },
      sections: [
        ["Drug class", "Rifamycin antibiotic."],
        ["Mechanism of action", "Rifampicin inhibits bacterial DNA-dependent RNA polymerase. Resistance can develop rapidly if it is used alone for active tuberculosis."],
        ["Indications", "Used as one component of combination treatment for tuberculosis and for selected specialist indications such as contact prophylaxis. The indication, companion medicines and duration are determined by the TB or infection specialist and current public-health guidance."],
        ["Formulations", "Capsules and oral liquid products are available; injectable formulations are used in specialist settings. Check the product strength and whether the formulation can be substituted."],
        ["Counselling and safety", "Take consistently as prescribed; TB treatment commonly requires doses on an empty stomach, but follow the exact product instructions. Urine, sweat, saliva and tears may turn orange-red; soft contact lenses can become stained. Rifampicin causes many important interactions by strongly inducing drug-metabolising enzymes, including reducing the effectiveness of hormonal contraception and affecting anticoagulants, antiretrovirals, immunosuppressants and many other medicines. A pharmacist or specialist must review the full medicine list before treatment and when it is stopped."],
        ["Important cautions and side effects", "Liver injury can occur; the treating team will decide on baseline and follow-up monitoring. Report jaundice, dark urine, persistent nausea, abdominal pain, unusual bruising or severe fatigue promptly. Seek urgent help for a severe allergic reaction or serious rash. Do not stop or change TB treatment without specialist advice."],
        ["Further resources", "NICE NG33: Tuberculosis — recommendations.", "https://www.nice.org.uk/guidance/ng33/chapter/recommendations"],
        ["Further resources", "NICE BNF: Rifampicin.", "https://bnf.nice.org.uk/drugs/rifampicin/"],
        ["Further resources", "NICE BNFC: Rifampicin.", "https://bnfc.nice.org.uk/drugs/rifampicin/"],
      ],
    },
  ];

  window.healthEntries = [
    ...(window.healthEntries || []).filter((entry) => entry.type !== "antibiotics"),
    ...entries,
  ];
})();
