(() => {
  const interactionsByMedicine = {
    "Salbutamol": [
      ["Non-selective beta-blockers (for example propranolol) — high", "Can oppose bronchodilation and trigger bronchospasm. Avoid non-selective beta-blockers where possible; prescriber should choose an alternative and never stop a beta-blocker abruptly without advice."],
      ["Potassium-lowering diuretics or theophylline — moderate", "May increase hypokalaemia or rhythm disturbance, especially with high-dose nebulised salbutamol. Monitor potassium/clinical status in high-risk patients; clinician adjusts treatment."],
    ],
    "Beclometasone": [
      ["Ritonavir, cobicistat or strong azole antifungals — high for inhaled beclometasone", "Can increase systemic corticosteroid exposure and adrenal effects. Prescriber should review combination and consider an alternative/monitoring; do not stop preventer treatment abruptly."],
    ],
    "Amlodipine": [
      ["Clarithromycin, erythromycin, azole antifungals or grapefruit — moderate", "May increase amlodipine exposure, causing low blood pressure or ankle swelling. Check with a pharmacist/prescriber; monitor blood pressure and adverse effects."],
      ["Simvastatin — moderate", "Amlodipine increases simvastatin exposure; simvastatin is usually limited to 20 mg daily with amlodipine. Prescriber should check the dose or choose another statin."],
    ],
    "Ramipril": [
      ["Potassium supplements/salt substitutes, spironolactone or trimethoprim — high", "Can cause dangerous hyperkalaemia. Avoid unsupervised potassium products; prescriber should monitor potassium/renal function and adjust treatment if needed."],
      ["NSAIDs (for example ibuprofen or naproxen), especially with a diuretic — high", "May precipitate acute kidney injury and reduce blood-pressure control. Avoid OTC NSAIDs where possible; monitor renal function and blood pressure if a clinician approves use."],
      ["Lithium — high", "May raise lithium levels and toxicity risk. Avoid if possible or arrange close lithium-level monitoring and prescriber-led dose adjustment."],
    ],
    "Atorvastatin": [
      ["Clarithromycin, erythromycin, azole antifungals or ciclosporin — high", "May raise atorvastatin exposure and cause myopathy/rhabdomyolysis. Prescriber should choose an alternative or adjust/temporarily withhold atorvastatin according to product guidance; seek urgent advice for muscle pain/weakness or dark urine."],
      ["Fibrates or colchicine — moderate to high", "May increase muscle toxicity. Prescriber should review necessity and monitor for muscle symptoms; dose changes are clinician-led."],
    ],
    "Metformin": [
      ["Iodinated contrast media — high in renal impairment/acute illness", "Can increase lactic acidosis risk if kidney function worsens. The radiology/prescriber team may temporarily withhold metformin around the scan and restart after renal function review; follow their instructions."],
      ["Alcohol — moderate to high with excessive use or acute illness", "Can increase lactic acidosis risk and affect glucose control. Avoid excessive alcohol and seek advice during dehydration, severe infection or poor intake."],
      ["Insulin or sulfonylureas (for example gliclazide) — moderate", "Combination treatment can cause hypoglycaemia, mainly from the other glucose-lowering medicine. Monitor glucose and adjust only with the diabetes team."],
    ],
    "Omeprazole": [
      ["Clopidogrel — high", "Can reduce clopidogrel activation and antiplatelet effect. Avoid this combination; prescriber/pharmacist should choose a suitable acid-reducing alternative. Do not stop clopidogrel."],
      ["Warfarin — moderate", "INR may change when omeprazole is started or stopped. Arrange INR monitoring and adjust warfarin only through the anticoagulation team."],
      ["High-dose methotrexate — high", "May delay methotrexate elimination. Specialist may temporarily withhold the PPI or increase toxicity monitoring; do not alter either medicine without the treating team."],
    ],
    "Sertraline": [
      ["MAO inhibitors, linezolid or methylene blue — contraindicated/high", "Can cause serotonin syndrome. Do not combine; switching requires prescriber-planned washout periods."],
      ["Tramadol, triptans, lithium or St John's wort — high", "May cause serotonin toxicity. Avoid or use only with prescriber oversight; seek urgent help for agitation, fever, sweating, tremor or muscle jerks."],
      ["NSAIDs, aspirin or anticoagulants — moderate to high", "Increases bleeding risk. Prescriber should review alternatives/monitoring; do not stop prescribed antithrombotic treatment without advice."],
    ],
    "Paracetamol": [
      ["Warfarin — moderate", "Regular use over several days may raise INR and bleeding risk. Check INR more closely; adjust warfarin only after INR review by the anticoagulation team."],
      ["Flucloxacillin — rare but serious", "Concurrent regular paracetamol can rarely cause high anion-gap metabolic acidosis, especially with renal impairment, sepsis, malnutrition or high doses. A clinician should review prolonged/high-dose use and investigate unexplained rapid breathing, confusion or severe weakness."],
    ],
    "Ibuprofen": [
      ["Warfarin, apixaban, rivaroxaban or clopidogrel — high", "Raises gastrointestinal and other bleeding risk. Prefer an alternative analgesic where suitable; do not stop anticoagulant/antiplatelet treatment yourself. A prescriber should decide whether gastroprotection or monitoring is needed."],
      ["ACE inhibitors/ARBs plus diuretics — high", "NSAID use can reduce blood-pressure control and precipitate kidney injury, especially with dehydration or older age. Avoid non-prescribed ibuprofen where possible; if a clinician considers it essential, use the lowest dose briefly and monitor kidney function and blood pressure."],
      ["Lithium or methotrexate — high", "Ibuprofen may increase drug exposure/toxicity. Avoid unless the prescriber specifically approves and arranges appropriate level, blood-count or renal monitoring."],
    ],
    "Cetirizine": [
      ["Alcohol, opioids, benzodiazepines or sedating antihistamines — moderate", "May add to sleepiness and impaired coordination. Avoid alcohol and check with a pharmacist before combining; do not drive if drowsy. Dose adjustment is not usually the first response."],
    ],
    "Loratadine": [
      ["Strong CYP3A4 inhibitors (for example ketoconazole, erythromycin or clarithromycin) — moderate", "May increase loratadine exposure and adverse effects. Ask a pharmacist/prescriber to review the combination, especially with heart-rhythm risk; do not increase loratadine dose."],
    ],
    "Loperamide": [
      ["Quinidine, ritonavir, itraconazole or other strong P-glycoprotein/CYP3A4 inhibitors — moderate", "May increase loperamide exposure. Do not exceed the labelled dose; pharmacist/prescriber should review if regular or high-dose use is planned."],
      ["QT-prolonging medicines (for example amiodarone, sotalol or some antipsychotics) — high at excessive loperamide doses", "Very high loperamide doses can cause dangerous arrhythmias. Never exceed the OTC maximum; avoid self-treatment and obtain urgent advice for palpitations, fainting or overdose."],
    ],
    "Omeprazole (OTC)": [
      ["Clopidogrel — high", "Omeprazole can reduce activation and antiplatelet effect of clopidogrel. Avoid this combination; a prescriber/pharmacist should choose a suitable acid-reducing alternative. Do not stop clopidogrel."],
      ["Warfarin — moderate", "INR may change when omeprazole is started or stopped. Arrange INR monitoring and adjust warfarin only under anticoagulation-team direction."],
      ["High-dose methotrexate — high", "Omeprazole may delay methotrexate elimination. Specialist may temporarily withhold the PPI or increase toxicity monitoring; do not alter either medicine without the oncology/rheumatology team."],
    ],
    "Hydrocortisone 1% skin cream": [
      ["Ritonavir or cobicistat — low with small-area short-term use", "Systemic steroid exposure is unlikely with correct limited topical use but may rise with large areas, broken skin, occlusion or prolonged use. Avoid prolonged/widespread use and ask a prescriber if long-term treatment is necessary."],
    ],
    "Aciclovir 5% cold sore cream": [
      ["No clinically important systemic interactions expected — low", "With use on a small area of skin as directed, clinically important interactions are not expected and dose adjustment is not usually required. Check with a pharmacist if using other medicines on the same area."],
    ],
    "Chloramphenicol eye drops": [
      ["Other medicines that suppress bone marrow (for example methotrexate, azathioprine or chemotherapy) — moderate, theoretical for short eye-drop courses", "Systemic exposure from eye drops is low, but prolonged or repeated use warrants pharmacist/prescriber review. Do not stop essential treatment without advice."],
    ],
    "Hyoscine hydrobromide": [
      ["Other anticholinergic medicines (for example amitriptyline, oxybutynin, chlorphenamine or clozapine) — moderate", "Dry mouth, blurred vision, constipation, urinary retention and confusion may increase. Avoid duplicate anticholinergic OTC products; clinician should review and may reduce/stop one if adverse effects occur."],
      ["Alcohol, opioids or sedatives — moderate", "May increase drowsiness and impaired coordination. Avoid alcohol and do not drive if affected; ask a pharmacist before combining."],
    ],
    "Macrogol sachets": [
      ["Medicines with a narrow therapeutic index (for example antiepileptics, digoxin or immunosuppressants) — moderate", "Diarrhoea or faster gut transit can reduce absorption and affect control. Ask a pharmacist/prescriber about dose separation and monitoring; stop macrogol and seek advice if severe diarrhoea develops."],
    ],
    "Clotrimazole 1% skin cream (Canesten and generics)": [
      ["Warfarin — low with topical skin use", "Systemic interaction is unlikely when a small area is treated, but extensive/prolonged application may rarely affect anticoagulation. Seek pharmacist advice if using large areas or noticing unusual bruising/bleeding; check INR if advised."],
    ],
    "Acetic acid 2% ear spray": [
      ["No clinically important systemic interactions expected — low", "Correct use in the ear has negligible systemic absorption; dose adjustment is not usually required. Avoid combining ear products unless a pharmacist advises it."],
    ],
    "Earwax-softening drops": [
      ["No clinically important systemic interactions expected — low", "Used in the ear as directed, interactions with oral medicines are not expected. Do not use multiple ear preparations together without pharmacist advice."],
    ],
    "Benzydamine": [
      ["No clinically important interactions expected at recommended mouth/throat doses — low", "Use only at the labelled dose. Ask a pharmacist before combining with other local anaesthetic or mouth/throat products to avoid duplicate ingredients."],
    ],
    "Sodium cromoglicate eye drops": [
      ["No clinically important interactions expected — low", "Systemic absorption from eye drops is minimal; dose adjustment is not usually required. If using other eye drops, separate them by the interval in the product leaflets."],
    ],
    "Xylometazoline nasal decongestant": [
      ["MAO inhibitors (including use within the last 14 days), tricyclic antidepressants or other sympathomimetics — high", "May cause marked blood-pressure elevation or rhythm effects. Do not use without prescriber/pharmacist advice; choose a non-decongestant alternative if appropriate."],
      ["Beta-blockers — moderate", "May oppose blood-pressure treatment or affect heart rate. Check with a pharmacist before use, particularly with hypertension or heart disease."],
    ],
    "Ispaghula husk (Fybogel)": [
      ["Levothyroxine, iron, lithium, carbamazepine or other oral medicines — moderate", "Ispaghula can delay or reduce absorption. Take other oral medicines at least 30–60 minutes before or at least 4 hours after ispaghula, following the product leaflet/pharmacist advice; monitor response."],
    ],
    "Hyoscine butylbromide (Buscopan)": [
      ["Other anticholinergic medicines (for example amitriptyline, chlorphenamine or oxybutynin) — moderate", "May increase constipation, blurred vision, urinary retention and fast heart rate. Avoid duplicate anticholinergic OTC medicines; clinician should review if symptoms occur."],
      ["Metoclopramide or domperidone — moderate", "Hyoscine may oppose their gut-motility effects. Ask a pharmacist/prescriber before combining; choose one treatment approach."],
    ],
    "Alginate/antacid (Gaviscon Original)": [
      ["Levothyroxine, iron, tetracyclines or quinolone antibiotics — moderate", "Antacid components can reduce absorption. Separate doses by the interval in both product leaflets (commonly 2–4 hours); pharmacist should confirm exact timing."],
      ["Other medicines affected by sodium or calcium — moderate", "The product's sodium/calcium content may matter in heart failure, kidney disease or with interacting medicines. Check the exact formulation with a pharmacist; do not independently stop prescribed treatment."],
    ],
    "Permethrin 5% cream for scabies": [
      ["No clinically important systemic interactions expected — low", "Correct external use has little systemic absorption; dose adjustment is not usually required. Tell the pharmacist about other topical products used on the same skin."],
    ],
    "Oral rehydration salts (ORS)": [
      ["Potassium-raising medicines (for example ACE inhibitors, ARBs or spironolactone) — low to moderate in kidney disease", "ORS contains electrolytes, including potassium, and may matter with severe kidney disease or medicines that raise potassium. Ask a clinician/pharmacist before use if on potassium restriction; do not change prescribed medicines yourself."],
    ],
    "Lubricating eye drops": [
      ["Other eye drops or ointments — low", "Lubricants can dilute or delay other eye medicines. Use the separation interval in each leaflet (often at least 5 minutes) and apply ointment last; no oral dose changes are usually needed."],
    ],
    "Hydrocortisone treatment for piles": [
      ["Ritonavir or cobicistat — low with short local use", "Systemic absorption is usually low, but may increase with prolonged or extensive use. Follow the short-course limit and ask a prescriber before repeated/long-term use."],
    ],
    "Salicylic acid wart and verruca treatments": [
      ["No clinically important systemic interactions expected with small-area use — low", "Absorption is usually low when used only on the wart/verruca. Avoid large areas, broken skin and occlusion unless directed; ask a clinician if taking methotrexate or a sulfonylurea and prolonged/high-area treatment is planned."],
    ],
    "Co-codamol 8/500 tablets (including brands)": [
      ["Alcohol, benzodiazepines, gabapentinoids or other opioids — high", "May cause profound sedation and respiratory depression. Avoid alcohol and do not combine unless specifically prescribed and monitored; seek urgent help for slow/shallow breathing."],
      ["Fluoxetine, paroxetine, bupropion or quinidine — moderate", "CYP2D6 inhibition can reduce conversion of codeine to morphine and make pain relief unreliable. Do not increase the dose; ask a prescriber to select an alternative analgesic."],
      ["Warfarin — moderate with repeated paracetamol use", "Regular paracetamol over several days can raise INR. Arrange INR monitoring; anticoagulation team adjusts warfarin if required."],
    ],
    "Aspirin 75 mg dispersible tablets (low-dose)": [
      ["Apixaban, rivaroxaban, warfarin or other anticoagulants — high", "Bleeding risk increases. Combination may be intentional after a vascular event but requires prescriber oversight; do not stop either medicine yourself and seek advice for bleeding."],
      ["Ibuprofen or naproxen — moderate to high", "Increases bleeding and stomach-ulcer risk; ibuprofen may also interfere with aspirin's antiplatelet effect. Avoid self-starting NSAIDs and ask a pharmacist/prescriber for an alternative."],
      ["Methotrexate — moderate at low-dose aspirin; higher with analgesic doses or renal impairment", "Salicylates may increase methotrexate toxicity, especially with higher aspirin doses or reduced kidney function. Check with the methotrexate prescriber; monitoring or an alternative may be needed."],
    ],
    "Aspirin 300 mg dispersible tablets (pain relief)": [
      ["Warfarin, apixaban, rivaroxaban or clopidogrel — high", "Raises bleeding and ulcer risk. Avoid unless specifically prescribed; never stop antithrombotic treatment without advice."],
      ["Ibuprofen, naproxen or another NSAID — high", "Combining NSAIDs increases gastrointestinal bleeding, ulcer and kidney risk. Do not combine; ask a pharmacist for a suitable alternative."],
      ["Methotrexate — high", "May increase methotrexate exposure and toxicity. Avoid unless a specialist directs and monitors the combination."],
    ],
    "Ibuprofen 200 mg with codeine 12.8 mg (Nurofen Plus)": [
      ["Anticoagulants/antiplatelets (warfarin, apixaban, rivaroxaban, aspirin) — high", "Ibuprofen increases bleeding risk. Avoid self-use and ask for an alternative; do not stop prescribed antithrombotics."],
      ["ACE inhibitors/ARBs plus diuretics — high", "Ibuprofen may precipitate acute kidney injury and reduce blood-pressure control. Avoid unless a clinician approves; monitor kidney function if use is necessary."],
      ["Alcohol, benzodiazepines, gabapentinoids or other opioids — high", "Codeine can cause additive sedation and respiratory depression. Avoid alcohol and unprescribed sedatives/opioids; do not drive if drowsy."],
    ],
    "Paracetamol 500 mg with dihydrocodeine (Paramol)": [
      ["Alcohol, benzodiazepines, gabapentinoids or other opioids — high", "Dihydrocodeine can cause additive sedation and respiratory depression. Avoid alcohol and unprescribed sedatives/opioids; seek urgent help for slow/shallow breathing."],
      ["Other paracetamol-containing medicines — high overdose risk", "Duplicate paracetamol can cause severe liver injury. Count all sources and never exceed the product's daily maximum; ask a pharmacist before combining cold/pain products."],
      ["Fluoxetine, paroxetine or other strong CYP2D6 inhibitors — moderate", "May reduce opioid activation and pain relief. Do not take extra doses; ask a prescriber about an alternative."],
    ],
    "Diphenhydramine 25 mg and 50 mg tablets": [
      ["Alcohol, opioids, benzodiazepines or sleeping tablets — high", "May cause excessive sedation, impaired coordination or breathing suppression. Avoid combining and do not drive if drowsy."],
      ["Anticholinergic medicines (for example amitriptyline, oxybutynin or chlorphenamine) — moderate", "May increase confusion, blurred vision, constipation and urinary retention. Avoid duplicate antihistamines/anticholinergics; ask a pharmacist to review."],
    ],
    "Vitamin D (colecalciferol) tablets": [
      ["Thiazide diuretics (for example indapamide) — moderate", "May increase calcium levels, especially with kidney impairment or high vitamin D doses. Check calcium monitoring with the prescriber; do not add high-dose supplements without advice."],
      ["Digoxin — moderate", "High calcium can increase digoxin-related rhythm problems. Use prescribed vitamin D doses and arrange calcium monitoring if advised."],
    ],
    "Mebendazole 100 mg tablets (Ovex)": [
      ["Metronidazole — high", "Concurrent use has been associated with severe skin reactions. Avoid combining; consult a clinician/pharmacist for an alternative pinworm treatment."],
      ["Carbamazepine or phenytoin — moderate", "May lower mebendazole concentrations and treatment effect. Ask a clinician/pharmacist before use and consider an alternative or follow-up."],
    ],
    "Ulipristal acetate 30 mg (ellaOne)": [
      ["Enzyme-inducing medicines (for example carbamazepine, phenytoin, rifampicin, rifabutin or St John's wort) — high", "Can substantially reduce ulipristal effectiveness. A pharmacist/clinician should offer a copper IUD or another recommended option; do not take extra ulipristal doses without advice."],
      ["Progestogen-containing contraception — moderate", "Progestogen may reduce ulipristal's ability to delay ovulation. Wait 5 days before restarting/starting hormonal contraception, then use condoms or abstain for the advised backup period; confirm with a pharmacist."],
    ],
    "Levonorgestrel 1,500 microgram emergency contraceptive tablet": [
      ["Enzyme-inducing medicines (for example carbamazepine, phenytoin, rifampicin, rifabutin or St John's wort) — high", "May reduce emergency-contraception effectiveness. Seek same-day pharmacist/sexual-health advice about copper IUD or guideline-supported alternative; do not double doses on your own."],
      ["Progestogen-containing contraception — low", "Unlike ulipristal, levonorgestrel does not require delaying restart of regular hormonal contraception. Resume/continue it promptly and use additional barrier protection for the period advised for that contraceptive method."],
    ],
    "Cinnarizine 15 mg tablets (Stugeron)": [
      ["Alcohol, opioids, benzodiazepines or sedating antihistamines — moderate", "May increase sleepiness and impaired coordination. Avoid alcohol and driving if affected; ask a pharmacist before combining."],
      ["Tricyclic antidepressants or anticholinergics — moderate", "May increase dry mouth, blurred vision, constipation and urinary retention. Ask a pharmacist/prescriber to review if regular use is needed."],
    ],
    "Fexofenadine 120 mg and 180 mg tablets": [
      ["Aluminium/magnesium antacids — moderate", "Can reduce fexofenadine absorption. Separate by at least 2 hours and follow the product leaflet."],
      ["Apple, orange or grapefruit juice — moderate", "Can reduce absorption and effect. Take with water, not fruit juice."],
    ],
    "Chlorphenamine 4 mg tablets and 2 mg/5 mL liquid (Piriton)": [
      ["Alcohol, opioids, benzodiazepines or sleeping tablets — high", "Can cause marked drowsiness and impaired coordination. Avoid alcohol and unprescribed sedatives; do not drive if affected."],
      ["MAO inhibitors or other anticholinergic medicines — moderate", "May intensify anticholinergic effects and sedation. Avoid duplicate antihistamines and ask a pharmacist to check the full medication list."],
    ],
    "Sterimar isotonic saline nasal spray": [
      ["No clinically important medicine interactions expected — low", "Local saline use does not have meaningful systemic absorption; no dose adjustment is usually required. Follow the device instructions."],
    ],
    "Lidocaine-containing oral products (for example, Anbesol)": [
      ["Other local anaesthetics or class I antiarrhythmics (for example mexiletine) — moderate", "Systemic lidocaine effects may add, particularly if product is swallowed or used excessively. Use only the labelled amount and ask a pharmacist before combining local anaesthetic products."],
    ],
    "Esomeprazole 20 mg (Nexium Control and pharmacy brands)": [
      ["Clopidogrel — high", "Esomeprazole may reduce clopidogrel activation and antiplatelet effect. Avoid this combination; a pharmacist/prescriber should select a suitable acid-reducing alternative. Do not stop clopidogrel."],
      ["Warfarin — moderate", "INR may change when esomeprazole is started/stopped. Arrange INR monitoring and adjust warfarin only with the anticoagulation team."],
      ["High-dose methotrexate — high", "May delay methotrexate elimination. Specialist may withhold the PPI or increase toxicity monitoring; do not change either medicine without the treating team."],
    ],
    "Ferrous sulfate 200 mg tablets": [
      ["Levothyroxine — moderate", "Iron reduces levothyroxine absorption and can destabilise thyroid control. Separate by at least 4 hours and monitor thyroid function after changes."],
      ["Tetracyclines or quinolones (for example doxycycline, ciprofloxacin or levofloxacin) — moderate", "Iron chelates these antibiotics and reduces absorption. Separate doses according to the antibiotic leaflet/pharmacist, commonly by 2–4 hours."],
      ["Antacids/calcium and levodopa — moderate", "May reduce iron absorption or the other medicine's absorption. Separate doses as advised by the product leaflet/pharmacist."],
    ],
    "Bisoprolol": [
      ["Verapamil, diltiazem, digoxin or amiodarone — high", "May cause excessive bradycardia, heart block or hypotension. Prescriber should avoid or closely monitor pulse/ECG and adjust therapy; do not stop bisoprolol abruptly."],
      ["Insulin or sulfonylureas (for example gliclazide) — moderate", "Bisoprolol can mask warning signs of hypoglycaemia such as tremor and palpitations. Increase glucose awareness/monitoring; diabetes medicines are adjusted only by the prescriber."],
    ],
    "Losartan": [
      ["Potassium supplements, potassium salt substitutes or spironolactone — high", "Can cause dangerous hyperkalaemia. Avoid unsupervised potassium products; prescriber should monitor potassium and renal function and adjust/withhold therapy if needed."],
      ["NSAIDs (for example ibuprofen or naproxen), especially with a diuretic — high", "Can impair kidney function and reduce blood-pressure control. Avoid OTC NSAIDs where possible; if essential, prescriber should monitor renal function and blood pressure."],
      ["Lithium — high", "Losartan can raise lithium levels and toxicity risk. Avoid if possible or arrange close lithium-level monitoring and prescriber-led dose adjustment."],
    ],
    "Candesartan": [
      ["Potassium supplements, potassium salt substitutes or spironolactone — high", "May cause hyperkalaemia. Avoid unsupervised potassium products; clinician should monitor potassium/renal function and adjust treatment."],
      ["NSAIDs (for example ibuprofen or naproxen), especially with a diuretic — high", "Raises acute kidney injury risk and may reduce blood-pressure control. Avoid self-use; if essential, monitor kidney function and blood pressure."],
      ["Lithium — high", "May increase lithium concentration and toxicity. Avoid or arrange close level monitoring and prescriber-directed dose adjustment."],
    ],
    "Furosemide": [
      ["Lithium — high", "Furosemide can increase lithium levels and toxicity. Avoid if possible; if prescribed together, closely monitor lithium levels and adjust only with the specialist."],
      ["NSAIDs (for example ibuprofen or naproxen) — moderate to high", "May reduce diuretic/blood-pressure effect and worsen kidney function. Avoid OTC NSAIDs where possible; clinician should monitor renal function and fluid status."],
      ["Digoxin — moderate", "Furosemide-related low potassium/magnesium can increase digoxin toxicity/arrhythmia risk. Monitor electrolytes and digoxin symptoms/levels; replace electrolytes only as advised."],
    ],
    "Indapamide": [
      ["Lithium — high", "Indapamide may raise lithium levels and toxicity risk. Avoid if possible or arrange close lithium-level monitoring and specialist dose adjustment."],
      ["Other QT-prolonging medicines (for example sotalol, citalopram or amiodarone) — high when potassium is low", "Indapamide can lower potassium/magnesium, increasing arrhythmia risk. Check electrolytes/ECG when indicated; prescriber should correct abnormalities or revise treatment."],
      ["NSAIDs — moderate", "May reduce blood-pressure/diuretic effect and affect kidney function. Avoid self-use or arrange monitoring if the prescriber considers a short course necessary."],
    ],
    "Apixaban": [
      ["Strong CYP3A4/P-glycoprotein inhibitors (for example ketoconazole, itraconazole, ritonavir) — high", "Can raise apixaban levels and bleeding risk. Prescriber should avoid or use the product-specific dose adjustment; never reduce/stop apixaban yourself."],
      ["Strong enzyme inducers (for example rifampicin, carbamazepine, phenytoin or St John's wort) — high", "Can lower apixaban levels and cause treatment failure/clots. Avoid the combination and ask the anticoagulation team for an alternative."],
      ["NSAIDs, aspirin or other antiplatelets — high", "Increases bleeding risk. Use only if specifically prescribed with a clear plan; do not stop apixaban or antiplatelet treatment without clinician advice."],
    ],
    "Rivaroxaban": [
      ["Strong CYP3A4/P-glycoprotein inhibitors (for example ketoconazole, itraconazole, ritonavir) — high", "May increase rivaroxaban exposure and bleeding. Prescriber should avoid or follow product-specific advice; do not alter dose yourself."],
      ["Strong enzyme inducers (for example rifampicin, carbamazepine, phenytoin or St John's wort) — high", "May reduce anticoagulant effect and increase clot risk. Avoid; anticoagulation specialist should select an alternative."],
      ["NSAIDs, aspirin or other antiplatelets — high", "Increases bleeding risk. Combination requires prescriber oversight; seek advice before OTC NSAIDs and never stop anticoagulation independently."],
    ],
    "Clopidogrel": [
      ["Omeprazole or esomeprazole — high", "Can reduce clopidogrel activation and antiplatelet effect. Avoid; ask prescriber/pharmacist to select an alternative PPI if needed. Do not stop clopidogrel."],
      ["Anticoagulants or NSAIDs — high", "Raises bleeding risk. Use only if clinician-directed; report black stools, blood in urine/vomit or unusual bleeding urgently."],
    ],
    "Simvastatin": [
      ["Clarithromycin, erythromycin, azole antifungals or cobicistat/ritonavir — contraindicated/high", "Can markedly raise simvastatin and cause rhabdomyolysis. Avoid the combination; prescriber may temporarily withhold simvastatin or choose a different antibiotic/statin. Do not self-stop a prescribed course without same-day advice."],
      ["Verapamil, diltiazem, amiodarone or amlodipine — high, dose-dependent", "Raises myopathy risk and may impose a lower simvastatin dose limit. Prescriber should check product limits and consider dose reduction or an alternative statin."],
      ["Grapefruit juice — moderate", "Can increase simvastatin exposure. Avoid grapefruit; no self-directed statin dose change."],
    ],
    "Ezetimibe": [
      ["Bile-acid sequestrants (for example colestyramine) — moderate", "Reduce ezetimibe absorption. Take ezetimibe at least 2 hours before or 4 hours after the sequestrant."],
      ["Cyclosporin — high", "May increase ezetimibe and/or cyclosporin concentrations. Prescriber should monitor levels and adverse effects; dose changes are clinician-led."],
    ],
    "Gliclazide": [
      ["Miconazole (including oral gel) — contraindicated/high", "Can cause severe/prolonged hypoglycaemia. Avoid; prescriber/pharmacist must choose an alternative antifungal or diabetes plan."],
      ["Fluconazole, clarithromycin or NSAIDs — moderate", "May increase hypoglycaemia risk. Monitor glucose more closely and contact the diabetes team if readings fall; any gliclazide adjustment is prescriber-led."],
      ["Rifampicin or corticosteroids — moderate", "May reduce glucose control or alter gliclazide effect. Monitor glucose when started/stopped; clinician may need to titrate diabetes treatment."],
    ],
    "Empagliflozin": [
      ["Insulin or sulfonylureas (for example gliclazide) — moderate", "Hypoglycaemia risk may rise. Prescriber may reduce insulin/sulfonylurea; do not reduce these medicines yourself and monitor glucose."],
      ["Loop/thiazide diuretics — moderate", "May increase dehydration, low blood pressure and kidney injury. Monitor fluid status/pressure; clinician may adjust diuretic after assessment."],
    ],
    "Dapagliflozin": [
      ["Insulin or sulfonylureas (for example gliclazide) — moderate", "Can increase hypoglycaemia risk. Prescriber may reduce the insulin/sulfonylurea; monitor glucose and do not change doses yourself."],
      ["Loop/thiazide diuretics — moderate", "May increase dehydration and low blood pressure. Monitor symptoms, renal function and blood pressure; prescriber may adjust diuretic."],
    ],
    "Sitagliptin": [
      ["Insulin or sulfonylureas (for example gliclazide) — moderate", "Hypoglycaemia risk increases. Prescriber may reduce insulin/sulfonylurea; monitor glucose and do not change doses yourself."],
      ["Digoxin — low to moderate", "Sitagliptin can modestly increase digoxin exposure. Usually no routine adjustment, but monitor for digoxin toxicity if frail, renally impaired or symptomatic."],
    ],
    "Levothyroxine": [
      ["Iron, calcium, aluminium/magnesium antacids or sucralfate — moderate", "Reduce levothyroxine absorption and may destabilise thyroid tests. Separate by at least 4 hours and recheck thyroid function after regular use or timing changes."],
      ["Warfarin — moderate", "Starting or correcting hypothyroidism with levothyroxine may increase anticoagulant response. Monitor INR when thyroid status or dose changes; adjust warfarin only through the anticoagulation team."],
    ],
    "Carbimazole": [
      ["Warfarin — moderate", "Changes in thyroid status and carbimazole treatment can alter anticoagulant response. Monitor INR more closely when starting, stopping or changing treatment; anticoagulation team adjusts warfarin."],
      ["Theophylline, digoxin or beta-blockers — moderate", "As thyroid function normalises, the effects/clearance of these medicines may change. Prescriber should review symptoms and levels/doses during titration."],
    ],
    "Fluoxetine": [
      ["MAO inhibitors, linezolid or methylene blue — contraindicated/high", "Can cause serotonin syndrome. Do not combine; required washout periods apply when switching and must be planned by the prescriber."],
      ["Tramadol, triptans, lithium or St John's wort — high", "May cause serotonin toxicity. Avoid or use only with specialist oversight; seek urgent help for agitation, fever, sweating, tremor, muscle jerks or confusion."],
      ["Warfarin, DOACs, aspirin or NSAIDs — high", "Raises bleeding risk. Prescriber should review alternatives/bleeding risk and monitor; do not stop anticoagulant or antidepressant without advice."],
    ],
    "Citalopram": [
      ["Other QT-prolonging medicines (for example amiodarone, sotalol, erythromycin or some antipsychotics) — high", "May cause dangerous heart-rhythm changes. Avoid combinations where possible; clinician should review ECG/electrolytes and select an alternative or adjust treatment."],
      ["MAO inhibitors, linezolid, tramadol or other serotonergic medicines — high", "May cause serotonin syndrome. Avoid or use only with a prescriber's plan; urgent assessment for agitation, fever, tremor, muscle jerks or confusion."],
      ["NSAIDs, aspirin or anticoagulants — moderate to high", "Can increase bleeding. Prescriber should review risk and monitor; don't stop prescribed antithrombotic treatment independently."],
    ],
    "Mirtazapine": [
      ["MAO inhibitors or linezolid — contraindicated/high", "Risk of serotonin syndrome and severe reactions. Do not combine; switching requires prescriber-planned washout."],
      ["Opioids, benzodiazepines, alcohol or sedating antihistamines — moderate to high", "May increase sedation and impair coordination. Avoid alcohol and check before combining; do not drive if drowsy."],
      ["Other serotonergic antidepressants/tramadol — moderate", "May cause serotonin toxicity. Combine only under prescriber supervision and seek urgent help for agitation, fever, tremor or muscle jerks."],
    ],
    "Amitriptyline": [
      ["MAO inhibitors — contraindicated/high", "Can cause serious reactions. Do not combine; switching requires a prescriber-planned washout."],
      ["Other QT-prolonging medicines or medicines causing low potassium — high", "Increases arrhythmia risk. Prescriber should avoid or monitor ECG/electrolytes and adjust treatment."],
      ["Opioids, alcohol, benzodiazepines or anticholinergics — moderate to high", "Can add sedation, breathing suppression, constipation, urinary retention or confusion. Avoid unprescribed combinations and ask a clinician to review doses."],
    ],
    "Pregabalin": [
      ["Opioids, benzodiazepines, alcohol or other CNS depressants — high", "Can cause profound sedation and respiratory depression. Avoid alcohol and unprescribed sedatives; prescriber may reduce/stop one medicine with taper/monitoring if needed."],
      ["Thiazolidinediones (for example pioglitazone) — moderate", "May increase peripheral oedema and weight gain. Monitor swelling/heart-failure symptoms; clinician may adjust therapy."],
    ],
    "Gabapentin": [
      ["Opioids or other CNS depressants — high", "May cause severe sedation and respiratory depression. Use only with prescriber oversight; avoid alcohol and seek urgent help for slow/shallow breathing."],
      ["Aluminium/magnesium antacids — moderate", "Reduce gabapentin absorption. Take gabapentin at least 2 hours after antacid."],
    ],
    "Propranolol": [
      ["Verapamil or diltiazem — high", "May cause severe bradycardia, heart block or hypotension. Avoid or use only with specialist ECG/pulse monitoring; do not stop propranolol abruptly."],
      ["Insulin or sulfonylureas — moderate", "May mask hypoglycaemia warning signs and prolong recovery. Monitor glucose carefully and teach non-heart-rate signs; diabetes doses are clinician-adjusted."],
      ["Salbutamol or other beta-2 agonists — moderate", "Propranolol can oppose bronchodilation and trigger bronchospasm. Avoid non-selective beta-blockers in asthma unless specialist decision; urgent review for wheeze."],
    ],
    "Duloxetine": [
      ["MAO inhibitors, linezolid or methylene blue — contraindicated/high", "Risk of serotonin syndrome. Do not combine; switching/washout must be planned by the prescriber."],
      ["Tramadol, triptans, lithium or St John's wort — high", "May cause serotonin toxicity. Avoid or use only with prescriber oversight; urgent assessment for agitation, fever, tremor or muscle jerks."],
      ["Warfarin, DOACs, aspirin or NSAIDs — moderate to high", "May increase bleeding risk. Prescriber should review and monitor; do not stop antidepressant or antithrombotic treatment yourself."],
    ],
    "Budesonide": [
      ["Ritonavir, cobicistat, itraconazole or ketoconazole — high for inhaled/systemic budesonide", "Strong CYP3A4 inhibition can markedly raise steroid exposure and cause adrenal suppression/Cushing syndrome. Avoid if possible or specialist should choose an alternative and monitor; do not stop inhaled preventer abruptly."],
    ],
    "Tiotropium": [
      ["Other anticholinergic medicines (for example ipratropium, oxybutynin or amitriptyline) — moderate", "Can increase dry mouth, urinary retention, constipation and glaucoma risk. Avoid duplicate inhaled anticholinergics unless prescribed; clinician should review if symptoms occur."],
    ],
    "Montelukast": [
      ["Rifampicin, phenytoin or phenobarbital — moderate", "May lower montelukast exposure and effect. Prescriber should review asthma/allergy control and consider an alternative; do not increase dose yourself."],
      ["Gemfibrozil — moderate", "Can increase montelukast exposure. Usually no routine dose change, but pharmacist/prescriber should review adverse effects."],
    ],
    "Fluticasone": [
      ["Ritonavir, cobicistat or strong azole antifungals — high for inhaled/nasal fluticasone", "Can markedly increase systemic steroid exposure, causing Cushing syndrome/adrenal suppression. Avoid combination if possible; specialist should consider an alternative steroid and monitor. Do not stop preventer abruptly."],
    ],
    "Lansoprazole": [
      ["Warfarin — moderate", "INR may change when lansoprazole is started or stopped. Arrange INR monitoring and adjust warfarin only through the anticoagulation team."],
      ["High-dose methotrexate — high", "May delay methotrexate elimination. Specialist may temporarily withhold the PPI or increase toxicity monitoring; do not alter either medicine without the treating team."],
      ["Digoxin — moderate", "May increase digoxin exposure in some patients. Monitor for toxicity and consider levels, especially in older adults or renal impairment."],
    ],
    "Esomeprazole": [
      ["Clopidogrel — high", "May reduce clopidogrel activation and antiplatelet effect. Avoid; choose a suitable alternative PPI with prescriber/pharmacist advice. Do not stop clopidogrel."],
      ["Warfarin — moderate", "INR may change when esomeprazole is started/stopped. Arrange INR monitoring; adjust warfarin only through anticoagulation team."],
      ["High-dose methotrexate — high", "May delay elimination and increase toxicity. Specialist may withhold the PPI or monitor methotrexate more closely; do not change either treatment yourself."],
    ],
    "Mesalazine": [
      ["Azathioprine or mercaptopurine — high", "Can increase bone-marrow suppression and blood disorders. Specialist should monitor full blood count closely and adjust/withhold immunosuppressant if needed."],
      ["Warfarin — moderate", "Anticoagulant effect may change. Monitor INR when mesalazine is started/stopped; anticoagulation team adjusts warfarin."],
    ],
    "Linaclotide": [
      ["Other laxatives or medicines causing diarrhoea — moderate", "May increase severe diarrhoea, dehydration and electrolyte disturbance. Avoid adding laxatives without advice; clinician may pause/reduce linaclotide if significant diarrhoea occurs."],
    ],
    "Naproxen": [
      ["Anticoagulants, antiplatelets or SSRIs — high", "Raises gastrointestinal and other bleeding risk. Avoid self-starting; clinician should consider an alternative/gastroprotection and assess bleeding."],
      ["ACE inhibitors/ARBs plus diuretics — high", "Can cause acute kidney injury and reduce blood-pressure control. Avoid where possible; monitor renal function, blood pressure and hydration if prescribed."],
      ["Lithium or methotrexate — high", "May increase toxicity. Avoid unless prescriber specifically directs and arranges appropriate levels/blood and renal monitoring."],
    ],
    "Celecoxib": [
      ["Warfarin or other anticoagulants — high", "May increase bleeding; INR can rise with warfarin. Avoid unless prescribed with close monitoring and a clear plan."],
      ["ACE inhibitors/ARBs plus diuretics — high", "May precipitate kidney injury and reduce antihypertensive effect. Clinician should monitor kidney function and blood pressure; avoid dehydration."],
      ["Lithium — high", "May increase lithium levels. Avoid if possible or arrange close lithium-level monitoring and prescriber-led dose adjustment."],
    ],
    "Allopurinol": [
      ["Azathioprine or mercaptopurine — contraindicated unless specialist dose reduction", "Allopurinol can greatly increase thiopurine toxicity and cause severe bone-marrow suppression. Specialist must markedly reduce thiopurine dose and monitor blood counts; never co-start without specialist plan."],
      ["Warfarin — moderate", "May increase anticoagulant effect. Check INR after starting/stopping allopurinol and adjust warfarin only through the anticoagulation team."],
    ],
    "Colchicine": [
      ["Clarithromycin, erythromycin, azole antifungals, ciclosporin or ritonavir — high/contraindicated in renal/hepatic impairment", "Can markedly increase colchicine exposure and cause fatal toxicity. Avoid combination, especially with kidney/liver impairment; specialist must choose an alternative or adjust/withhold colchicine."],
      ["Statins or fibrates — moderate to high", "May increase myopathy/rhabdomyolysis risk. Monitor for muscle pain/weakness and dark urine; clinician may choose an alternative and check creatine kinase."],
    ],
    "Methotrexate": [
      ["Trimethoprim or co-trimoxazole — high", "Can cause severe bone-marrow suppression and mucositis. Avoid combination unless specialist explicitly directs and provides close blood-count monitoring."],
      ["NSAIDs (for example ibuprofen, naproxen) or penicillins — high, especially with high-dose methotrexate or renal impairment", "May reduce methotrexate clearance and increase toxicity. Check with the methotrexate specialist before use; monitor blood counts/renal function and adjust only under specialist direction."],
      ["PPIs — moderate, mainly high-dose methotrexate", "May delay methotrexate elimination. Specialist may temporarily withhold the PPI or increase monitoring; do not change treatment without advice."],
    ],
    "Alendronic acid": [
      ["Calcium, iron, magnesium/aluminium antacids or food — moderate", "Can prevent alendronic acid absorption. Take alendronate with plain water on an empty stomach and wait at least 30 minutes before food, drink or other medicines (longer if the specific product says so)."],
    ],
    "Lactulose": [
      ["Other laxatives or medicines causing diarrhoea — moderate", "May cause excessive diarrhoea, dehydration or electrolyte disturbance. Do not add laxatives without advice; prescriber may reduce or temporarily withhold lactulose if severe diarrhoea occurs."],
    ],
    "Rifaximin": [
      ["Ciclosporin or other potent P-glycoprotein inhibitors — moderate", "May increase rifaximin exposure. Prescriber/pharmacist should review, particularly with liver impairment; monitor adverse effects rather than changing dose independently."],
      ["Warfarin — low to moderate", "INR changes have been reported during or after rifaximin. Monitor INR when starting/stopping, especially in cirrhosis; anticoagulation team adjusts warfarin."],
    ],
    "Spironolactone": [
      ["ACE inhibitors/ARBs, potassium supplements/salt substitutes or trimethoprim/co-trimoxazole — high", "Can cause dangerous hyperkalaemia and arrhythmia. Avoid potassium products and unsupervised combinations; clinician should check potassium/renal function and may stop or adjust a medicine."],
      ["NSAIDs — moderate to high", "May worsen kidney function and raise potassium, reducing diuretic effect. Avoid OTC NSAIDs where possible; monitor renal function and potassium if prescribed."],
    ],
    "Sevelamer": [
      ["Levothyroxine, ciprofloxacin, mycophenolate, ciclosporin or tacrolimus — moderate to high", "Sevelamer can reduce absorption. Separate administration (often by at least 1–3 hours depending on medicine) and check the exact product/BNF advice; monitor thyroid, antibiotic or immunosuppressant response/levels."],
    ],
    "Sodium bicarbonate": [
      ["Lithium — moderate", "Alkalinising urine can increase lithium elimination and lower levels. Monitor lithium concentration and response when regular sodium bicarbonate is started/stopped; dose changes are prescriber-led."],
      ["Tetracyclines, quinolones, iron or other pH-sensitive oral medicines — moderate", "Antacid/alkalinising effects can reduce or alter absorption. Separate doses as directed by the product leaflet/pharmacist."],
    ],
    "Alfacalcidol": [
      ["Thiazide diuretics (for example indapamide) or calcium supplements — moderate", "May increase hypercalcaemia risk. Monitor calcium/renal function; prescriber may reduce or withhold alfacalcidol or supplements."],
      ["Digoxin — high if calcium is raised", "Hypercalcaemia can trigger digoxin-related arrhythmias. Monitor calcium and cardiac symptoms; seek urgent advice for palpitations/fainting."],
    ],
    "Epoetin alfa": [
      ["Cyclosporine — moderate", "As red-cell mass rises, cyclosporine blood concentration may change. Prescriber should monitor levels and adjust only if indicated."],
      ["ACE inhibitors — moderate", "May reduce the erythropoietic response in some patients. Clinician should monitor haemoglobin and blood pressure and review treatment if response is poor."],
    ],
    "Clobetasol propionate": [
      ["Ritonavir, cobicistat or strong azole antifungals — moderate with extensive/prolonged topical use", "May increase systemic clobetasol exposure and adrenal suppression risk. Use only for the prescribed short course/area; prescriber should review prolonged or occluded use and consider an alternative."],
    ],
    "Tacrolimus (topical)": [
      ["Strong CYP3A4 inhibitors (for example erythromycin, clarithromycin or azole antifungals) — low with topical use", "Systemic absorption is usually low but can rise with extensive application or damaged skin. Use only as prescribed and seek specialist advice for widespread/long-term use or toxicity symptoms."],
    ],
    "Isotretinoin": [
      ["Tetracyclines (doxycycline, lymecycline, minocycline) — contraindicated/high", "Both can increase intracranial pressure. Do not combine; prescriber must arrange a safe switch/washout."],
      ["Vitamin A supplements or other retinoids — high", "Can cause additive vitamin A toxicity. Avoid supplements/retinoids unless specifically directed; do not change isotretinoin dose yourself."],
    ],
    "Acitretin": [
      ["Methotrexate — contraindicated/high", "May increase hepatitis risk. Do not combine; specialist must choose an alternative."],
      ["Tetracyclines — contraindicated/high", "Can increase intracranial pressure. Avoid combination and contact the specialist for an alternative."],
      ["Vitamin A or other retinoids — high", "May cause additive toxicity. Avoid concurrent use; prescriber should review supplements and medicines."],
    ],
    "Amoxicillin": [
      ["Warfarin — moderate", "INR may rise during infection or antibiotic use. Arrange closer INR monitoring and adjust warfarin only with the anticoagulation team."],
      ["Methotrexate — high", "Penicillins may reduce methotrexate clearance. Check with the specialist before use, particularly with high-dose methotrexate or renal impairment; monitor toxicity/blood tests."],
      ["Allopurinol — moderate", "May increase the chance of an amoxicillin-associated rash. Tell the prescriber if a rash develops; do not assume it is harmless or stop other medicines without advice."],
    ],
    "Phenoxymethylpenicillin (penicillin V)": [
      ["Warfarin — moderate", "INR may change during infection/antibiotic treatment. Monitor INR and adjust warfarin only through the anticoagulation team."],
      ["Methotrexate — high", "May reduce methotrexate clearance. Prescriber/specialist should review and arrange toxicity monitoring, especially with high-dose therapy or kidney impairment."],
    ],
    "Doxycycline": [
      ["Iron, calcium, magnesium/aluminium antacids or zinc — moderate", "Bind doxycycline and reduce absorption. Separate doses according to the leaflet/pharmacist (usually at least 2–3 hours)."],
      ["Warfarin — moderate", "May increase anticoagulant effect. Arrange INR monitoring during and shortly after treatment; anticoagulation team adjusts warfarin."],
      ["Isotretinoin or other systemic retinoids — high", "May increase intracranial pressure. Avoid concurrent use and seek prescriber advice."],
    ],
    "Lymecycline": [
      ["Iron, calcium, magnesium/aluminium antacids or zinc — moderate", "Reduce lymecycline absorption. Separate doses according to the product leaflet/pharmacist; monitor acne response."],
      ["Isotretinoin or other systemic retinoids — high", "May increase intracranial pressure. Avoid combination and ask the prescriber to choose a safe alternative."],
      ["Warfarin — moderate", "Anticoagulant effect may change. Monitor INR when starting/stopping and adjust warfarin only via anticoagulation team."],
    ],
    "Clarithromycin": [
      ["Simvastatin — contraindicated/high", "Can markedly increase simvastatin and cause rhabdomyolysis. Prescriber should choose another antibiotic or temporarily withhold/switch the statin; never change it without same-day advice."],
      ["Colchicine — high", "Can cause life-threatening colchicine toxicity, especially with kidney/liver impairment. Avoid combination and contact the prescriber for an alternative."],
      ["Warfarin or QT-prolonging medicines — high", "May increase INR or arrhythmia risk. Prescriber should review alternatives and monitor INR/ECG as appropriate."],
    ],
    "Clindamycin": [
      ["Warfarin — moderate", "INR may rise during or after treatment. Arrange closer INR monitoring and adjust warfarin only through the anticoagulation team."],
      ["Neuromuscular-blocking medicines — moderate to high", "Clindamycin may enhance neuromuscular blockade. Anaesthetist/prescriber should be informed before surgery and monitor/adjust paralytic treatment."],
    ],
    "Ciprofloxacin": [
      ["Tizanidine — contraindicated/high", "Ciprofloxacin can greatly increase tizanidine levels and cause profound hypotension/sedation. Do not combine; prescriber must select an alternative."],
      ["Iron, calcium, magnesium/aluminium antacids, sucralfate or sevelamer — high for treatment failure", "Can reduce ciprofloxacin absorption. Separate by the exact leaflet/BNF interval (often ciprofloxacin at least 2 hours before or 4–6 hours after); pharmacist should confirm."],
      ["Warfarin, theophylline or QT-prolonging medicines — high", "May increase INR, theophylline toxicity or arrhythmia risk. Prescriber should avoid/monitor and adjust only using INR/levels/ECG."],
    ],
    "Levofloxacin": [
      ["Iron, zinc, magnesium/aluminium antacids or sucralfate — moderate to high", "Reduce levofloxacin absorption. Separate doses by at least 2 hours before or after as directed by the product leaflet/pharmacist."],
      ["Corticosteroids — high", "Increases tendon inflammation/rupture risk. Avoid concurrent use unless no suitable alternative; prescriber should review steroid necessity and warn/monitor. Stop levofloxacin and seek immediate advice for tendon pain/swelling."],
      ["Warfarin or QT-prolonging medicines — high", "INR may rise and arrhythmia risk may increase. Prescriber should review alternatives and arrange INR/ECG monitoring where appropriate."],
    ],
    "Co-amoxiclav": [
      ["Warfarin — moderate", "INR may change during infection/antibiotic treatment. Monitor INR more closely and adjust warfarin only through the anticoagulation team."],
      ["Methotrexate — high", "May reduce methotrexate clearance and increase toxicity. Specialist/prescriber should review and arrange blood/renal monitoring."],
      ["Allopurinol — moderate", "May increase skin-rash risk. Seek medical advice for a new rash; clinician should assess whether to continue treatment."],
    ],
    "Co-trimoxazole": [
      ["Warfarin — high", "Can markedly increase INR and bleeding risk. Avoid if suitable alternatives exist; if essential, arrange early and frequent INR monitoring and anticoagulation-team dose adjustment."],
      ["Methotrexate — contraindicated/high", "Can cause severe bone-marrow suppression and mucositis. Avoid combination unless a specialist explicitly directs and closely monitors blood counts."],
      ["ACE inhibitors/ARBs, spironolactone or potassium supplements — high", "May cause dangerous hyperkalaemia. Prescriber should consider an alternative and check potassium/renal function; do not stop essential cardiovascular medicines yourself."],
    ],
    "Azithromycin": [
      ["QT-prolonging medicines (for example amiodarone, sotalol or citalopram) — high", "May cause dangerous arrhythmia. Prescriber should avoid the combination or assess ECG/electrolytes and choose an alternative."],
      ["Warfarin — moderate", "INR may rise during treatment. Arrange closer INR monitoring and adjust warfarin only via the anticoagulation team."],
      ["Aluminium/magnesium antacids — moderate", "May reduce azithromycin absorption. Separate by the interval in the product leaflet (commonly 2 hours)."],
    ],
    "Erythromycin": [
      ["Simvastatin — contraindicated/high", "Can markedly increase simvastatin and cause rhabdomyolysis. Avoid combination; prescriber may change antibiotic or temporarily withhold/switch statin."],
      ["Colchicine — high", "Can cause serious/fatal colchicine toxicity, particularly with renal/hepatic impairment. Avoid; prescriber must select an alternative."],
      ["Warfarin or QT-prolonging medicines — high", "May increase INR or arrhythmia risk. Prescriber should review alternatives and monitor INR/ECG as indicated."],
    ],
    "Nitrofurantoin": [
      ["Magnesium trisilicate-containing antacids — moderate", "Can reduce nitrofurantoin absorption. Avoid the combination or ask a pharmacist for a suitable alternative antacid."],
      ["Probenecid or sulfinpyrazone — high", "May reduce renal excretion of nitrofurantoin, increasing toxicity and reducing urinary concentrations. Avoid; prescriber should choose an alternative."],
    ],
    "Trimethoprim": [
      ["Warfarin — high", "Can increase INR and bleeding. Arrange close INR monitoring and anticoagulation-team dose adjustment; seek advice before starting/stopping."],
      ["Methotrexate — high", "Can cause severe bone-marrow suppression. Avoid combination unless specialist-directed with close full blood count monitoring."],
      ["ACE inhibitors/ARBs, spironolactone or potassium supplements — high", "Can cause dangerous hyperkalaemia. Prescriber should consider alternatives and check potassium/renal function."],
    ],
    "Flucloxacillin": [
      ["Warfarin — moderate", "INR may change during infection/antibiotic treatment. Monitor INR more closely and adjust warfarin only through the anticoagulation team."],
      ["Methotrexate — high", "May reduce methotrexate clearance. Prescriber should review and arrange blood/renal monitoring, especially for high-dose methotrexate."],
      ["Paracetamol — rare but serious", "Prolonged regular use with flucloxacillin may rarely cause high anion-gap metabolic acidosis, especially with renal impairment, sepsis or malnutrition. Clinician should review sustained high-dose use."],
    ],
    "Metronidazole": [
      ["Warfarin — high", "Can markedly increase INR and bleeding risk. Avoid if possible; if prescribed together, arrange early/frequent INR checks and anticoagulation-team dose adjustment."],
      ["Alcohol — moderate", "May cause unpleasant reactions; avoid alcohol during treatment and for the product-advised period after the last dose."],
      ["Lithium — high", "May raise lithium levels and toxicity. Avoid or monitor lithium levels/renal function closely under prescriber supervision."],
    ],
    "Fusidic acid (topical)": [
      ["Statins — high with systemic fusidic acid, low with topical use", "Systemic fusidic acid plus a statin can cause fatal rhabdomyolysis; topical skin preparations usually have low systemic absorption. Never apply systemic interaction advice by stopping a statin for topical treatment without prescriber/pharmacist confirmation."],
    ],
    "Cefalexin": [
      ["Probenecid — moderate", "Can reduce cefalexin renal excretion and increase cefalexin exposure. The prescriber or pharmacist should review the combination and kidney function; do not change either dose yourself."],
      ["Metformin — low/uncertain", "A small single-dose study found increased metformin exposure, but the clinical significance is unclear. A pharmacist or prescriber should review if the person has kidney impairment or develops symptoms; do not stop or adjust metformin without advice."],
      ["Nephrotoxic medicines (for example amphotericin B, mefenamic acid or tenofovir disoproxil) — moderate", "May increase kidney adverse-effect risk. The prescriber should review alternatives and kidney-function monitoring, particularly for people with existing renal impairment."],
    ],
    "Chloramphenicol 1% eye ointment": [
      ["Bone-marrow-suppressing medicines — low/theoretical with short ocular use", "Systemic exposure from short-course eye ointment is low, but prolonged or repeated use with medicines that suppress bone marrow warrants pharmacist/prescriber review. Do not stop prescribed treatment without advice."],
    ],
    "Day Nurse tablets": [
      ["Other paracetamol-containing medicines — high overdose risk", "Taking additional paracetamol can cause severe liver injury. Count all sources and do not combine with Night Nurse or other cold/flu products containing paracetamol."],
      ["MAOIs used within the last 14 days, beta-blockers or other sympathomimetic decongestants — high", "Pseudoephedrine may cause a dangerous rise in blood pressure or cardiovascular effects. Do not combine; ask a pharmacist/prescriber to choose another option."],
      ["Tricyclic antidepressants or medicines for blood pressure — moderate", "Pseudoephedrine may increase blood pressure or reduce the effect of some antihypertensives. Check with a pharmacist before use, particularly with heart or circulation problems."],
    ],
    "Night Nurse capsules": [
      ["Other paracetamol-containing medicines — high overdose risk", "Night Nurse already contains paracetamol. Do not combine with Day Nurse or other paracetamol products; overdose needs immediate medical advice even if the person feels well."],
      ["Alcohol, opioids, benzodiazepines or other sedatives — high", "Promethazine can add to sedation and impairment. Avoid combination and do not drive; seek urgent help for severe drowsiness or slow/shallow breathing."],
      ["MAOIs used within the last 14 days — contraindicated/high", "May cause serious adverse effects with dextromethorphan or promethazine. Do not use; ask a pharmacist/prescriber for an alternative."],
      ["SSRIs and other serotonergic medicines — moderate to high", "Dextromethorphan may contribute to serotonin toxicity. Ask a pharmacist before use; urgent help is needed for agitation, sweating, tremor, fever or muscle jerks."],
    ],
    "Night Nurse liquid": [
      ["Other paracetamol-containing medicines — high overdose risk", "A 20 mL dose contains 1,000 mg paracetamol. Do not combine with Day Nurse or other paracetamol products; overdose needs immediate medical advice even if the person feels well."],
      ["Alcohol, opioids, benzodiazepines or other sedatives — high", "Promethazine can add to sedation and impairment. Avoid combination and do not drive; seek urgent help for severe drowsiness or slow/shallow breathing."],
      ["MAOIs used within the last 14 days — contraindicated/high", "May cause serious adverse effects with dextromethorphan or promethazine. Do not use; ask a pharmacist/prescriber for an alternative."],
      ["SSRIs and other serotonergic medicines — moderate to high", "Dextromethorphan may contribute to serotonin toxicity. Ask a pharmacist before use; urgent help is needed for agitation, sweating, tremor, fever or muscle jerks."],
    ],
    "Non-Drowsy Sinutab tablets": [
      ["Other paracetamol-containing medicines — high overdose risk", "Taking additional paracetamol can cause severe liver injury. Count all sources and do not combine with other cold/flu products containing paracetamol."],
      ["MAOIs used within the last 14 days, beta-blockers or other sympathomimetic decongestants — high", "Pseudoephedrine may cause a dangerous rise in blood pressure or cardiovascular effects. Do not combine; ask a pharmacist/prescriber to choose another option."],
      ["Tricyclic antidepressants or medicines for blood pressure — moderate", "Pseudoephedrine may increase blood pressure or reduce the effect of some antihypertensives. Check with a pharmacist before use, particularly with heart or circulation problems."],
    ],
    "Anthisan Bite and Sting Cream": [
      ["Other antihistamines, including topical antihistamines — low with limited-area use", "Avoid applying another antihistamine product to the same area or combining with sedating antihistamines without pharmacist advice; additional drowsiness or local skin reactions may occur."],
    ],
    "Anusol Cream": [
      ["No clinically important systemic interactions expected with correct local use — low", "Use only as directed on the label. Ask a pharmacist before applying with other rectal treatments; no prescribed medicine should be stopped or adjusted for Anusol without professional advice."],
    ],
    "Anusol Ointment": [
      ["No clinically important systemic interactions expected with correct local use — low", "Use only as directed on the label. Ask a pharmacist before applying with other rectal treatments; no prescribed medicine should be stopped or adjusted for Anusol without professional advice."],
    ],
    "Anusol Suppositories": [
      ["No clinically important systemic interactions expected with correct local use — low", "Use only as directed on the label. Ask a pharmacist before combining with other rectal treatments; no prescribed medicine should be stopped or adjusted for Anusol without professional advice."],
    ],
  };

  const medicineEntries = window.healthEntries.filter((entry) =>
    ["medicine", "otc-medicine", "antibiotics"].includes(entry.type)
  );
  const pomSectionOrder = [
    "BNF",
    "Clinically significant interactions",
    "Common side effects",
    "Contraindications",
    "Counselling points",
    "Drug class",
    "eMC",
    "Further resources",
    "How and when to take it",
    "Important adverse effects",
    "Indications and usual adult doses",
    "Interaction reference",
    "Mechanism of action",
    "Monitoring",
    "Pregnancy and breastfeeding",
    "Use in kidney or liver impairment",
    "What is it for?",
  ];
  const missing = medicineEntries
    .filter((entry) => !interactionsByMedicine[entry.title])
    .map((entry) => entry.title);
  if (missing.length) {
    throw new Error(`Missing interaction guide for: ${missing.join(", ")}`);
  }

  medicineEntries.forEach((entry) => {
    const interactionRows = [
      ["Severity and action", "Severity describes potential clinical significance, not an individual risk prediction. Lists are selective examples, not exhaustive. Do not start, stop or change a prescribed medicine without clinician advice. A clinician may choose an alternative, separate doses, temporarily withhold a medicine, monitor tests or titrate a dose after checking the exact product and patient factors."],
      ...interactionsByMedicine[entry.title].map(([label, explanation]) => [label, explanation]),
    ];
    entry.sections.push(["Clinically significant interactions", interactionRows]);
    entry.sections.push([
      "Interaction reference",
      "Check the current BNF interaction monograph and the exact product's SmPC/PIL; this educational list is not exhaustive.",
      "https://bnf.nice.org.uk/interactions/",
    ]);
    if (entry.type === "medicine") {
      entry.sections.sort((a, b) => pomSectionOrder.indexOf(a[0]) - pomSectionOrder.indexOf(b[0]));
    }
  });
})();
