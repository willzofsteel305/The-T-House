(() => {
  const categories = {
    cardiovascular: "CATEGORY 1: CARDIOVASCULAR MEDICINES",
    endocrine: "CATEGORY 2: DIABETES AND ENDOCRINE MEDICINES",
    mentalHealth: "CATEGORY 3: MENTAL HEALTH AND NEUROLOGICAL MEDICINES",
    respiratory: "CATEGORY 4: RESPIRATORY MEDICINES",
    gastrointestinal: "CATEGORY 5: GASTROINTESTINAL MEDICINES",
    musculoskeletal: "CATEGORY 6: MUSCULOSKELETAL SYSTEM MEDICINES",
    liver: "CATEGORY 7: LIVER MEDICINES",
    kidney: "CATEGORY 8: KIDNEY MEDICINES",
    skin: "CATEGORY 9: SKIN MEDICINES",
  };

  const medicines = [
    ["Bisoprolol", categories.cardiovascular, "Beta-blocker used for hypertension, angina and heart failure.", "High blood pressure, angina and stable chronic heart failure; indication and formulation determine the regimen.", "Take regularly at the prescribed time. Do not stop suddenly without prescriber advice. Check pulse and blood pressure as advised; report fainting, very slow pulse or worsening breathlessness.", "May cause tiredness, dizziness, cold hands/feet or a slow pulse. Use caution with asthma/COPD, diabetes (may mask hypoglycaemia symptoms), conduction problems and other rate-lowering medicines.", "bisoprolol"],
    ["Losartan", categories.cardiovascular, "Angiotensin-II receptor blocker (ARB) used for blood pressure and selected kidney or heart conditions.", "Hypertension, selected people with type 2 diabetic kidney disease, and heart failure when clinically appropriate.", "Take consistently each day. Keep blood-test appointments for kidney function and potassium, especially after starting or dose changes. Avoid potassium salt substitutes unless advised.", "Can cause dizziness, raised potassium or kidney-function changes. Contraindicated in pregnancy; contact a prescriber promptly if pregnant or planning pregnancy.", "losartan"],
    ["Candesartan", categories.cardiovascular, "Angiotensin-II receptor blocker (ARB) used for hypertension and heart failure.", "High blood pressure and heart failure, with treatment selected and titrated by a clinician.", "Take at the same time daily. Attend blood tests for kidney function and potassium after starting or changes. Avoid potassium supplements/salt substitutes unless advised.", "Dizziness, low blood pressure, raised potassium or kidney-function changes may occur. Do not use in pregnancy; seek prompt prescriber advice if pregnant.", "candesartan"],
    ["Furosemide", categories.cardiovascular, "Loop diuretic that removes excess fluid and can lower blood pressure.", "Fluid retention/oedema associated with heart failure and other conditions; sometimes hypertension.", "Usually take earlier in the day to reduce night-time urination; follow the prescribed schedule. Rise slowly if dizzy, maintain fluid advice given by the care team, and attend kidney/electrolyte monitoring.", "Can cause dehydration, low blood pressure, low sodium/potassium and kidney-function changes. Report severe thirst, cramps, fainting or markedly reduced urine.", "furosemide"],
    ["Indapamide", categories.cardiovascular, "Thiazide-like diuretic used mainly for hypertension.", "Hypertension; formulation and dose are product-specific.", "Take in the morning as prescribed. Do not substitute immediate-release tablets for modified-release tablets without a prescriber/pharmacist check. Attend blood tests as advised.", "May cause dizziness, dehydration, low sodium/potassium or gout. Seek advice about severe weakness, confusion, cramps or fainting.", "indapamide"],
    ["Apixaban", categories.cardiovascular, "Direct oral anticoagulant (DOAC) that reduces blood-clot risk.", "Stroke prevention in non-valvular atrial fibrillation and treatment/prevention of venous thromboembolism, with indication-specific regimens.", "Take twice daily as prescribed and do not stop without urgent advice. If a dose is missed, follow the current patient leaflet; do not double a dose unless instructed. Tell clinicians/dentists before procedures and check before using NSAIDs or new medicines.", "Bleeding is the main serious risk. Seek urgent help for uncontrolled bleeding, black stools, blood in urine/vomit, severe headache after injury or significant head injury. Dose may depend on kidney function, age, weight and indication.", "apixaban"],
    ["Rivaroxaban", categories.cardiovascular, "Direct oral anticoagulant (DOAC) that reduces blood-clot risk.", "Stroke prevention in non-valvular atrial fibrillation and treatment/prevention of venous thromboembolism, with indication-specific doses.", "Follow the prescribed schedule carefully. Some strengths/doses must be taken with food; check the exact pack instructions. Do not stop suddenly without medical advice. Tell clinicians/dentists before procedures and check interactions.", "Bleeding is the main serious risk. Seek urgent help for uncontrolled bleeding, black stools, blood in urine/vomit, severe headache after injury or significant head injury. Dose depends on indication and kidney function.", "rivaroxaban"],
    ["Clopidogrel", categories.cardiovascular, "Antiplatelet medicine that reduces harmful blood-clot formation.", "Prevention of atherothrombotic events after myocardial infarction, ischaemic stroke or peripheral arterial disease; sometimes after coronary stenting.", "Take once daily as prescribed and do not stop after a stent or vascular event unless the specialist says so. Tell healthcare professionals before surgery/dental work. Check before taking omeprazole/esomeprazole or NSAIDs because of interactions/bleeding risk.", "Bruising and bleeding may occur. Seek urgent help for serious bleeding, black stools or blood in urine/vomit. Report unusual persistent bruising or bleeding.", "clopidogrel"],
    ["Simvastatin", categories.cardiovascular, "Statin that lowers cholesterol and cardiovascular risk.", "Treatment of raised cholesterol and prevention of cardiovascular events in people for whom it is recommended.", "Take in the evening if prescribed as standard simvastatin tablets. Avoid grapefruit/grapefruit juice and check with a pharmacist before starting antibiotics, antifungals or other new medicines. Continue lifestyle measures.", "Report unexplained muscle pain, tenderness or weakness, particularly with fever or feeling unwell. Liver tests may be needed. Interactions can increase muscle injury risk.", "simvastatin"],
    ["Ezetimibe", categories.cardiovascular, "Cholesterol-lowering medicine that reduces intestinal absorption of cholesterol.", "Primary hypercholesterolaemia, often with a statin or when a statin is unsuitable; other uses require specialist advice.", "Usually taken once daily, with or without food, at a consistent time. If also taking a bile-acid sequestrant, follow the required separation interval in the product instructions.", "Report unexplained muscle pain or weakness, especially if used with a statin. A clinician may check liver enzymes and lipids.", "ezetimibe"],
    ["Gliclazide", categories.endocrine, "Sulfonylurea that lowers blood glucose by increasing insulin release.", "Type 2 diabetes when additional glucose-lowering treatment is required.", "Take with breakfast or the first main meal as directed; never skip meals. Modified-release and standard tablets have different schedules—do not switch formulations without advice. Know how to recognise and treat hypoglycaemia.", "Can cause low blood glucose and weight gain. Carry fast-acting glucose if advised. Discuss sick days, driving and missed meals with the diabetes team.", "gliclazide"],
    ["Empagliflozin", categories.endocrine, "SGLT2 inhibitor used for type 2 diabetes and selected heart/kidney conditions.", "Type 2 diabetes, chronic heart failure and chronic kidney disease in eligible patients; exact licensed use depends on product and guidance.", "Take once daily as prescribed and maintain the fluid guidance from the care team. Follow sick-day rules: clinicians may advise temporarily withholding during significant acute illness, prolonged fasting or surgery. Do not stop without discussing.", "Can increase genital/urinary infections and dehydration. Seek urgent care for nausea/vomiting, abdominal pain, rapid/deep breathing or unusual drowsiness (possible ketoacidosis), even if glucose is not very high.", "empagliflozin"],
    ["Dapagliflozin", categories.endocrine, "SGLT2 inhibitor used for type 2 diabetes and selected heart/kidney conditions.", "Type 2 diabetes, chronic heart failure and chronic kidney disease in eligible patients; exact licensed use depends on product and guidance.", "Take once daily as prescribed. Follow sick-day instructions from the care team; temporary withholding may be needed during significant illness, prolonged fasting or surgery. Maintain appropriate hydration and do not stop without advice.", "Can cause genital/urinary infections and dehydration. Urgent assessment is needed for nausea/vomiting, abdominal pain, rapid/deep breathing or unusual drowsiness (possible ketoacidosis), even if glucose is not very high.", "dapagliflozin"],
    ["Sitagliptin", categories.endocrine, "DPP-4 inhibitor that helps regulate blood glucose in type 2 diabetes.", "Type 2 diabetes, alone or alongside other glucose-lowering medicines when appropriate.", "Take once daily, with or without food. The prescribed dose may need adjustment in kidney impairment; do not change it yourself. Continue diet, activity and glucose-monitoring advice.", "Low blood glucose risk increases when combined with insulin or a sulfonylurea. Seek prompt advice for persistent severe abdominal pain (possible pancreatitis) or a serious allergic reaction.", "sitagliptin"],
    ["Levothyroxine", categories.endocrine, "Thyroid hormone replacement for hypothyroidism.", "Treatment of an underactive thyroid and other specialist-directed thyroid indications.", "Take consistently on an empty stomach, usually before breakfast. Separate from iron, calcium and some antacids as advised because they reduce absorption. Do not switch brand/formulation without checking with the prescriber; attend thyroid blood tests.", "The dose is adjusted using symptoms and thyroid tests. Palpitations, tremor, sweating or unexplained weight loss may indicate excessive replacement; report them.", "levothyroxine"],
    ["Carbimazole", categories.endocrine, "Antithyroid medicine that reduces thyroid hormone production.", "Hyperthyroidism/thyrotoxicosis, with treatment and monitoring supervised by a clinician.", "Take at regular times as prescribed and attend thyroid and blood monitoring. Do not stop or alter the dose without advice. Tell the prescriber promptly if pregnant or planning pregnancy.", "Important rare risk: agranulocytosis. Stop taking it and seek urgent same-day medical advice for sore throat, mouth ulcers, fever or other infection symptoms; a blood count is needed. Also report jaundice or dark urine.", "carbimazole"],
    ["Fluoxetine", categories.mentalHealth, "SSRI antidepressant used for depression and several other mental-health conditions.", "Depression, obsessive-compulsive disorder and bulimia nervosa; other uses depend on specialist assessment.", "Usually taken once daily, morning if it affects sleep. Benefit may take several weeks. Do not stop suddenly without advice; a clinician may taper. Ask before using other serotonergic medicines or St John's wort.", "Nausea, sleep changes, anxiety or sexual effects may occur. Seek urgent help for suicidal thoughts, severe agitation, serotonin-syndrome symptoms or an allergic reaction. Review bleeding risk with NSAIDs/anticoagulants.", "fluoxetine"],
    ["Citalopram", categories.mentalHealth, "SSRI antidepressant used to treat depression and panic disorder.", "Depression and panic disorder, following clinical assessment.", "Take once daily at the same time. Do not stop suddenly; seek advice about tapering. Check with a clinician before starting other medicines, including those affecting heart rhythm or serotonin.", "Can cause nausea, sleep changes and sexual effects. Dose limits apply due to QT prolongation risk, particularly in older adults and people with cardiac/electrolyte risks. Seek urgent help for fainting, palpitations or suicidal thoughts.", "citalopram"],
    ["Mirtazapine", categories.mentalHealth, "Antidepressant used for major depressive episodes.", "Depression; treatment choice depends on symptoms, medical history and other medicines.", "Usually taken once daily in the evening because it can cause sleepiness; follow the prescribed dose and formulation directions. Avoid alcohol if it increases drowsiness. Do not stop suddenly without advice.", "Sleepiness, increased appetite and weight gain are common. Avoid driving if impaired. Seek urgent advice for suicidal thoughts, severe infection symptoms or signs of mania.", "mirtazapine"],
    ["Amitriptyline", categories.mentalHealth, "Tricyclic antidepressant also used at lower doses for certain pain conditions.", "Neuropathic pain, migraine prevention and depression; dose and formulation differ substantially by indication.", "Often taken in the evening if prescribed for pain because of drowsiness. Follow the indication-specific prescription; do not use another person's tablets. Avoid alcohol and take care driving until effects are known.", "May cause dry mouth, constipation, blurred vision, dizziness and sleepiness. Overdose can be dangerous; store securely. Seek advice for urinary retention, fainting, abnormal heartbeat or worsening mood/self-harm thoughts.", "amitriptyline"],
    ["Pregabalin", categories.mentalHealth, "Anticonvulsant medicine used for neuropathic pain, epilepsy and generalised anxiety disorder.", "Peripheral/central neuropathic pain, adjunctive treatment of partial seizures, and generalised anxiety disorder in adults.", "Take regularly at the prescribed times. Do not stop abruptly; tapering is required. Do not share: pregabalin is a controlled drug. Avoid alcohol and check before using opioids or sedatives due to breathing/sedation risks.", "Dizziness and sleepiness are common; avoid driving if affected. Dose requires adjustment in kidney impairment. Report swelling, breathing difficulty, mood changes or signs of dependence/misuse.", "pregabalin"],
    ["Gabapentin", categories.mentalHealth, "Anticonvulsant used for neuropathic pain and as adjunctive treatment of epilepsy.", "Peripheral neuropathic pain and partial seizures; indication and renal function determine the regimen.", "Take at the prescribed times. Antacids containing aluminium or magnesium can reduce absorption; separate doses as the product leaflet advises. Do not stop suddenly without a tapering plan. Avoid alcohol and check opioid/sedative combinations.", "Dizziness and sleepiness are common; avoid driving if affected. Dose needs adjustment in kidney impairment. Seek help for breathing difficulty, severe rash or significant mood changes.", "gabapentin"],
    ["Propranolol", categories.mentalHealth, "Beta-blocker used for several cardiovascular and non-cardiovascular indications.", "Examples include migraine prevention, tremor, selected anxiety symptoms, angina and arrhythmias; formulations and doses are indication-specific.", "Follow the exact prescribed schedule; immediate-release and modified-release products are not interchangeable. Do not stop suddenly without advice. Check pulse/blood pressure guidance and discuss use before surgery.", "May cause tiredness, dizziness, slow pulse or cold extremities. It can worsen asthma/bronchospasm and mask low-glucose warning signs. Seek advice for wheezing, fainting or very slow pulse.", "propranolol"],
    ["Duloxetine", categories.mentalHealth, "SNRI antidepressant used for depression, anxiety and certain chronic pain conditions.", "Major depression, generalised anxiety disorder, diabetic neuropathic pain and selected chronic pain indications.", "Swallow capsules whole; take at a consistent time, with or without food as directed. Do not stop suddenly—withdrawal effects can occur; ask for a tapering plan. Avoid St John's wort and check interactions.", "Nausea, dry mouth, constipation, sleepiness or increased blood pressure can occur. Seek urgent advice for suicidal thoughts, jaundice, severe agitation or serotonin-syndrome symptoms.", "duloxetine"],
    ["Budesonide", categories.respiratory, "Inhaled corticosteroid used as preventer treatment for asthma and some COPD regimens.", "Long-term control of asthma; selected COPD combinations/regimens. Not a rapid-relief inhaler unless part of a specifically prescribed combination reliever plan.", "Use the prescribed inhaler/device regularly and check technique with a pharmacist. Rinse mouth and spit after use; use a spacer only if compatible with that device. Do not stop preventer treatment without review.", "Can cause oral thrush and hoarse voice; rinsing helps reduce risk. Seek review for persistent mouth symptoms, worsening breathing or repeated chest infections. Strengths/devices are not interchangeable.", "budesonide"],
    ["Tiotropium", categories.respiratory, "Long-acting muscarinic antagonist (LAMA) bronchodilator.", "Maintenance bronchodilation for COPD and, for specified products, add-on asthma treatment.", "Use once daily with the exact prescribed inhaler: HandiHaler capsules are inhaled via the device and must never be swallowed; Respimat is a different inhaler with different strength and technique. Ask for a device demonstration.", "Dry mouth is common. Avoid getting spray/powder in the eyes; report eye pain/blurred vision or difficulty passing urine. Not for sudden breathlessness—use the prescribed reliever/action plan.", "tiotropium"],
    ["Montelukast", categories.respiratory, "Leukotriene receptor antagonist used as add-on asthma prevention and for allergic rhinitis in selected patients.", "Preventer/add-on treatment for asthma and selected allergic rhinitis; it is not a reliever for an acute asthma attack.", "Take regularly as prescribed, often in the evening; formulation and age indication vary. Continue inhaled preventer unless the prescriber changes it. Discuss persistent symptoms rather than increasing the dose yourself.", "Important: mood, sleep or behaviour changes, including suicidal thoughts, have been reported. Stop and contact the prescriber promptly if new neuropsychiatric symptoms occur. Seek emergency help for self-harm risk or severe breathing difficulty.", "montelukast"],
    ["Fluticasone", categories.respiratory, "Corticosteroid available in inhaled and nasal formulations for airway inflammation.", "Inhaled products prevent/control asthma and selected COPD regimens; nasal products treat allergic rhinitis. Formulations and doses are not interchangeable.", "Check whether the prescription is for an inhaler or nasal spray and use the correct device. Inhaled use: rinse mouth and spit after each dose. Nasal spray: use regularly as directed and aim away from the nasal septum. Do not exceed the prescribed dose.", "Inhaled forms may cause oral thrush/hoarseness; nasal forms may cause irritation or nosebleeds. Seek review for persistent nosebleeds, visual symptoms, worsening asthma or signs of adrenal effects with high-dose/long-term use.", "fluticasone"],
    ["Lansoprazole", categories.gastrointestinal, "Proton pump inhibitor (PPI) that reduces gastric acid.", "Gastro-oesophageal reflux, peptic ulcer disease and gastroprotection in selected patients; part of some H. pylori regimens.", "Usually take before food, commonly in the morning; follow the exact product instructions. Swallow gastro-resistant capsules/tablets as directed and do not crush unless the leaflet allows an alternative method. Review ongoing need.", "Headache, abdominal discomfort, diarrhoea or constipation can occur. Long-term use may need review for low magnesium, B12 deficiency, fracture or infection risks. Check interactions, including clopidogrel and some antifungals.", "lansoprazole"],
    ["Esomeprazole", categories.gastrointestinal, "Proton pump inhibitor (PPI) that reduces gastric acid.", "Reflux/oesophagitis, peptic ulcer disease, H. pylori combination therapy and gastroprotection in selected patients.", "Take as prescribed, usually before a meal. Swallow gastro-resistant dosage forms as directed; some products allow granules to be dispersed—check the leaflet. Review long-term treatment and do not change a combination regimen yourself.", "Headache, abdominal pain, diarrhoea or constipation can occur. Long-term use may need review for magnesium/B12 deficiency, fracture or infection risks. Check interactions, especially clopidogrel and other medicines affected by gastric pH.", "esomeprazole"],
    ["Mesalazine", categories.gastrointestinal, "5-aminosalicylate anti-inflammatory used for inflammatory bowel disease.", "Induction or maintenance of remission in ulcerative colitis; some formulations are used for Crohn's disease under specialist care.", "Follow the prescribed brand and formulation exactly: tablets, granules, suppositories, foam and enemas deliver medicine to different sites and are not interchangeable. Do not crush modified-release products unless the leaflet permits. Attend kidney monitoring.", "Report unexplained bruising, severe abdominal pain, fever/rash or worsening diarrhoea promptly. Rare kidney, blood or heart problems can occur. Keep up with renal-function tests as advised.", "mesalazine"],
    ["Linaclotide", categories.gastrointestinal, "Guanylate cyclase-C agonist that increases intestinal fluid and bowel movement.", "Irritable bowel syndrome with constipation (IBS-C) in adults; other constipation uses depend on local authorisation and clinical advice.", "Take the prescribed capsule once daily on an empty stomach, at least 30 minutes before a meal. Swallow whole with water; if unable to swallow, follow the product leaflet for opening/dispersing contents. Do not take an extra dose for a missed one.", "Diarrhoea is common and may be severe. Stop and contact a clinician if severe or persistent, particularly with dizziness, fainting or reduced urination (dehydration). Seek review if symptoms worsen or there is blood in stool.", "linaclotide"],
    ["Naproxen", categories.musculoskeletal, "Non-steroidal anti-inflammatory drug (NSAID) used for pain and inflammation.", "Musculoskeletal pain and inflammatory conditions, including arthritis; use the lowest effective prescribed dose for the shortest appropriate duration.", "Take with or after food. Do not combine with ibuprofen or other NSAIDs unless specifically instructed. Check before using with anticoagulants or blood-pressure medicines.", "Can cause stomach ulcer/bleeding, kidney injury, fluid retention and cardiovascular events. Avoid or seek specialist advice with previous ulcer/bleeding, significant kidney/heart disease, NSAID-sensitive asthma or pregnancy.", "naproxen"],
    ["Celecoxib", categories.musculoskeletal, "Selective COX-2 NSAID used to relieve pain and inflammation.", "Osteoarthritis, rheumatoid arthritis and ankylosing spondylitis in suitable adults.", "Use only as prescribed at the lowest effective dose for the shortest duration. Do not take with another NSAID unless directed. Seek advice before combining with aspirin, anticoagulants or blood-pressure medicines.", "May cause ulcer/bleeding, kidney injury, fluid retention and cardiovascular events despite COX-2 selectivity. Avoid in some cardiovascular disease, active ulceration, severe renal/hepatic disease and late pregnancy; verify current product contraindications.", "celecoxib"],
    ["Allopurinol", categories.musculoskeletal, "Xanthine oxidase inhibitor that lowers uric acid.", "Long-term prevention of gout flares and selected urate-related conditions; it does not treat acute pain from a gout flare.", "Take regularly as prescribed and maintain fluid advice. Do not stop during a gout flare without advice. Report rash immediately, especially with fever, mouth sores or facial swelling.", "A potentially severe hypersensitivity skin reaction can occur, especially early in treatment. Dose may need kidney-function adjustment; interactions include azathioprine and mercaptopurine.", "allopurinol"],
    ["Colchicine", categories.musculoskeletal, "Anti-inflammatory medicine that reduces neutrophil activity in gout.", "Treatment or prevention of gout flares and selected specialist indications such as familial Mediterranean fever.", "Follow the exact prescribed short-course dose; the safe amount can be close to a toxic dose. Never repeat a course or increase dosing without advice. Check interactions before starting any new medicine.", "Overdose can be fatal. Diarrhoea, vomiting and abdominal pain may indicate toxicity. Risk increases with kidney/liver impairment and interacting medicines (including some macrolides and statins); urgent advice is needed if toxicity is suspected.", "colchicine"],
    ["Methotrexate", categories.musculoskeletal, "Disease-modifying antirheumatic medicine (DMARD) that suppresses immune/inflammatory activity.", "Rheumatoid and other inflammatory arthritis, psoriasis and selected specialist-managed conditions.", "Usually taken ONCE WEEKLY on the same day, not daily. Confirm the weekly day and tablet strength; use a single clearly labelled weekly prescription. Attend blood monitoring and take folic acid only as prescribed. Avoid pregnancy as directed by the specialist.", "Can cause bone-marrow suppression, liver/lung toxicity and serious infection. Fever, sore throat, mouth ulcers, unexplained bruising, breathlessness or severe diarrhoea needs urgent clinical advice. Multiple interactions; avoid trimethoprim/co-trimoxazole unless specialist-directed.", "methotrexate"],
    ["Alendronic acid", categories.musculoskeletal, "Bisphosphonate that slows bone resorption.", "Treatment or prevention of osteoporosis and some other bone disorders.", "Take first thing after getting up with plain water, before food or other medicines; remain upright for at least 30 minutes and until after the first food of the day. Do not chew or suck the tablet. Follow exact product instructions.", "Can irritate the oesophagus and cause musculoskeletal pain. Report painful/difficult swallowing, chest pain, jaw problems or persistent thigh/groin pain. Not suitable for some oesophageal disorders, hypocalcaemia or inability to remain upright.", "alendronic-acid"],
    ["Lactulose", categories.liver, "Osmotic laxative that draws water into the bowel; also used to reduce ammonia absorption in hepatic encephalopathy.", "Constipation and prevention/treatment of hepatic encephalopathy under clinical supervision.", "For hepatic encephalopathy, follow the specialist plan and stool-frequency target; do not alter treatment independently. It may be mixed with water or juice. Maintain fluid advice and dental care if taking long term.", "Can cause bloating, wind, cramps and diarrhoea. Excess diarrhoea can cause dehydration and electrolyte imbalance; seek advice if severe or persistent.", "lactulose"],
    ["Rifaximin", categories.liver, "Rifamycin antibiotic that acts mainly within the gut and reduces ammonia-producing intestinal bacteria.", "Reduction of recurrence of overt hepatic encephalopathy in selected adults, usually alongside lactulose and specialist follow-up.", "Take exactly as prescribed and continue lactulose if directed. Do not stop or restart without the liver team. Tell the prescriber about other antibiotics, warfarin and new or worsening diarrhoea.", "May cause nausea, abdominal discomfort or swelling. Seek urgent advice for severe/persistent diarrhoea, allergic reaction or worsening confusion/jaundice; hepatic encephalopathy itself needs clinical assessment.", "rifaximin"],
    ["Spironolactone", categories.liver, "Aldosterone antagonist and potassium-sparing diuretic.", "Ascites/oedema associated with cirrhosis and selected heart-failure or hypertension regimens.", "Take at the prescribed time, usually with food for consistency. Attend blood tests for potassium and kidney function. Avoid potassium supplements/salt substitutes unless prescribed; report breast tenderness or menstrual changes.", "Can cause high potassium, kidney-function changes, dizziness and hormonal effects. Risk increases with ACE inhibitors/ARBs, NSAIDs and potassium products. Severe weakness, palpitations or fainting needs prompt review.", "spironolactone"],
    ["Sevelamer", categories.kidney, "Phosphate-binding polymer that reduces phosphate absorption from food.", "Control of hyperphosphataemia in chronic kidney disease, especially in people receiving dialysis.", "Take with meals and follow the prescribed dose with each meal; tablets must be swallowed whole. Keep to the renal diet and attend phosphate/calcium monitoring. Separate other medicines if advised by the pharmacist.", "Can cause constipation, nausea or abdominal pain; rarely bowel obstruction/perforation. Seek prompt advice for severe abdominal pain, vomiting or inability to pass stool/wind.", "sevelamer"],
    ["Sodium bicarbonate", categories.kidney, "Alkali therapy that neutralises acid and raises serum bicarbonate.", "Selected cases of metabolic acidosis associated with chronic kidney disease, under renal-team monitoring.", "Take only the prescribed formulation and schedule. Do not use household baking soda as a substitute. Follow advice about sodium/fluid intake and attend bicarbonate, blood pressure and electrolyte monitoring.", "Adds sodium and may worsen fluid retention, hypertension or heart failure; can alter potassium/calcium and interact with other medicines by changing stomach/urine pH. Report swelling or worsening breathlessness.", "sodium-bicarbonate"],
    ["Alfacalcidol", categories.kidney, "Active vitamin D analogue that increases calcium absorption and regulates parathyroid activity.", "Selected disorders of calcium/phosphate balance, including renal bone disease, with specialist monitoring.", "Take the prescribed dose consistently and attend calcium, phosphate and kidney blood tests. Do not add calcium or vitamin D supplements unless directed.", "Excess can cause high calcium or phosphate, with nausea, thirst, frequent urination, weakness or confusion. Seek advice if these develop.", "alfacalcidol"],
    ["Epoetin alfa", categories.kidney, "Erythropoiesis-stimulating agent that stimulates red blood cell production.", "Anaemia associated with chronic kidney disease and selected other specialist indications.", "Usually given by injection under a treatment plan. Follow injection/storage instructions for the exact brand, keep monitoring appointments for haemoglobin and iron, and do not adjust or repeat doses independently.", "Can raise blood pressure and increase blood-clot risk; rapid haemoglobin rise may be harmful. Report severe headache, chest pain, sudden breathlessness, one-sided leg swelling or very high blood pressure urgently.", "epoetin-alfa"],
    ["Clobetasol propionate", categories.skin, "Very potent topical corticosteroid that reduces skin inflammation and immune activity.", "Short courses for selected severe inflammatory skin disorders when prescribed and monitored.", "Apply a thin layer only to the affected area for the prescribed short course. Do not use on the face, groin, skin folds or under dressings unless specifically directed. Wash hands after use; avoid eyes and broken skin.", "Prolonged or extensive use can thin skin and cause systemic steroid effects. Seek advice if the condition worsens, infection develops or treatment is needed repeatedly. Keep away from children and do not share.", "clobetasol"],
    ["Tacrolimus (topical)", categories.skin, "Topical calcineurin inhibitor that suppresses local T-cell activation and inflammation.", "Moderate-to-severe atopic eczema when topical corticosteroids are inadequate or unsuitable, under clinician direction.", "Apply a thin layer to affected eczema as prescribed; use only on skin and avoid mucous membranes. Limit sun/UV exposure and follow the product-specific advice about moisturisers and infection.", "Transient burning or warmth is common early on. Do not apply to infected skin unless directed. Seek review for persistent infection, swollen glands or unusual skin lesions; avoid live vaccines and discuss immune suppression with the prescriber.", "tacrolimus"],
    ["Isotretinoin", categories.skin, "Oral retinoid that reduces sebaceous-gland activity, sebum production and acne-related inflammation.", "Severe acne resistant to adequate standard treatment, prescribed and monitored by a specialist.", "Take with food exactly as prescribed. Strict pregnancy-prevention programme applies: must not be used during pregnancy; follow contraception and pregnancy-test requirements. Do not donate blood during treatment and for the product-specified period after stopping.", "Can cause severe birth defects, dry skin/lips/eyes, raised lipids/liver enzymes and mood changes. Attend monitoring. Seek urgent help for pregnancy, severe headache/visual changes, severe abdominal pain or significant mental-health changes.", "isotretinoin"],
    ["Acitretin", categories.skin, "Systemic retinoid that regulates skin-cell growth and keratinisation.", "Severe psoriasis and other serious keratinisation disorders when specialist treatment is required.", "Take with food as prescribed and attend liver/lipid monitoring. Pregnancy prevention is essential during treatment and for 3 years after stopping; do not donate blood during treatment or for the product-specified period after.", "Highly teratogenic; must not be used in pregnancy. Dry lips/skin, raised lipids and liver abnormalities can occur. Avoid alcohol during treatment and for the specified period after because it can promote conversion to long-lived etretinate; confirm current product advice.", "acitretin"],
  ];

  const categoryForExisting = {
    Salbutamol: categories.respiratory,
    Beclometasone: categories.respiratory,
    Amlodipine: categories.cardiovascular,
    Ramipril: categories.cardiovascular,
    Atorvastatin: categories.cardiovascular,
    Metformin: categories.endocrine,
    Omeprazole: categories.gastrointestinal,
    Sertraline: categories.mentalHealth,
  };

  const mechanisms = {
    Bisoprolol: "Selectively blocks cardiac beta-1 adrenergic receptors, reducing heart rate and myocardial workload.",
    Losartan: "Blocks angiotensin-II type-1 receptors, reducing vasoconstriction and aldosterone effects.",
    Candesartan: "Blocks angiotensin-II type-1 receptors, reducing vasoconstriction and aldosterone effects.",
    Furosemide: "Inhibits the sodium-potassium-chloride cotransporter in the thick ascending limb of the loop of Henle, increasing salt and water excretion.",
    Indapamide: "Inhibits sodium reabsorption in the distal convoluted tubule and also has vascular effects, increasing sodium and water excretion and lowering blood pressure.",
    Apixaban: "Directly and selectively inhibits factor Xa, reducing thrombin generation and clot formation.",
    Rivaroxaban: "Directly and selectively inhibits factor Xa, reducing thrombin generation and clot formation.",
    Clopidogrel: "Irreversibly blocks platelet P2Y12 ADP receptors, reducing platelet activation and aggregation.",
    Simvastatin: "Inhibits HMG-CoA reductase, reducing hepatic cholesterol synthesis and increasing LDL clearance.",
    Ezetimibe: "Inhibits intestinal NPC1L1 cholesterol transport, reducing dietary and biliary cholesterol absorption.",
    Gliclazide: "Closes ATP-sensitive potassium channels in pancreatic beta cells, stimulating insulin release.",
    Empagliflozin: "Inhibits renal sodium-glucose cotransporter 2 (SGLT2), increasing urinary glucose and sodium excretion.",
    Dapagliflozin: "Inhibits renal sodium-glucose cotransporter 2 (SGLT2), increasing urinary glucose and sodium excretion.",
    Sitagliptin: "Inhibits DPP-4, prolonging incretin activity and glucose-dependent insulin release while reducing glucagon.",
    Levothyroxine: "Provides synthetic thyroxine (T4), which is converted in tissues to active thyroid hormone T3.",
    Carbimazole: "Is converted to methimazole, which inhibits thyroid peroxidase-mediated iodination and coupling in thyroid hormone synthesis.",
    Fluoxetine: "Selectively inhibits serotonin reuptake (SERT), increasing serotonergic signalling.",
    Citalopram: "Selectively inhibits serotonin reuptake (SERT), increasing serotonergic signalling.",
    Mirtazapine: "Blocks presynaptic alpha-2 adrenergic receptors and selected serotonin receptors, increasing noradrenergic and serotonergic transmission.",
    Amitriptyline: "Inhibits neuronal reuptake of noradrenaline and serotonin; it also blocks several other receptors, contributing to both effects and adverse effects.",
    Pregabalin: "Binds the alpha-2-delta subunit of voltage-gated calcium channels, reducing release of excitatory neurotransmitters.",
    Gabapentin: "Binds the alpha-2-delta subunit of voltage-gated calcium channels, reducing excitatory neurotransmitter release; it does not act directly at GABA receptors.",
    Propranolol: "Non-selectively blocks beta-1 and beta-2 adrenergic receptors, reducing sympathetic effects on the heart and other tissues.",
    Duloxetine: "Inhibits serotonin and noradrenaline reuptake (SNRI), increasing activity in descending pain-modulating and mood pathways.",
    Budesonide: "Activates intracellular glucocorticoid receptors to reduce airway inflammatory gene expression.",
    Tiotropium: "Long-acting competitive antagonist at airway muscarinic receptors, especially M3, reducing cholinergic bronchoconstriction.",
    Montelukast: "Blocks cysteinyl-leukotriene CysLT1 receptors, reducing leukotriene-mediated airway inflammation and bronchoconstriction.",
    Fluticasone: "Activates glucocorticoid receptors to suppress airway or nasal mucosal inflammation, depending on the formulation.",
    Lansoprazole: "Inhibits gastric parietal-cell H+/K+-ATPase (proton pump), reducing acid secretion.",
    Esomeprazole: "Inhibits gastric parietal-cell H+/K+-ATPase (proton pump), reducing acid secretion.",
    Mesalazine: "Acts locally in the intestinal mucosa to reduce inflammatory mediator activity; its precise mechanism is not fully established.",
    Linaclotide: "Activates intestinal guanylate cyclase-C, increasing cyclic GMP, intestinal fluid secretion and transit; it can also reduce visceral pain signalling.",
    Naproxen: "Reversibly inhibits cyclo-oxygenase enzymes (COX-1 and COX-2), reducing prostaglandin synthesis.",
    Celecoxib: "Preferentially inhibits cyclo-oxygenase-2 (COX-2), reducing prostaglandin synthesis and inflammation.",
    Allopurinol: "Inhibits xanthine oxidase, reducing uric-acid production.",
    Colchicine: "Binds tubulin and disrupts microtubule function, reducing neutrophil migration and inflammatory activity.",
    Methotrexate: "At low weekly doses, increases extracellular adenosine and suppresses inflammatory immune activity; at higher doses it inhibits dihydrofolate reductase.",
    "Alendronic acid": "Binds bone mineral and inhibits osteoclast-mediated bone resorption.",
    Lactulose: "Is fermented by colonic bacteria into organic acids, increasing osmotic water retention; in hepatic encephalopathy it also promotes trapping/excretion of ammonia as ammonium.",
    Rifaximin: "Binds bacterial DNA-dependent RNA polymerase, inhibiting bacterial RNA and protein synthesis; minimal systemic absorption allows gut-local activity.",
    Spironolactone: "Antagonises mineralocorticoid (aldosterone) receptors in the distal nephron, increasing sodium excretion while conserving potassium.",
    Sevelamer: "Binds dietary phosphate in the gut, preventing its absorption.",
    "Sodium bicarbonate": "Provides bicarbonate that buffers excess hydrogen ions and raises systemic bicarbonate.",
    Alfacalcidol: "Is converted in the liver to active vitamin D (calcitriol), increasing calcium/phosphate absorption and regulating parathyroid hormone.",
    "Epoetin alfa": "Activates erythropoietin receptors on erythroid progenitor cells, stimulating red blood cell production.",
    "Clobetasol propionate": "Activates cutaneous glucocorticoid receptors, suppressing inflammatory and immune responses in the skin.",
    "Tacrolimus (topical)": "Binds FKBP-12 and inhibits calcineurin, reducing T-cell activation and inflammatory cytokine production.",
    Isotretinoin: "Reduces sebaceous-gland activity and sebum production and normalises follicular keratinisation; it also reduces acne-associated inflammation.",
    Acitretin: "Activates retinoic-acid receptors, regulating epidermal cell growth and keratinisation.",
  };

  const drugClasses = {
    Bisoprolol: "Cardioselective beta-1 adrenergic receptor blocker (beta-blocker).",
    Losartan: "Angiotensin-II type-1 receptor blocker (ARB).",
    Candesartan: "Angiotensin-II type-1 receptor blocker (ARB).",
    Furosemide: "Loop diuretic.",
    Indapamide: "Thiazide-like diuretic and antihypertensive.",
    Apixaban: "Direct oral anticoagulant (DOAC); factor Xa inhibitor.",
    Rivaroxaban: "Direct oral anticoagulant (DOAC); factor Xa inhibitor.",
    Clopidogrel: "Antiplatelet medicine; P2Y12 ADP-receptor inhibitor.",
    Simvastatin: "HMG-CoA reductase inhibitor (statin).",
    Ezetimibe: "Cholesterol-absorption inhibitor.",
    Gliclazide: "Sulfonylurea antidiabetic medicine.",
    Empagliflozin: "Sodium-glucose cotransporter 2 (SGLT2) inhibitor.",
    Dapagliflozin: "Sodium-glucose cotransporter 2 (SGLT2) inhibitor.",
    Sitagliptin: "Dipeptidyl peptidase-4 (DPP-4) inhibitor.",
    Levothyroxine: "Thyroid hormone replacement (synthetic thyroxine, T4).",
    Carbimazole: "Thionamide antithyroid medicine.",
    Fluoxetine: "Selective serotonin reuptake inhibitor (SSRI).",
    Citalopram: "Selective serotonin reuptake inhibitor (SSRI).",
    Mirtazapine: "Noradrenergic and specific serotonergic antidepressant (NaSSA).",
    Amitriptyline: "Tricyclic antidepressant (TCA).",
    Pregabalin: "Gabapentinoid; alpha-2-delta calcium-channel ligand.",
    Gabapentin: "Gabapentinoid; alpha-2-delta calcium-channel ligand.",
    Propranolol: "Non-selective beta-adrenergic receptor blocker (beta-blocker).",
    Duloxetine: "Serotonin-noradrenaline reuptake inhibitor (SNRI).",
    Budesonide: "Inhaled corticosteroid (ICS).",
    Tiotropium: "Long-acting muscarinic antagonist (LAMA) bronchodilator.",
    Montelukast: "Leukotriene receptor antagonist (LTRA).",
    Fluticasone: "Corticosteroid; inhaled and intranasal formulations are available.",
    Lansoprazole: "Proton pump inhibitor (PPI).",
    Esomeprazole: "Proton pump inhibitor (PPI).",
    Mesalazine: "5-aminosalicylate (5-ASA) intestinal anti-inflammatory.",
    Linaclotide: "Guanylate cyclase-C (GC-C) agonist.",
    Naproxen: "Non-selective non-steroidal anti-inflammatory drug (NSAID).",
    Celecoxib: "Selective cyclo-oxygenase-2 (COX-2) NSAID.",
    Allopurinol: "Xanthine oxidase inhibitor; urate-lowering therapy.",
    Colchicine: "Antigout anti-inflammatory medicine; microtubule inhibitor.",
    Methotrexate: "Conventional synthetic disease-modifying antirheumatic drug (csDMARD); antimetabolite.",
    "Alendronic acid": "Bisphosphonate.",
    Lactulose: "Osmotic laxative; non-absorbable disaccharide.",
    Rifaximin: "Rifamycin-class intestinal antibiotic.",
    Spironolactone: "Mineralocorticoid receptor antagonist; potassium-sparing diuretic.",
    Sevelamer: "Non-calcium phosphate binder.",
    "Sodium bicarbonate": "Systemic alkalinising agent (bicarbonate supplement).",
    Alfacalcidol: "Vitamin D analogue (active vitamin D precursor).",
    "Epoetin alfa": "Erythropoiesis-stimulating agent (ESA).",
    "Clobetasol propionate": "Very potent topical corticosteroid.",
    "Tacrolimus (topical)": "Topical calcineurin inhibitor.",
    Isotretinoin: "Systemic retinoid.",
    Acitretin: "Systemic retinoid.",
    Salbutamol: "Short-acting beta-2 agonist (SABA) bronchodilator.",
    Beclometasone: "Inhaled corticosteroid (ICS).",
    Amlodipine: "Dihydropyridine calcium-channel blocker (CCB).",
    Ramipril: "Angiotensin-converting enzyme (ACE) inhibitor.",
    Atorvastatin: "HMG-CoA reductase inhibitor (statin).",
    Metformin: "Biguanide antidiabetic medicine.",
    Omeprazole: "Proton pump inhibitor (PPI).",
    Sertraline: "Selective serotonin reuptake inhibitor (SSRI).",
  };

  const audienceDoseGuidance = {
    Bisoprolol: {
      adults: ["Hypertension or angina: initially 5 mg once daily, usual maintenance 10 mg once daily; increase if needed to 20 mg once daily. Heart failure uses a different, gradual titration; follow the current BNF regimen."],
      children: ["No routine paediatric regimen is provided in this guide. Check the current BNFC entry and specialist plan; do not extrapolate an adult dose."],
    },
    Losartan: {
      adults: ["Dose depends on indication and response; follow the current BNF regimen and titration for hypertension, diabetic kidney disease or heart failure."],
      children: ["For paediatric hypertension, BNFC gives an initial 700 micrograms/kg once daily (maximum initial dose 25 mg), adjusted to response; use the BNFC age/weight and indication-specific guidance."],
    },
    Candesartan: {
      adults: ["Hypertension and heart failure have different starting and target regimens. Use the current BNF indication-specific schedule and titration."],
      children: ["No routine paediatric regimen is provided in this guide. Check the current BNFC entry and specialist plan; do not extrapolate an adult dose."],
    },
    Furosemide: {
      adults: ["Oedema: an example initial oral dose is 40 mg in the morning, then adjust to response. Regimens vary by cause and severity; follow BNF and the prescription."],
      children: ["BNFC oral dosing includes 0.5–2 mg/kg every 12–24 hours for specified indications. Confirm indication, age, weight, route and maximum dose in the current BNFC."],
    },
    Indapamide: {
      adults: ["Hypertension: modified-release 1.5 mg once daily or immediate-release 2.5 mg once daily; formulations are not interchangeable. Confirm the prescribed product and current BNF."],
      children: ["No routine paediatric regimen is provided in this guide. Check the current BNFC entry and specialist plan; do not extrapolate an adult dose."],
    },
    Apixaban: {
      adults: ["Regimens differ for atrial fibrillation, acute DVT/PE treatment, recurrence prevention and post-operative prophylaxis. Follow the current BNF indication-specific dose and reduction criteria."],
      children: ["Paediatric anticoagulation requires indication-, age- and weight-specific prescribing. Use the current BNFC entry and specialist plan; do not use adult dosing."],
    },
    Rivaroxaban: {
      adults: ["Regimens differ for atrial fibrillation, DVT/PE treatment and prophylaxis, and depend on renal function. Follow the current BNF indication-specific dose."],
      children: ["BNFC includes paediatric regimens for selected indications, based on age and body weight. Check the current BNFC table and exact product; do not calculate from adult doses."],
    },
    Clopidogrel: {
      adults: ["A common maintenance regimen is 75 mg once daily; acute coronary syndromes may require a loading dose and combination treatment. Follow the current BNF indication and specialist plan."],
      children: ["Paediatric antiplatelet use is specialist-led and indication-specific. Check BNFC and the specialist prescription; no adult dose should be extrapolated."],
    },
    Simvastatin: {
      adults: ["Dose is individualised for lipid indication and response; follow BNF. Product interactions impose dose limits, including with amlodipine or amiodarone."],
      children: ["For selected children with familial hypercholesterolaemia, BNFC provides age-specific use. Check current BNFC eligibility, starting dose and maximum; specialist monitoring is required."],
    },
    Ezetimibe: {
      adults: ["A common adult regimen is 10 mg once daily; indication and combination therapy affect use. Confirm the current BNF entry."],
      children: ["Paediatric use is limited to selected lipid disorders and is specialist-led. Check BNFC age limits and regimen; do not extrapolate adult dosing."],
    },
    Gliclazide: {
      adults: ["Modified-release: initially 30 mg once daily with breakfast, adjusted according to glucose response up to 120 mg once daily. Immediate-release dosing differs; check the current BNF and exact formulation."],
      children: ["Not routinely used for paediatric type 2 diabetes in this guide. Use the current BNFC/specialist diabetes plan; do not extrapolate adult dosing."],
    },
    Empagliflozin: {
      adults: ["A common adult dose is 10 mg once daily; dose and eligibility depend on indication, kidney function and current guidance. Check BNF and product information."],
      children: ["Paediatric type 2 diabetes use is limited to eligible young people and product-specific criteria. Check current BNFC and the specialist plan for age, indication and dose."],
    },
    Dapagliflozin: {
      adults: ["A common adult dose is 10 mg once daily for eligible indications; kidney function and indication affect use. Check current BNF and product information."],
      children: ["Paediatric use is indication- and product-specific. Check current BNFC and specialist advice; do not extrapolate adult dosing."],
    },
    Sitagliptin: {
      adults: ["A common adult dose is 100 mg once daily; reduce for renal impairment as set out in BNF and product information."],
      children: ["Not routinely recommended for children in this guide. Check BNFC and specialist advice; do not extrapolate adult dosing."],
    },
    Levothyroxine: {
      adults: ["Dose is titrated to thyroid function and clinical response; starting dose depends on age, cardiac status and indication. Follow current BNF and monitoring results."],
      children: ["Treatment is age- and weight-dependent and requires thyroid-function monitoring. Use the current BNFC age-specific starting and maintenance regimen."],
    },
    Carbimazole: {
      adults: ["Initial dose for thyrotoxicosis is commonly 40–60 mg daily, followed by dose reduction/titration as thyroid function improves. Follow BNF and specialist monitoring."],
      children: ["Paediatric dosing is age-/weight- and response-dependent. Use the current BNFC regimen and specialist monitoring; do not extrapolate adult dosing."],
    },
    Fluoxetine: {
      adults: ["Adult dose depends on indication; depression commonly starts at 20 mg once daily, with any increase guided by response and the BNF maximum for that indication."],
      children: ["BNFC includes selected use for depression from age 5 years and older; dose is age- and response-dependent. Check the current BNFC regimen and specialist oversight."],
    },
    Citalopram: {
      adults: ["Dose depends on indication and patient factors; the adult maximum is restricted because of QT-prolongation risk. Follow current BNF limits and titration."],
      children: ["Not routinely recommended for children in this guide. Check BNFC and specialist advice; do not extrapolate adult dosing."],
    },
    Mirtazapine: {
      adults: ["Major depression: commonly 15–45 mg once daily, usually in the evening. Follow the current BNF and patient-specific titration."],
      children: ["Not routinely recommended for children in this guide. Check BNFC and specialist advice; do not extrapolate adult dosing."],
    },
    Amitriptyline: {
      adults: ["Dose varies substantially by indication: low-dose regimens are used for neuropathic pain, while depression requires a different regimen. Follow the current BNF indication-specific dose."],
      children: ["BNFC includes limited indication-specific paediatric use. Check the current entry for the child's indication, age and weight; specialist prescribing is required."],
    },
    Pregabalin: {
      adults: ["For neuropathic pain, a common initial total dose is 150 mg daily in 2–3 divided doses; titrate at intervals of at least 7 days if needed, up to 600 mg daily. Renal adjustment is required."],
      children: ["No routine paediatric regimen is provided in this guide. Check the current BNFC entry and specialist plan; do not extrapolate an adult dose."],
    },
    Gabapentin: {
      adults: ["For neuropathic pain, an example titration starts at 300 mg once daily, then increases gradually; dose is adjusted to response and renal function. Follow the current BNF indication-specific schedule."],
      children: ["BNFC includes adjunctive treatment of selected seizures from age 6 years; dose is weight-based and titrated. Check the current BNFC regimen and maximum dose."],
    },
    Propranolol: {
      adults: ["Dose varies widely between migraine prevention, tremor, anxiety and cardiovascular indications; immediate- and modified-release products differ. Follow the current BNF indication-specific regimen."],
      children: ["Paediatric doses are indication-specific and often weight-based. Check the current BNFC entry and specialist plan; do not extrapolate an adult dose."],
    },
    Duloxetine: {
      adults: ["Dose depends on indication; common adult regimens are 60 mg once daily for depression, anxiety or diabetic neuropathic pain, with titration according to response and tolerability. Confirm BNF."],
      children: ["Not routinely recommended for children in this guide. Check BNFC and specialist advice; do not extrapolate adult dosing."],
    },
    Budesonide: {
      adults: ["Inhaled dose depends on device, formulation and asthma/COPD regimen. Use the current BNF and product-specific dose; different inhalers are not interchangeable."],
      children: ["Inhaled corticosteroid dose depends on age, device and asthma control. Use current BNFC/asthma guidance and the exact product; do not convert between devices without clinical advice."],
    },
    Tiotropium: {
      adults: ["Maintenance dose is device- and indication-specific (COPD or selected asthma products). Follow BNF and the exact inhaler instructions."],
      children: ["Use only where the exact product and age are included in current BNFC guidance. Confirm the device-specific regimen with the specialist; do not adapt adult instructions."],
    },
    Montelukast: {
      adults: ["A common adult asthma dose is 10 mg once daily; indication and formulation determine use. Check current BNF and product information."],
      children: ["BNFC doses depend on age and formulation (including granules, chewable tablets and tablets). Confirm the child's age-specific dose in BNFC."],
    },
    Fluticasone: {
      adults: ["Dose depends on whether the product is inhaled or intranasal, and on the specific device and indication. Use the exact BNF/product regimen; formulations are not interchangeable."],
      children: ["Dose and age limits depend on route, product and device. Check current BNFC for the exact formulation; do not convert between inhalers or use adult nasal doses."],
    },
    Lansoprazole: {
      adults: ["A common adult reflux/ulcer regimen is 15–30 mg once daily; indication, duration and eradication regimens differ. Follow current BNF and product information."],
      children: ["BNFC includes 0.5–1 mg/kg once daily for specified indications (maximum 15 mg per dose in the cited regimen). Confirm age, indication and duration in current BNFC."],
    },
    Esomeprazole: {
      adults: ["Dose and duration vary by reflux, ulcer and H. pylori regimen. Follow the current BNF indication-specific schedule and combination treatment."],
      children: ["Use is indication-, age- and weight-specific. Check the current BNFC entry and exact product; do not extrapolate adult dosing."],
    },
    Mesalazine: {
      adults: ["Dose varies substantially by brand, formulation, disease site and induction/maintenance phase. Follow the current BNF regimen for the exact product."],
      children: ["BNFC provides age-, weight-, brand- and formulation-specific regimens for selected inflammatory bowel disease indications. Confirm the exact product and regimen in BNFC."],
    },
    Linaclotide: {
      adults: ["IBS with constipation: a common adult dose is 290 micrograms once daily. Check the current BNF and product information for indication and administration."],
      children: ["Not routinely recommended for children in this guide. Check current BNFC and specialist advice; do not extrapolate adult dosing."],
    },
    Naproxen: {
      adults: ["Dose and duration vary by indication; use the lowest effective dose for the shortest appropriate period. Follow current BNF and the specific prescription."],
      children: ["BNFC doses are indication- and weight-specific. Check current BNFC and the exact formulation; do not extrapolate an adult dose."],
    },
    Celecoxib: {
      adults: ["Osteoarthritis: initially 200 mg daily in 1–2 divided doses; increase only if needed and appropriate. Other indications have different regimens; follow BNF."],
      children: ["Paediatric use is limited and specialist-led for selected indications. Check BNFC age/weight and maximum dose; do not extrapolate adult dosing."],
    },
    Allopurinol: {
      adults: ["Gout prevention is started at a low dose and titrated to urate response; dose depends on renal function and indication. Follow current BNF."],
      children: ["Paediatric use is for selected specialist indications and is weight-/response-based. Check current BNFC and specialist plan; not for routine extrapolation from adult gout dosing."],
    },
    Colchicine: {
      adults: ["Acute gout regimens are short-course and product/guideline-specific; toxicity risk is serious. Check current BNF before use and never repeat a course early."],
      children: ["Paediatric use is limited to selected specialist indications, with indication-specific dosing. Check current BNFC; do not use adult acute-gout dosing."],
    },
    Methotrexate: {
      adults: ["For inflammatory disease, a common starting regimen is 7.5–15 mg once weekly, titrated by the specialist; indication and route alter the regimen. Never take it daily."],
      children: ["Paediatric doses are indication- and body-surface-area/weight-specific and specialist-led. Check BNFC and confirm the once-weekly schedule; never infer from adult dosing."],
    },
    "Alendronic acid": {
      adults: ["Osteoporosis treatment commonly uses 70 mg once weekly or 10 mg once daily, depending on product. Other indications differ; follow BNF/product directions."],
      children: ["Not routine paediatric osteoporosis treatment in this guide. Use BNFC and specialist advice for any paediatric indication; do not extrapolate."],
    },
    Lactulose: {
      adults: ["Constipation and hepatic encephalopathy use different regimens; for encephalopathy, dosing is adjusted to the specialist's stool-frequency target. Follow current BNF."],
      children: ["Dose depends on age and indication. Check current BNFC and the prescribed plan; do not use an adult regimen."],
    },
    Rifaximin: {
      adults: ["Hepatic encephalopathy recurrence prevention: follow the current BNF/product regimen and liver-team plan; other indications and formulations differ."],
      children: ["No routine paediatric regimen is provided in this guide. Check BNFC and specialist advice; do not extrapolate adult dosing."],
    },
    Spironolactone: {
      adults: ["Dose depends on heart failure, oedema/ascites or hypertension and requires potassium/renal monitoring. Follow current BNF indication-specific titration."],
      children: ["BNFC includes indication-specific paediatric regimens, commonly weight-based. Confirm indication, age, weight, maximum dose and monitoring in current BNFC."],
    },
    Sevelamer: {
      adults: ["Dose is individualised to serum phosphate and taken with meals. Follow current BNF/product information and renal-team titration."],
      children: ["BNFC includes body-surface-area-based starting regimens for selected children, with adjustment to serum phosphate. Confirm current BNFC and product guidance."],
    },
    "Sodium bicarbonate": {
      adults: ["Dose is titrated to the biochemical indication and monitoring results. Follow the current BNF and renal-team prescription."],
      children: ["Dosing is indication- and weight/laboratory-dependent. Check BNFC and specialist advice; do not extrapolate an adult dose."],
    },
    Alfacalcidol: {
      adults: ["Dose is individualised to indication and adjusted using calcium/phosphate results. Follow current BNF and specialist monitoring."],
      children: ["Paediatric dose is indication-, age- and laboratory-dependent. Use the current BNFC regimen and specialist monitoring."],
    },
    "Epoetin alfa": {
      adults: ["Dose and interval depend on indication, route, haemoglobin response and product. Follow current BNF/product information and specialist monitoring."],
      children: ["Paediatric dosing is weight-based and indication-specific. Check the current BNFC entry and specialist plan; do not use an adult regimen."],
    },
    "Clobetasol propionate": {
      adults: ["Apply a thin layer for the shortest prescribed course; quantity, site and duration are condition-specific. Follow BNF and product information."],
      children: ["Use in children is restricted by age, site, potency and duration. Check current BNFC and the exact product; prescriber supervision is required."],
    },
    "Tacrolimus (topical)": {
      adults: ["Apply the prescribed strength and schedule for the affected area; induction and maintenance regimens differ. Follow BNF/product information."],
      children: ["BNFC use depends on age, strength and treatment phase. Check the current entry and product information; do not apply adult strength/schedule by default."],
    },
    Isotretinoin: {
      adults: ["Specialist-prescribed oral dose is individualised to body weight, response and tolerability; follow the current BNF and pregnancy-prevention requirements."],
      children: ["Not for routine use in children in this guide. Any adolescent use is specialist-led; confirm current BNFC and product-specific criteria."],
    },
    Acitretin: {
      adults: ["Dose is individualised to indication, response and tolerability under specialist supervision. Follow current BNF and strict pregnancy-prevention advice."],
      children: ["Paediatric use is exceptional and specialist-led. Check current BNFC/product information; do not extrapolate an adult regimen."],
    },
  };

  const childContraindications = {
    Citalopram: "Not recommended for routine use in children under 18 years; any use requires specialist assessment and confirmation of the current BNFC/eMC product information.",
    Mirtazapine: "Not recommended for routine use in children under 18 years; any use requires specialist assessment and confirmation of the current BNFC/eMC product information.",
    Duloxetine: "Routine paediatric use is not established for the indications in this guide; confirm age restrictions and any specialist indication in the current BNFC/eMC product information.",
    Linaclotide: "Not for use in children under 18 years for IBS-C; check the current eMC product information for the formal age restriction.",
    Rifaximin: "Routine paediatric use for hepatic encephalopathy is not established in this guide; use only if a specialist confirms the indication and current BNFC/eMC product information.",
    "Alendronic acid": "Not for routine use in children; confirm any specialist indication and age restriction in the current BNFC/eMC product information.",
    Gliclazide: "Not for routine paediatric diabetes treatment; confirm the current BNFC/eMC product information and specialist plan before any use.",
  };

  function contraindicationsFor(title, childDose) {
    const childRestriction = childContraindications[title];
    if (childRestriction) return `${childRestriction} Never use an adult dose for a child.`;
    if (childDose.some((dose) => dose.startsWith("No routine") || dose.startsWith("Not routinely"))) {
      return "No routine paediatric regimen is provided in this guide. That does not by itself establish a formal contraindication; check the current BNFC and exact eMC product information for age-specific restrictions before use. Never use an adult dose for a child.";
    }
    return "Paediatric suitability depends on the exact indication, age, weight and product. Check the current BNFC and eMC product information for age-specific contraindications before use; never use an adult dose for a child.";
  }

  const entries = medicines.map(([title, category, summary, indication, counselling, cautions, bnfSlug], index) => {
    const bnfUrl = `https://bnf.nice.org.uk/drugs/${bnfSlug}/`;
    const bnfcUrl = `https://bnfc.nice.org.uk/drugs/${bnfSlug}/`;
    const emcUrl = `https://www.medicines.org.uk/emc/search?q=${encodeURIComponent(title)}`;
    const doseGuidance = audienceDoseGuidance[title];
    const adultDoseSummary = doseGuidance.adults.join(" ");
    return {
      type: "medicine",
      title,
      category,
      categoryOrder: index + 1,
      summary,
      keywords: `${title.toLocaleLowerCase()} prescription only medicine POM ${category} ${indication} ${counselling}`,
      audienceDoses: {
        adults: doseGuidance.adults,
        children: doseGuidance.children.map((dose) => `${dose} BNFC: ${bnfcUrl}`),
      },
      sections: [
        ["BNF", `BNF: ${title}`, bnfUrl],
        ["Common side effects", "Common side effects depend on the medicine, dose and formulation. See the linked eMC patient leaflet for medicine-specific information."],
        ["Contraindications", contraindicationsFor(title, doseGuidance.children), emcUrl],
        ["Counselling points", counselling],
        ["Drug class", drugClasses[title]],
        ["eMC", `Search eMC for ${title} SmPCs and patient leaflets.`, emcUrl],
        ["Further resources", "NHS Medicines A to Z.", "https://www.nhs.uk/medicines/"],
        ["How and when to take it", "Follow the prescribed schedule for the specific indication and formulation. Check the linked BNF entry and product leaflet for current administration directions; do not change the dose yourself."],
        ["Important adverse effects", cautions],
        ["Indications and usual adult doses", `${indication} ${adultDoseSummary} BNF: ${bnfUrl} Check the current eMC SmPC for the exact product and formulation.`],
        ["Mechanism of action", mechanisms[title]],
        ["Monitoring", "Follow the monitoring plan set by the prescriber. Required tests and follow-up depend on the medicine and the person's circumstances; check the linked BNF and product information."],
        ["Pregnancy and breastfeeding", "Suitability and advice can differ in pregnancy and breastfeeding. Check the current BNF and product information and discuss use with the prescriber; do not start or stop treatment without advice."],
        ["Use in kidney or liver impairment", "Suitability or dose may need adjustment in kidney or liver impairment. Check current BNF and product information and ask the prescriber; do not adjust the dose yourself."],
        ["What is it for?", summary],
      ],
    };
  });

  const previousMedicines = (window.healthEntries || [])
    .filter((entry) => entry.type === "medicine")
    .map((entry) => {
      const adultDoseSection = entry.sections.find(([heading]) => heading === "Indications and usual adult doses" || heading === "Indications");
      const bnfUrl = entry.sections.find(([heading]) => heading === "BNF")?.[2] || `https://bnf.nice.org.uk/drugs/${entry.title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-")}/`;
      const bnfcUrl = `https://bnfc.nice.org.uk/drugs/${entry.title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-")}/`;
      const adultDose = adultDoseSection?.[1] || "Follow the current BNF indication-specific regimen and exact product information.";
      const childDose = [`No child dose is provided in this guide. Check the current BNFC entry for the child's exact indication, age, weight and product; do not extrapolate an adult dose. BNFC: ${bnfcUrl}`];
      return {
        ...entry,
        category: entry.category || categoryForExisting[entry.title] || "Other POM medicine guides",
        categoryOrder: entry.categoryOrder ?? Number.MAX_SAFE_INTEGER,
        audienceDoses: {
          adults: [adultDose],
          children: childDose,
        },
        sections: [
          ["Drug class", drugClasses[entry.title] || "Prescription medicine; check the current BNF/BNFC for its pharmacological class."],
          ...entry.sections
            .filter(([heading]) => heading !== "Dose scope")
            .map(([heading, description, url]) => {
              if (heading === "How does it work?") return ["Mechanism of action", description, url];
              if (heading === "How to take it") return ["How and when to take it", description, url];
              if (heading === "eMC product information") return ["eMC", description, url];
              if (heading === "Indications") return ["Indications and usual adult doses", description, url];
              return [heading, description, url];
            }),
          ["Contraindications", contraindicationsFor(entry.title, childDose), `https://www.medicines.org.uk/emc/search?q=${encodeURIComponent(entry.title)}`],
        ],
      };
    });

  window.healthEntries = [
    ...(window.healthEntries || []).filter((entry) => entry.type !== "medicine"),
    ...previousMedicines,
    ...entries,
  ];
})();
