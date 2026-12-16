(() => {
  const condition = (title, summary, keywords, sections) => ({
    type: "otc-condition",
    title,
    summary,
    keywords,
    sections,
  });

  const medicine = (title, summary, keywords, sections) => ({
    type: "otc-medicine",
    title,
    summary,
    keywords,
    sections,
  });

  window.otcEntries = [
    condition("Headache", "Common headache patterns and self-care options, with urgent warning signs.", "head pain tension migraine painkiller paracetamol", [
      ["Typical symptoms", "Tension-type headache can feel like pressing or tightening on both sides of the head, face or neck. Migraine and other causes can have different symptoms; this guide cannot diagnose the cause.", ""],
      ["Red flags — get urgent help", "Call 999 for a sudden, extremely severe headache, new weakness or numbness, confusion, seizure, loss of vision, difficulty speaking, or a severe headache with a high fever and stiff neck. Seek prompt advice after a head injury or for a new, worsening or frequent headache.", ""],
      ["OTC treatment (adult example)", "If suitable, paracetamol 500–1,000 mg by mouth every 4–6 hours as needed; leave at least 4 hours between doses and do not exceed 4,000 mg in 24 hours. Follow the pack and use short-term; seek advice if pain persists, headaches recur, or pain relief is needed regularly. Avoid other products containing paracetamol.", ""],
      ["Counselling", "Rest, drink fluids and consider a quiet environment. Check other medicines and health conditions before choosing pain relief. Frequent painkiller use can itself cause headaches; seek advice if headaches recur or treatment is needed regularly.", ""],
      ["Trusted guide", "NHS: Headaches", "https://www.nhs.uk/conditions/headaches/"],
    ]),
    condition("Common cold", "A usually self-limiting viral illness with nose, throat and cough symptoms.", "cold blocked runny nose sneeze cough sore throat fever", [
      ["Typical symptoms", "Symptoms often develop gradually and can include a blocked or runny nose, sneezing, sore throat, cough, aches and a raised temperature. Most improve within 1–2 weeks.", ""],
      ["Red flags — get urgent help", "Call 999 for severe difficulty breathing, sudden chest pain, collapse or another emergency. Contact NHS 111 or a clinician for breathlessness, chest pain, a high temperature lasting over 3 days, worsening symptoms, symptoms not improving after 10 days, or a cough lasting over 3 weeks.", ""],
      ["OTC treatment (adult example)", "Rest and fluids are usually enough. For pain or fever, if suitable, adults may take paracetamol 500–1,000 mg every 4–6 hours (minimum 4 hours apart; maximum 4,000 mg in 24 hours), only while needed and as directed on the pack. Seek advice if fever lasts over 3 days or pain persists. Decongestant nasal sprays should not be used for more than 5 days.", ""],
      ["Counselling", "Antibiotics do not treat a viral cold. Check combination cold remedies carefully to avoid taking paracetamol twice. Ask a pharmacist before using decongestants if you have high blood pressure, take other medicines, are pregnant, or have a long-term condition.", ""],
      ["Trusted guide", "NHS: Common cold", "https://www.nhs.uk/conditions/common-cold/"],
    ]),
    condition("Hay fever", "Pollen allergy that commonly affects the nose, eyes and throat during pollen seasons.", "pollen allergy sneeze itchy watery eyes rhinitis cetirizine loratadine", [
      ["Typical symptoms", "Sneezing, itchy or runny/blocked nose, itchy red or watery eyes, itchy throat and sometimes cough or headache. Seasonal timing can help identify a pattern but does not confirm a diagnosis.", ""],
      ["Red flags — get urgent help", "Call 999 for sudden swelling of the tongue or throat, severe difficulty breathing, faintness or other signs of a serious allergic reaction. Ask a pharmacist or GP if symptoms worsen, affect sleep or daily life, or do not improve with pharmacy treatment.", ""],
      ["OTC treatment (adult examples)", "Choose one suitable non-drowsy antihistamine: cetirizine 10 mg once daily or loratadine 10 mg once daily while symptoms require it. Follow the specific product label; do not combine antihistamines unless advised. A pharmacist can help select eye drops or a nasal treatment if needed.", ""],
      ["Counselling", "Some people still feel sleepy with cetirizine or loratadine; do not drive or use machinery if affected and avoid alcohol if it makes you drowsy. Check with a pharmacist first for pregnancy, breastfeeding, kidney/liver problems or other medicines. A pharmacist can advise on reducing pollen exposure.", ""],
      ["Trusted guide", "NHS: Hay fever", "https://www.nhs.uk/conditions/hay-fever/"],
    ]),
    condition("Heartburn and acid reflux", "Burning chest discomfort or sour-tasting reflux after stomach contents move into the food pipe.", "indigestion reflux heartburn acid omeprazole", [
      ["Typical symptoms", "A burning feeling in the chest, often after eating, or an unpleasant sour taste in the mouth. Recurrent symptoms may have other causes and should not be self-diagnosed.", ""],
      ["Red flags — get urgent help", "Call 999 for chest pain with breathlessness, sweating, faintness or pain spreading to the arm or jaw. Seek prompt medical advice for difficulty or pain when swallowing, vomiting blood, black stools, unexplained weight loss, persistent vomiting or frequent symptoms.", ""],
      ["OTC treatment (adult example)", "For adults aged 18 or over, non-prescription omeprazole is commonly taken as 20 mg once daily for up to 14 days; follow the product leaflet. A pharmacist can discuss whether an antacid or alginate is more appropriate for occasional symptoms.", ""],
      ["Counselling", "Omeprazole may take a few days to work and is not for immediate relief. Do not continue a bought course beyond 14 days without medical advice. Ask a pharmacist to check interactions (including clopidogrel) and seek review if symptoms persist, return quickly or worsen.", ""],
      ["Trusted guide", "NHS: Heartburn and acid reflux", "https://www.nhs.uk/conditions/heartburn-and-acid-reflux/"],
    ]),
    condition("Acute diarrhoea", "Loose or watery stools, often settling within a few days; preventing dehydration is the priority.", "diarrhea loose stool gastroenteritis loperamide dehydration oral rehydration", [
      ["Typical symptoms", "Passing loose or watery stools more often than usual; nausea, cramps or vomiting can occur. Many short episodes improve without medicine.", ""],
      ["Red flags — get urgent help", "Seek urgent advice for blood in the stool, severe or persistent abdominal pain, signs of dehydration (very little urine, marked dizziness, unusual drowsiness), inability to keep fluids down, or if you are seriously unwell. Contact a clinician if diarrhoea lasts more than 7 days.", ""],
      ["OTC treatment (adult example)", "Replace fluids; an oral rehydration sachet can be mixed exactly as the packet directs. Adults and people aged 12+ may use loperamide for short-term diarrhoea: 4 mg initially, then 2 mg after each loose stool, maximum 12 mg in 24 hours for non-prescription use. Stop when settled and do not use for more than 48 hours without advice.", ""],
      ["Counselling", "Do not use loperamide if there is blood in the stool with a high temperature, constipation or a swollen abdomen; ask a pharmacist if you have inflammatory bowel disease or are taking other medicines. Keep drinking small, frequent amounts and wash hands carefully.", ""],
      ["Trusted guide", "NHS: Diarrhoea and vomiting", "https://www.nhs.uk/symptoms/diarrhoea-and-vomiting/"],
    ]),
    condition("Sore throat", "Throat pain or irritation, commonly caused by a viral infection and usually improving within a week.", "throat pain swallowing tonsils paracetamol lozenge", [
      ["Typical symptoms", "A scratchy or painful throat, discomfort when swallowing and sometimes cough, runny nose or a mild temperature. Most sore throats get better by themselves within about a week.", ""],
      ["Red flags — get urgent help", "Call 999 for severe difficulty breathing or if the throat feels like it is closing. Seek urgent advice for inability to swallow fluids, drooling, a muffled voice, severe or rapidly worsening symptoms, or signs of dehydration. Get medical advice if not improving after a week.", ""],
      ["OTC treatment (adult example)", "If suitable, adults can use paracetamol 500–1,000 mg every 4–6 hours, at least 4 hours apart, maximum 4,000 mg in 24 hours, only while needed and according to the pack. Medicated lozenges may offer modest relief and must be used as their leaflet directs. Get advice if the sore throat is not improving within a week.", ""],
      ["Counselling", "Drink fluids and try cool or soft foods. Do not give aspirin to anyone under 16. Avoid duplicate paracetamol in cold/flu products. Ask a pharmacist if you are unsure which pain relief is suitable, especially during pregnancy or with existing conditions.", ""],
      ["Trusted guide", "NHS: Sore throat", "https://www.nhs.uk/symptoms/sore-throat/"],
    ]),
    condition("Itchy bites and local skin irritation", "A small itchy or inflamed area can follow an insect bite or sting; severe reactions need urgent care.", "insect bite sting itchy skin rash hydrocortisone", [
      ["Typical symptoms", "A small localised itchy, red or swollen area around a bite or sting is common. Skin appearance alone cannot rule out infection or another cause.", ""],
      ["Red flags — get urgent help", "Call 999 for swelling of the mouth or throat, breathing difficulty, faintness or a rapidly spreading severe reaction. Seek advice if the area becomes increasingly hot, painful, swollen, develops pus, or you feel feverish.", ""],
      ["OTC treatment (adult example)", "A pharmacist may advise 1% hydrocortisone cream for suitable minor irritation: apply a thin layer once or twice daily, for no longer than 7 days unless a clinician directs otherwise. Follow age restrictions and the product leaflet.", ""],
      ["Counselling", "Do not apply hydrocortisone to the face, genitals, broken or infected skin unless a healthcare professional advises it. Avoid scratching; a cool compress may soothe the area. Ask a pharmacist before use in pregnancy, on children, or over large areas.", ""],
      ["Trusted guide", "NHS: Insect bites and stings", "https://www.nhs.uk/conditions/insect-bites-and-stings/"],
    ]),
    medicine("Paracetamol", "Pain relief and fever reduction; check for duplicate ingredients in combination products.", "pain fever headache cold dose analgesic", [
      ["Indication", "Short-term relief of mild to moderate pain and fever.", ""],
      ["Adult example dose", "For 500 mg tablets: 500–1,000 mg by mouth per dose, at least 4 hours apart; maximum 4,000 mg (8 tablets) in 24 hours. Some people need a lower maximum; use the pack or ask a pharmacist.", ""],
      ["Duration", "Use the lowest effective dose for the shortest time. Seek advice if fever lasts more than 3 days, pain is not improving, or you need it regularly.", ""],
      ["Contraindications and cautions", "Do not take if allergic to paracetamol. Check with a pharmacist/clinician if you have liver or kidney problems, weigh less than 50 kg, regularly drink a lot of alcohol, or take other paracetamol-containing products. Overdose is an emergency even if you feel well.", ""],
      ["Counselling", "Check the strength and active ingredients on every pack; do not exceed the daily maximum or double a missed dose. Ask urgently for help if more than the recommended amount is taken.", ""],
      ["Trusted medicine information", "NHS: Paracetamol for adults", "https://www.nhs.uk/medicines/paracetamol-for-adults/"],
    ]),
    medicine("Ibuprofen", "An anti-inflammatory painkiller for short-term pain and fever when suitable.", "pain inflammation fever NSAID tablets", [
      ["Indication", "Short-term relief of pain, inflammation and fever.", ""],
      ["Adult example dose", "For 200 mg tablets: 200–400 mg by mouth up to 3 times daily, at least 4 hours apart; maximum 1,200 mg in 24 hours without prescription. Take with or after food and follow the specific pack.", ""],
      ["Duration", "Use the lowest effective dose for the shortest time. Do not use bought tablets for longer than 10 days unless a doctor advises; seek advice sooner if symptoms worsen.", ""],
      ["Contraindications and cautions", "Avoid if allergic to ibuprofen/aspirin/other NSAIDs or if you have or have had a stomach ulcer/bleeding. Ask a pharmacist first with asthma, heart, liver or kidney disease, blood-clotting problems, stroke history, pregnancy, or other medicines. Do not combine with another NSAID.", ""],
      ["Counselling", "Take with food, do not exceed the packet dose, and stop if you develop black stools, vomiting blood, severe stomach pain, breathing problems or facial swelling; seek urgent help for serious symptoms.", ""],
      ["Trusted medicine information", "NHS: Ibuprofen for adults", "https://www.nhs.uk/medicines/ibuprofen-for-adults/"],
    ]),
    medicine("Cetirizine", "An antihistamine for hay fever and other allergy symptoms; may cause sleepiness.", "allergy antihistamine hay fever itching hives dose", [
      ["Indication", "Relief of symptoms such as sneezing, itchy/runny nose, itchy eyes and some itchy skin reactions.", ""],
      ["Adult example dose", "Adults and people aged 12+ usually take 10 mg once daily. Follow the product label; some people with kidney problems need a lower dose.", ""],
      ["Duration", "Use while symptoms require it and follow pack directions. Ask a pharmacist if symptoms continue despite treatment.", ""],
      ["Contraindications and cautions", "Do not take if allergic to cetirizine or a related ingredient. Ask a pharmacist before use with kidney disease, pregnancy/breastfeeding, or other medicines that cause drowsiness.", ""],
      ["Counselling", "It can make some people sleepy. Avoid driving, machinery and alcohol if affected. Do not combine with another antihistamine unless advised.", ""],
      ["Trusted medicine information", "NHS: Cetirizine", "https://www.nhs.uk/medicines/cetirizine/"],
    ]),
    medicine("Loratadine", "A usually non-drowsy antihistamine used for hay fever and other allergy symptoms.", "allergy antihistamine hay fever itchy eyes dose", [
      ["Indication", "Relief of hay fever and other allergy symptoms, including itchy eyes, sneezing and runny nose.", ""],
      ["Adult example dose", "Adults usually take 10 mg once daily. Follow the product leaflet; liver problems can require a lower or less frequent dose.", ""],
      ["Duration", "Use as needed during symptoms or as directed on the pack. Ask a pharmacist if symptoms persist or worsen.", ""],
      ["Contraindications and cautions", "Do not take if allergic to loratadine or its ingredients. Ask a pharmacist first if you have significant liver problems, are pregnant/breastfeeding, or take other medicines.", ""],
      ["Counselling", "Although usually non-drowsy, sleepiness can occur. Do not drive or use machinery if affected, and do not take more than one antihistamine unless advised.", ""],
      ["Trusted medicine information", "NHS: Loratadine", "https://www.nhs.uk/medicines/loratadine/"],
    ]),
    medicine("Loperamide", "Short-term symptom relief for uncomplicated diarrhoea; it does not treat the cause.", "diarrhoea diarrhea loose stool antidiarrhoeal dose", [
      ["Indication", "Short-term symptom control for acute diarrhoea in adults and people aged 12 years or over.", ""],
      ["Adult example dose", "For 2 mg tablets/capsules: take 4 mg initially, then 2 mg after each loose stool; non-prescription maximum is 12 mg in 24 hours. Stop when symptoms settle.", ""],
      ["Duration", "Do not take for more than 48 hours without medical advice. Follow the specific pack.", ""],
      ["Contraindications and cautions", "Do not use with blood in the stool and high temperature, constipation or a swollen abdomen, or some inflammatory bowel conditions. Not for children under 12 unless specifically prescribed. Ask a pharmacist if pregnant/breastfeeding or taking other medicines.", ""],
      ["Counselling", "Keep up fluids; oral rehydration solution may be appropriate. Stop and seek advice if symptoms persist, worsen or you develop constipation, abdominal swelling or dehydration.", ""],
      ["Trusted medicine information", "NHS: Loperamide", "https://www.nhs.uk/medicines/loperamide/"],
    ]),
    medicine("Omeprazole (OTC)", "A short-course acid-reducing medicine for frequent heartburn and acid reflux in adults.", "heartburn indigestion reflux proton pump inhibitor PPI dose", [
      ["Indication", "Short-term treatment of frequent heartburn/acid reflux for adults using a non-prescription product.", ""],
      ["Adult example dose", "20 mg by mouth once daily, following the product leaflet. OTC products are for adults aged 18 and over.", ""],
      ["Duration", "Do not use a bought course for longer than 14 days. Seek medical advice if symptoms continue, worsen or return soon after treatment.", ""],
      ["Contraindications and cautions", "Do not take if allergic to omeprazole or related medicines. Ask a pharmacist to check other medicines (including clopidogrel), pregnancy, significant liver disease or concerning symptoms before use.", ""],
      ["Counselling", "It may take a few days to work and is not for immediate relief. Swallow or use the formulation exactly as instructed; seek review for swallowing difficulty, unexplained weight loss, vomiting blood or black stools.", ""],
      ["Trusted medicine information", "NHS: Omeprazole", "https://www.nhs.uk/medicines/omeprazole/"],
    ]),
    medicine("Hydrocortisone 1% skin cream", "A mild topical steroid sometimes used briefly for suitable itchy skin irritation.", "itchy skin rash insect bite steroid cream dose eczema", [
      ["Indication", "Short-term relief of selected mild inflammatory skin conditions or insect-bite reactions; ask a pharmacist whether it is appropriate.", ""],
      ["Adult example dose", "Apply a thin layer once or twice daily to the affected area. The amount and age restrictions depend on the product; follow the label.", ""],
      ["Duration", "Do not use for more than 7 days unless a doctor or pharmacist tells you to.", ""],
      ["Contraindications and cautions", "Do not use on the face, genitals, broken or infected skin, acne or fungal skin conditions unless a clinician advises. Avoid use in children below the product's age limit; ask a pharmacist if pregnant/breastfeeding or applying over a large area.", ""],
      ["Counselling", "Wash hands after use unless treating the hands. Apply sparingly, avoid covering with airtight dressings, and stop if the skin worsens or appears infected.", ""],
      ["Trusted medicine information", "NHS: Hydrocortisone for skin", "https://www.nhs.uk/medicines/hydrocortisone-for-skin/"],
    ]),
  ];

  window.healthEntries = [...(window.healthEntries || []), ...window.otcEntries];
})();
