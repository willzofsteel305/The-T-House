(() => {
  const entries = [
    {
      type: "pharmacy-first",
      title: "Sinusitis",
      summary: "Nasal blockage and facial pain or pressure linked with acute or persistent inflammation of the sinuses.",
      keywords: "sinusitis rhinosinusitis facial pain facial pressure nasal blockage discharge smell Pharmacy First 12",
      sections: [
        ["Eligibility and age", "The NHS Pharmacy First pathway is for people aged 12 years and over with symptoms suggestive of acute bacterial sinusitis. Confirm the duration, severity, previous episodes and whether the current episode is likely to be viral or bacterial."],
        ["Symptoms to assess", "Ask about nasal blockage or congestion, nasal discharge, facial pain or pressure, loss or reduction of smell, headache and symptoms often worsening after an initial improvement. Symptoms commonly follow a cold and may last 2–3 weeks."],
        ["What to look out for in consultation", "Use red flags to exclude a more serious cause: severe or unilateral facial swelling, orbital swelling/redness or visual disturbance, severe headache, neck stiffness, marked swelling or altered consciousness. Check for immunosuppression, diabetes, recent facial injury or surgery, recurrent symptoms and complications requiring urgent care."],
        ["NICE guideline treatment pathway", "NICE CKS advises no antibiotic for acute sinusitis that is improving or likely to be viral. Offer advice and self-care (analgesia, saline or nasal decongestant for short-term relief where suitable). Consider high-dose intranasal corticosteroid for 14 days in adults and children aged 12 years and over with symptoms lasting 10 days or more with no improvement. If symptoms are severe or there is evidence of bacterial infection, use the Pharmacy First PGD; if an antibiotic is indicated, phenoxymethylpenicillin is commonly the first choice for 5 days, with doxycycline, clarithromycin or erythromycin alternatives selected by age, allergy and pregnancy.", "https://cks.nice.org.uk/topics/sinusitis/"],
        ["When to refer to the doctor", "Refer urgently for severe systemic illness, sepsis, visual change, orbital swelling, neurological signs or reduced consciousness. Arrange same-day GP review for severe unilateral pain/swelling, persistent or recurrent symptoms, immunosuppression or uncertainty. A GP should assess symptoms lasting longer than 3 weeks or sinusitis associated with a serious underlying condition."],
        ["Further resources", "NHS Pharmacy First service specification and NICE CKS Sinusitis.", "https://www.england.nhs.uk/publication/community-pharmacy-advanced-service-specification-nhs-pharmacy-first-service/"],
      ],
    },
    {
      type: "pharmacy-first",
      title: "Sore throat",
      summary: "Painful or inflamed throat, usually viral, with bacterial infection assessed through clinical scoring and red flags.",
      keywords: "sore throat tonsillitis strep fever pain swallowing Pharmacy First 5 FeverPAIN Centor",
      sections: [
        ["Eligibility and age", "The NHS Pharmacy First pathway is for people aged 5 years and over. Confirm the duration and severity, and exclude imminent airway compromise or symptoms requiring urgent assessment."],
        ["Symptoms to assess", "Ask about throat pain, painful swallowing, fever, headache, cough or runny nose, hoarseness, tonsillar exudate, tender cervical glands and systemic illness. Viral infection is more likely with cough, coryza and hoarseness; bacterial infection may be more likely with fever, tonsillar exudate and tender anterior cervical nodes."],
        ["What to look out for in consultation", "Use a FeverPAIN or Centor-style assessment where appropriate, but do not let a score replace clinical judgement. Look for drooling, stridor, severe one-sided pain or swelling, muffled voice, trismus, inability to open the mouth, difficulty breathing or swallowing, dehydration, rash, neck swelling or signs of immunosuppression/systemic illness."],
        ["NICE guideline treatment pathway", "NICE CKS advises paracetamol or ibuprofen for symptom relief and no routine antibiotics for most short-lived sore throats. With a FeverPAIN score of 0–1, use no antibiotic and safety-net; 2–3 has a back-up or immediate antibiotic depending on clinical context; 4–5 supports immediate antibiotics. The Pharmacy First PGD allows phenoxymethylpenicillin as first choice for an appropriate bacterial presentation, typically for 5–10 days according to the current pathway, or clarithromycin/erythromycin where suitable. Penicillin allergy and pregnancy require the PGD-specific alternative and exclusion check.", "https://cks.nice.org.uk/topics/sore-throat-acute/"],
        ["When to refer to the doctor", "Emergency referral is needed for stridor, drooling, breathing difficulty or a rapidly closing airway. Urgent same-day assessment is needed for severe dehydration, inability to swallow fluids, trismus, muffled voice, peritonsillar swelling, neck swelling or severe systemic illness. Routine GP review is appropriate for symptoms persisting beyond 1 week, recurrent episodes or uncertainty about the diagnosis."],
        ["Further resources", "NHS Pharmacy First service specification and NICE CKS Sore throat – acute.", "https://www.england.nhs.uk/publication/community-pharmacy-advanced-service-specification-nhs-pharmacy-first-service/"],
      ],
    },
    {
      type: "pharmacy-first",
      title: "Acute otitis media",
      summary: "Middle-ear infection, most often following a viral upper respiratory illness, particularly in children.",
      keywords: "acute otitis media ear infection earache fever child Pharmacy First 1 17",
      sections: [
        ["Eligibility and age", "The NHS Pharmacy First pathway is for children and young people aged 1 to 17 years. A child with ear symptoms must be assessed by a competent practitioner who can determine whether the presentation is acute otitis media and not otitis externa, wax or another cause."],
        ["Symptoms to assess", "Ask about ear pain, fever, irritability, poor feeding or sleep, reduced hearing, ear discharge and recent upper respiratory infection. Young children may pull or rub the ear, but ear pulling alone is not diagnostic."],
        ["What to look out for in consultation", "Check for otorrhoea, severe pain, mastoid pain or swelling, facial weakness, swelling behind or around the ear, systemic illness, vomiting, dehydration, recurrent episodes and immunosuppression. Children under 3 months with fever or a very unwell child are outside the routine pathway and need urgent assessment."],
        ["NICE guideline treatment pathway", "NICE CKS advises regular paracetamol or ibuprofen (age and weight appropriate) and self-care for most acute otitis media, with antibiotics not routinely given at first presentation. Use the Pharmacy First PGD for an immediate antibiotic when indicated (for example otorrhoea, severe or rapidly worsening illness, or the child is systemically unwell). Otherwise provide safety-netting and, where the PGD criteria allow, a back-up antibiotic in selected older children with severe symptoms. Amoxicillin is normally first line; alternatives include clarithromycin or erythromycin according to allergy, age and pregnancy. Persistent discharge or deterioration requires reassessment.", "https://cks.nice.org.uk/topics/otitis-media-acute/"],
        ["When to refer to the doctor", "Urgent same-day assessment is needed for otorrhoea with severe illness, mastoiditis features, facial weakness, meningism, severe or persistent pain, vomiting or dehydration, a child under 3 months with fever, or marked systemic illness. Refer if there is no improvement after 3 days, symptoms worsen, there are recurrent episodes or hearing loss persists after the infection."],
        ["Further resources", "NHS Pharmacy First service specification and NICE CKS Otitis media – acute.", "https://www.england.nhs.uk/publication/community-pharmacy-advanced-service-specification-nhs-pharmacy-first-service/"],
      ],
    },
    {
      type: "pharmacy-first",
      title: "Infected insect bites",
      summary: "Local infection or cellulitis following a bite or sting, distinguished from a normal inflammatory reaction.",
      keywords: "insect bite sting infected cellulitis redness swelling punctum Pharmacy First 1",
      sections: [
        ["Eligibility and age", "The NHS Pharmacy First pathway is for people aged 1 year and over with a likely local bacterial infection after an insect bite or sting. Confirm the bite history and exclude allergy, anaphylaxis or a bite or wound from another animal."],
        ["Symptoms to assess", "Ask about spreading redness, heat, tenderness, swelling, pus, pain and worsening after initial inflammation. A central punctum may be visible. Mild local itch and swelling after a bite may settle without antibiotics."],
        ["What to look out for in consultation", "Look for rapidly spreading cellulitis, abscess, fever or marked systemic illness, red streaking, lymphangitis or lymphadenopathy, immunosuppression, diabetes or poor circulation. Check whether the reaction followed a tick bite and whether a Lyme disease rash or systemic feature is present."],
        ["NICE guideline treatment pathway", "NICE CKS advises first-line flucloxacillin for 5–7 days in appropriate people. Doxycycline is an option for adults and children aged 12 years and over; clarithromycin or erythromycin may be used where a penicillin allergy or pregnancy requires an alternative. The Pharmacy First PGD has strict inclusion, allergy, pregnancy and contraindication criteria. Mild reactions can be managed with cold compresses, antihistamine or analgesia where suitable rather than antibiotics.", "https://cks.nice.org.uk/topics/insect-bites-and-stings/"],
        ["When to refer to the doctor", "Emergency or same-day urgent referral is required for anaphylaxis, facial or airway swelling, breathing difficulty, sepsis, rapidly spreading cellulitis, severe pain or marked systemic illness. Routine GP assessment is appropriate for a bite in a high-risk person, recurrent cellulitis, an abscess, an enlarging target rash after a tick bite or symptoms not improving within 48–72 hours."],
        ["Further resources", "NHS Pharmacy First service specification and NICE CKS Insect bites and stings.", "https://www.england.nhs.uk/publication/community-pharmacy-advanced-service-specification-nhs-pharmacy-first-service/"],
      ],
    },
    {
      type: "pharmacy-first",
      title: "Impetigo",
      summary: "A contagious superficial bacterial skin infection, usually presenting with erythema and golden or honey-coloured crusts.",
      keywords: "impetigo golden crust blister contagious skin infection Pharmacy First 1",
      sections: [
        ["Eligibility and age", "The NHS Pharmacy First pathway is for people aged 1 year and over with localised or widespread non-bullous or bullous impetigo where the PGD criteria are met. Confirm that lesions are impetigo rather than eczema, cold sores, ringworm or another infected skin condition."],
        ["Symptoms to assess", "Ask about new sores, blisters or erosions that develop golden-brown or honey-coloured crusts, spread at the edge and follow small breaks in the skin. Face, nose and around the mouth are commonly affected; spread may occur through scratching or direct contact."],
        ["What to look out for in consultation", "Check lesion extent, fever, pain, lymphadenopathy, systemic illness, bullous spread, eyelid or perioral involvement, recurrent episodes and infection in close contacts. Consider eczema or eczema herpeticum, chickenpox, fungal infection, cellulitis or an allergic reaction. Exclude people who are very unwell or at high risk of complications."],
        ["NICE guideline treatment pathway", "NICE CKS recommends hydrogen peroxide 1% cream for localised non-bullous impetigo where not at high risk of serious complications. If hydrogen peroxide is unsuitable or symptoms worsen, offer topical fusidic acid 2% for 5 days where appropriate. Widespread impetigo or bullous disease may require oral flucloxacillin for 5–7 days; clarithromycin or erythromycin are used for suitable penicillin-allergic or pregnancy scenarios. The exact Pharmacy First PGD determines eligible medicines, ages, formulations and exclusions.", "https://cks.nice.org.uk/topics/impetigo/"],
        ["When to refer to the doctor", "Refer urgently for fever or systemic illness, rapidly spreading infection, facial/eye involvement, widespread bullous disease, immunosuppression or suspected serious skin infection. Arrange GP review if lesions do not improve within 3–5 days, recur, become painful or involve a high-risk person."],
        ["Further resources", "NHS Pharmacy First service specification and NICE CKS Impetigo.", "https://www.england.nhs.uk/publication/community-pharmacy-advanced-service-specification-nhs-pharmacy-first-service/"],
      ],
    },
    {
      type: "pharmacy-first",
      title: "Shingles",
      summary: "Reactivation of varicella-zoster virus causing unilateral dermatomal pain followed by grouped vesicles.",
      keywords: "shingles herpes zoster rash vesicles blister unilateral dermatomal antiviral Pharmacy First 18",
      sections: [
        ["Eligibility and age", "The NHS Pharmacy First pathway is for adults aged 18 years and over who present within 72 hours of the rash starting, or later where a new lesion is still appearing and the PGD criteria are met. The rash must be localised and clinically consistent with shingles."],
        ["Symptoms to assess", "Ask about burning or stabbing pain, tingling or itching followed by a unilateral group of vesicles or blisters in a dermatomal distribution. It may occur with headache or fever and does not usually cross the midline."],
        ["What to look out for in consultation", "Check rash location (especially eye, ear, face or mouth), blisters at the tip of the nose, reduced vision or eye pain, facial weakness, hearing or balance change, severe pain, widespread or disseminated rash and immunosuppression. Pregnancy, severe kidney disease, pregnancy/breastfeeding and interacting medicines require specific exclusion or referral."],
        ["NICE guideline treatment pathway", "NICE CKS recommends antiviral treatment at the earliest opportunity in adults aged 50 years and over and for people at higher risk of severe disease or complications. Antivirals should usually be started within 72 hours of rash onset, and occasionally later if new lesions continue to appear or if complications are present. Pharmacy First PGDs commonly use aciclovir or valaciclovir; exact dose, age, renal function and pregnancy restrictions are defined by the current PGD. Give analgesia and supportive self-care advice. Immediate ophthalmology or urgent medical assessment is required for eye involvement.", "https://cks.nice.org.uk/topics/shingles/"],
        ["When to refer to the doctor", "Urgent same-day referral is required for shingles affecting the eye or ear, facial paralysis, a widespread/disseminated rash, severe illness or suspected internal involvement, and for immunocompromised or pregnant patients where the pathway is not appropriate. Refer after 72 hours if no longer eligible or if new lesions, severe pain or complications remain."],
        ["Further resources", "NHS Pharmacy First service specification and NICE CKS Shingles.", "https://www.england.nhs.uk/publication/community-pharmacy-advanced-service-specification-nhs-pharmacy-first-service/"],
      ],
    },
    {
      type: "pharmacy-first",
      title: "Uncomplicated urinary tract infection",
      summary: "Lower urinary symptoms in women aged 16–64 years when a complicated or systemic cause is not suspected.",
      keywords: "urinary tract infection UTI cystitis dysuria frequency urgency urine women Pharmacy First 16 64",
      sections: [
        ["Eligibility and age", "The NHS Pharmacy First pathway is for women aged 16 to 64 years with symptoms of uncomplicated lower urinary tract infection and no pregnancy, catheter or relevant complicating condition. Men, pregnant people and people outside this age range are not part of the standard pathway."],
        ["Symptoms to assess", "Ask about dysuria, urgency, frequency, suprapubic pain or tenderness, cloudy or strong-smelling urine and relapse or recurrence. Vaginal discharge or itch may indicate a different cause, such as thrush or bacterial vaginosis."],
        ["What to look out for in consultation", "Look for fever, loin/flank pain, rigors, nausea or vomiting, haematuria, significant back pain, systemic illness or sepsis. Check pregnancy possibility, recurrent symptoms, catheter use, diabetes, kidney disease, immunosuppression, structural or obstructive urinary problems, previous antibiotic allergy and drug interactions."],
        ["NICE guideline treatment pathway", "NICE CKS advises back-up or immediate antibiotics for an uncomplicated UTI according to symptom severity and risk. Nitrofurantoin is usually first choice for lower UTI where renal function and contraindications permit; trimethoprim is an alternative if there is no allergy and it is appropriate for the person. Community Pharmacy First PGDs usually allow a 3-day treatment course for an uncomplicated UTI in eligible women. Offer hydration and analgesia for symptom relief, but do not use dipstick testing alone to overrule clinical referral in older or complex patients.", "https://cks.nice.org.uk/topics/urinary-tract-infection-lower/"],
        ["When to refer to the doctor", "Emergency or urgent assessment is needed for fever, loin pain, rigors, vomiting, confusion or signs of sepsis. Refer routinely if symptoms include upper-tract features, pregnancy, catheterisation, men, age outside 16–64, recurrent infection, persistent haematuria, renal impairment or if symptoms do not improve as expected. Recurrent UTI should be reviewed for an underlying cause rather than repeatedly managed as uncomplicated."],
        ["Further resources", "NHS Pharmacy First service specification and NICE CKS Urinary tract infection (lower).", "https://www.england.nhs.uk/publication/community-pharmacy-advanced-service-specification-nhs-pharmacy-first-service/"],
      ],
    },
  ];

  window.healthEntries = [
    ...(window.healthEntries || []).filter((entry) => entry.type !== "pharmacy-first"),
    ...entries,
  ];
})();
