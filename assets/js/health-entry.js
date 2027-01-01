(() => {
  const container = document.getElementById("health-entry-content");
  if (!container || !Array.isArray(window.healthEntries)) return;

  const articleId = new URLSearchParams(window.location.search).get("article");
  const entry = window.healthEntries.find((item) => {
    const slug = item.title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return `${item.type}-${slug}` === articleId;
  });

  const addText = (tagName, text, parent) => {
    const element = document.createElement(tagName);
    element.textContent = text;
    parent.append(element);
    return element;
  };
  const bulletItems = (text) => {
    const value = String(text || "").trim();
    if (typeof Intl.Segmenter === "function") {
      return Array.from(new Intl.Segmenter("en", { granularity: "sentence" }).segment(value), ({ segment }) => segment.trim())
        .flatMap((sentence) => sentence.split(/;\s+(?=[A-Z])/))
        .filter(Boolean);
    }
    return value.split(/;\s+(?=[A-Z])|(?<=[.!?])\s+(?=[A-Z])/).map((item) => item.trim()).filter(Boolean);
  };

  const createBulletList = (description, parent) => {
    const list = document.createElement("ul");
    if (Array.isArray(description)) {
      description.forEach(([label, explanation]) => {
        const item = document.createElement("li");
        addText("strong", `${label}: `, item);
        item.append(document.createTextNode(explanation));
        list.append(item);
      });
    } else {
      bulletItems(description).forEach((item) => addText("li", item, list));
    }
    parent.append(list);
  };

  const medicineTypes = new Set(["medicine", "otc-medicine", "antibiotics"]);
  const medicinePartNames = [
    "Get to Know the Medicine",
    "Taking the Medicine Safely",
    "Understanding Treatment",
    "Continue Learning",
  ];
  const conditionPartNames = [
    "Understanding the Condition",
    "Treatment and Management",
    "When to Seek Medical Help",
    "References and Further Reading",
  ];
  const pharmacyFirstPartNames = [
    "Understanding the Condition",
    "Eligibility and Consultation",
    "Treatment, Safety and Referral",
    "Official Guidance and References",
  ];
  const wellnessPartNames = [
    "Understanding the Topic",
    "Why It Matters and Practical Steps",
    "When to Seek Professional Support",
    "Further Reading",
  ];

  const articlePartIndex = (articleEntry, heading) => {
    const text = heading.toLocaleLowerCase();
    if (medicineTypes.has(articleEntry.type)) {
      if (/bnf|bnfc|emc|reference|resource/.test(text)) return 3;
      if (/monitor|pregnan|breastfeed|kidney|renal|liver|hepatic|older adult|patient-specific/.test(text)) return 2;
      if (/how and when|dose|duration|side effect|contraindication|caution|interaction|counselling|safety-net|safety net/.test(text)) return 1;
      return 0;
    }
    if (articleEntry.type === "pharmacy-first") {
      if (/reference|resource/.test(text)) return 3;
      if (/treatment|counsel|safety|refer|follow-up|follow up|self-care|self care|pregnan/.test(text)) return 2;
      if (/eligib|consult/.test(text)) return 1;
      return 0;
    }
    if (["condition", "otc-condition"].includes(articleEntry.type)) {
      if (/reference|nice|bnf|resource/.test(text)) return 3;
      if (/red flag|refer|safety net|seek help/.test(text)) return 2;
      if (/treatment|management|counsel|self-management|self management|medication pathway|initial treatment|step up|mART|monitoring and follow-up|safety netting/.test(text)) return 1;
      return 0;
    }
    if (articleEntry.type === "wellness") {
      if (/reference|resource|further reading/.test(text)) return 3;
      if (/support|seek help/.test(text)) return 2;
      if (/step|practical|factor|misconception/.test(text)) return 1;
      return 0;
    }
    return 0;
  };

  const medicineSectionHeading = (heading) => ({
    "What is it for?": "What Is It Used For?",
    "Mechanism of action": "How Does It Work?",
    "How and when to take it": "How Should It Be Taken?",
    "Common side effects": "What Side Effects Might Occur?",
    "Important adverse effects": "When Should You Seek Medical Help?",
    "Contraindications": "Who Should Avoid or Use This Medicine With Caution?",
    "Clinically significant interactions": "Can It Interact With Other Medicines?",
  }[heading] || heading);

  const sectionIsSafetyCritical = (articleEntry, heading) => {
    const text = heading.toLocaleLowerCase();
    if (medicineTypes.has(articleEntry.type)) {
      return /important adverse effect|contraindication|important caution|red flag|safety-net|safety net/.test(text);
    }
    return /red flag|refer|safety net|seek help|when to get support/.test(text);
  };

  const createMechanismContent = (description, parent) => {
    const text = String(description || "").trim();
    const sentenceMatch = text.match(/^.+?[.!?](?=\s|$)/);
    const introduction = sentenceMatch?.[0] || text;
    addText("p", introduction, parent);
    const advanced = text.slice(introduction.length).trim();
    if (advanced) {
      const details = document.createElement("details");
      details.className = "health-science-details";
      addText("summary", "Explore the Science", details);
      createBulletList(advanced, details);
      parent.append(details);
    }
  };

  const academyLearning = {
    "medicine-salbutamol": ["medicines", "Reliever and preventer inhaler learning"],
    "medicine-beclometasone": ["clinical-cases", "Preventer inhaler practice case"],
    "medicine-ramipril": ["medicines", "Medicine safety and ramipril learning"],
    "medicine-metformin": ["body-systems", "Endocrine system learning"],
    "condition-type-2-diabetes": ["body-systems", "Endocrine system learning"],
    "condition-hay-fever": ["clinical-cases", "Seasonal symptoms practice case"],
  };
  const relatedGuideTitles = {
    "medicine-amlodipine": ["High blood pressure (hypertension)", "Ramipril", "Bisoprolol"],
    "medicine-salbutamol": ["Asthma", "Beclometasone", "Montelukast"],
    "medicine-metformin": ["Type 2 diabetes", "Gliclazide", "Empagliflozin"],
    "condition-asthma": ["Salbutamol", "Beclometasone", "Montelukast"],
    "condition-type-2-diabetes": ["Metformin", "Gliclazide", "Empagliflozin"],
    "condition-hay-fever": ["Cetirizine", "Loratadine"],
  };

  const appendReference = (url, parent, label) => {
    const list = document.createElement("ul");
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    item.append(link);
    list.append(item);
    parent.append(list);
  };

  const createAudienceDoseSelector = (doseOptions, title, hideDosePanels = false, articleEntry = null) => {
    if (!doseOptions) return null;
    const selector = document.createElement("section");
    selector.className = "antibiotic-audience-doses";
    const controls = document.createElement("div");
    controls.className = "antibiotic-audience-controls";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", `${title} dosage audience`);
    const panels = {};

    ["adults", "children"].forEach((audience, index) => {
      const label = hideDosePanels || articleEntry?.type === "antibiotics"
        ? audience === "adults" ? "For Adults" : "For Children"
        : audience === "adults" ? "Adults" : "Children";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn-primary antibiotic-audience-button";
      button.textContent = label;
      button.setAttribute("aria-pressed", String(index === 0));
      button.dataset.audience = audience;
      if (!hideDosePanels) {
        const panel = document.createElement("div");
        panel.className = "antibiotic-audience-panel";
        panel.id = `antibiotic-dose-${audience}`;
        panel.hidden = index !== 0;
        const heading = addText("h2", `${label}: doses and duration`, panel);
        heading.id = `antibiotic-dose-heading-${audience}`;
        button.setAttribute("aria-controls", panel.id);
        panel.setAttribute("aria-labelledby", heading.id);
        const doseList = document.createElement("ul");
        doseOptions[audience].forEach((dose) => addText("li", dose, doseList));
        panel.append(doseList);
        panels[audience] = panel;
        selector.append(panel);
      }
      button.addEventListener("click", () => {
        ["adults", "children"].forEach((panelAudience) => {
          const selected = panelAudience === audience;
          if (panels[panelAudience]) panels[panelAudience].hidden = !selected;
          controls.querySelector(`[data-audience="${panelAudience}"]`)?.setAttribute("aria-pressed", String(selected));
        });
        if (articleEntry?.type === "antibiotics" && panels[audience]) {
          panels[audience].querySelector("h2").scrollIntoView({ behavior: "smooth", block: "start" });
        }
        selector.dispatchEvent(new CustomEvent("audiencechange", { bubbles: true, detail: { audience } }));
      });
      controls.append(button);
    });

    selector.prepend(controls);
    return selector;
  };

  if (!entry) {
    addText("p", "We could not find that guide. Browse the health library to see all available information.", container);
    const link = document.createElement("a");
    link.href = "health-library.html";
    link.className = "btn-primary";
    link.textContent = "Browse the health library";
    container.append(link);
    return;
  }

  document.title = `${entry.title} — The T house Pharmacy Education`;
  const header = document.createElement("header");
  header.className = "health-entry-header";
  const guideType = {
    condition: "Condition guide",
    medicine: "Medicine guide",
    wellness: "Wellness guide",
    "pharmacy-first": "Pharmacy First clinical pathway",
    antibiotics: "Antibiotic learning guide",
    "otc-condition": "OTC condition guide",
    "otc-medicine": "OTC medicine guide",
  };
  addText("div", guideType[entry.type] || "Health guide", header).className = "section-kicker";
  if (entry.type === "otc-condition") {
    const illustration = window.otcConditionIllustrations?.[entry.title];
    if (illustration) {
      const image = document.createElement("img");
      image.className = "health-condition-illustration health-entry-illustration";
      image.src = illustration.src;
      image.alt = illustration.alt;
      image.decoding = "async";
      header.append(image);
    }
  }
  addText("h1", entry.title, header);
  addText("p", entry.summary, header);
  container.append(header);

  const disclaimer = document.createElement("aside");
  disclaimer.className = "health-disclaimer";
  disclaimer.textContent = entry.type === "antibiotics"
    ? "For general education only; this guide is not a diagnosis or a prescription. Antibiotics should only be used following clinical assessment and an authorised prescription or supply pathway. Confirm the current local guideline, allergy history, age and weight, pregnancy, renal function, interactions, culture results and exact product formulation with an appropriate clinician. Never share antibiotics or use leftovers. If someone may be in immediate danger, call 999 in the UK; for urgent medical advice that is not an emergency, contact NHS 111."
    : "For general education only; this guide is not a diagnosis or a substitute for advice from your doctor or pharmacist. Follow your care plan and medicine instructions. If someone may be in immediate danger, call 999 in the UK. For urgent medical advice that is not an emergency, contact NHS 111.";
  container.append(disclaimer);

  const audience = new URLSearchParams(window.location.search).get("audience");
  if (["condition", "otc-condition"].includes(entry.type) && ["adults", "children"].includes(audience)) {
    const audienceNote = document.createElement("aside");
    audienceNote.className = "health-disclaimer";
    if (entry.type === "condition") {
      audienceNote.textContent = audience === "children"
        ? "Child and young-person guidance: This general condition guide and its medicine pathway are educational and may reflect adult treatment. They are not pediatric prescribing instructions. Assessment and treatment depend on age, development, diagnosis and weight; use current child-specific NICE/BNF guidance and consult an appropriate clinician. Never calculate a child's dose from an adult dose."
        : "Adult guidance: Treatment options and doses in this educational guide are examples, not personalised prescribing instructions. Confirm suitability, contraindications and the current adult pathway with the linked NICE/BNF sources and the person's clinician.";
    } else {
      audienceNote.textContent = audience === "children"
        ? entry.title === "Vaginal thrush"
          ? "For children and young people under 16: do not self-treat vaginal symptoms with this OTC guide. A pharmacist or clinician should assess the cause and recommend suitable care. The adult treatments below are not for under-16s."
          : "Child-specific guidance: Never use an adult dose for a child. Check current BNFC guidance and the exact product's age limits and dose for the child's age and weight. If this guide does not state a suitable child dose, ask a pharmacist or clinician rather than estimating one. Some conditions or treatments require clinical assessment and are not appropriate for self-care."
        : "Adult-specific guidance: Use adult doses only where explicitly stated and follow the exact product's dose, maximum daily amount and duration. Do not apply adult doses to children. Check contraindications, other medicines and health conditions before treatment.";
    }
    container.append(audienceNote);
  }

  const article = document.createElement("article");
  article.className = "health-entry-sections health-entry-sections--interactive";
  const audienceDoseSelector = createAudienceDoseSelector(entry.audienceDoses, entry.title, entry.type === "medicine", entry);
  if (audienceDoseSelector) article.append(audienceDoseSelector);
  const sections = entry.type === "antibiotics"
    ? entry.sections
      .map((section, index) => ({ section, index }))
      .sort((a, b) => a.section[0].localeCompare(b.section[0], "en", { sensitivity: "base" }) || a.index - b.index)
      .map(({ section }) => section)
    : entry.sections;
  const articleParts = new Map();
  const partHeadings = medicineTypes.has(entry.type)
    ? medicinePartNames
    : entry.type === "pharmacy-first"
      ? pharmacyFirstPartNames
      : entry.type === "wellness"
        ? wellnessPartNames
        : conditionPartNames;
  const orderedSections = sections.map((section, index) => ({ section, index }))
    .sort((a, b) => articlePartIndex(entry, a.section[0]) - articlePartIndex(entry, b.section[0]) || a.index - b.index);
  let indicationDoseSection = null;
  let bnfReferenceSection = null;
  orderedSections.forEach(({ section: [heading, description, url] }) => {
    const partIndex = articlePartIndex(entry, heading);
    if (!articleParts.has(partIndex)) {
      const part = document.createElement("section");
      part.className = "health-entry-part";
      addText("h2", partHeadings[partIndex] || "Further Information", part);
      articleParts.set(partIndex, part);
      article.append(part);
    }
    const section = document.createElement("details");
    section.className = "health-entry-section";
    const toggle = document.createElement("summary");
    toggle.className = "health-entry-section-toggle";
    const displayHeading = medicineTypes.has(entry.type) ? medicineSectionHeading(heading) : heading;
    addText("span", displayHeading, toggle);
    section.append(toggle);
    section.open = sectionIsSafetyCritical(entry, heading)
      || articleParts.get(partIndex).querySelectorAll(".health-entry-section").length === 0;

    const content = document.createElement("div");
    content.className = "health-entry-section-content";
    if (heading.startsWith("Step-by-step treatment")) {
      const steps = document.createElement("ol");
      const text = String(description || "");
      const numberedSteps = text.split(/(?=\d+\.\s)/).filter(Boolean);
      if (numberedSteps.length > 1 || /^\d+\.\s/.test(text)) {
        numberedSteps.forEach((step) => addText("li", step.replace(/^\d+\.\s/, ""), steps));
        content.append(steps);
      } else {
        createBulletList(description, content);
      }
      if (url) appendReference(url, content, "NICE guidance");
    } else if (medicineTypes.has(entry.type) && /mechanism of action/i.test(heading) && !url) {
      createMechanismContent(description, content);
    } else if (url) {
      appendReference(url, content, description);
    } else {
      createBulletList(description, content);
    }
    section.append(content);
    articleParts.get(partIndex).append(section);
    if (entry.type === "medicine" && heading === "Indications and usual adult doses" && entry.audienceDoses) {
      const bnfUrl = entry.sections.find(([sectionHeading]) => sectionHeading === "BNF")?.[2];
      indicationDoseSection = {
        section,
        toggle,
        content,
        adultDescription: description,
        adultUrl: url,
        childDescription: entry.audienceDoses.children.join(" ").replace(/\s*BNFC:\s*https?:\/\/\S+/g, ""),
        childUrl: bnfUrl?.replace("bnf.nice.org.uk", "bnfc.nice.org.uk"),
      };
    }
    if (entry.type === "medicine" && heading === "BNF" && entry.audienceDoses) {
      bnfReferenceSection = { toggle, content, adultDescription: description, adultUrl: url };
    }
  });
  if (indicationDoseSection || bnfReferenceSection) {
    article.addEventListener("audiencechange", ({ detail }) => {
      const isChild = detail.audience === "children";
      if (indicationDoseSection) {
        indicationDoseSection.section.open = true;
        indicationDoseSection.toggle.querySelector("span").textContent = isChild
          ? "Indications and usual child doses"
          : "Indications and usual adult doses";
        indicationDoseSection.content.replaceChildren();
        if (isChild) {
          createBulletList(indicationDoseSection.childDescription, indicationDoseSection.content);
          if (indicationDoseSection.childUrl) appendReference(indicationDoseSection.childUrl, indicationDoseSection.content, "BNFC guidance");
        } else if (indicationDoseSection.adultUrl) {
          appendReference(indicationDoseSection.adultUrl, indicationDoseSection.content, indicationDoseSection.adultDescription);
        } else {
          createBulletList(indicationDoseSection.adultDescription, indicationDoseSection.content);
        }
        indicationDoseSection.section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (bnfReferenceSection) {
        bnfReferenceSection.toggle.querySelector("span").textContent = isChild ? "BNFC" : "BNF";
        bnfReferenceSection.content.replaceChildren();
        if (isChild) {
          const bnfcUrl = bnfReferenceSection.adultUrl?.replace("bnf.nice.org.uk", "bnfc.nice.org.uk");
          if (bnfcUrl) appendReference(bnfcUrl, bnfReferenceSection.content, `BNFC: ${entry.title}`);
          else createBulletList(`BNFC: ${entry.title}`, bnfReferenceSection.content);
        } else if (bnfReferenceSection.adultUrl) {
          appendReference(bnfReferenceSection.adultUrl, bnfReferenceSection.content, bnfReferenceSection.adultDescription);
        } else {
          createBulletList(bnfReferenceSection.adultDescription, bnfReferenceSection.content);
        }
      }
    });
  }
  container.append(article);
  if (relatedGuideTitles[articleId]) {
    const related = document.createElement("section");
    related.className = "health-related-guides";
    addText("h2", "Related guides", related);
    const relatedList = document.createElement("ul");
    relatedGuideTitles[articleId].forEach((title) => {
      const relatedEntry = window.healthEntries.find((item) => item.title.toLocaleLowerCase() === title.toLocaleLowerCase());
      if (!relatedEntry) return;
      const slug = relatedEntry.title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `health-entry.html?article=${encodeURIComponent(`${relatedEntry.type}-${slug}`)}`;
      link.textContent = relatedEntry.title;
      item.append(link);
      relatedList.append(item);
    });
    if (relatedList.childElementCount) related.append(relatedList);
    if (related.childElementCount > 1) container.append(related);
  }
  if (academyLearning[articleId]) {
    const [section, label] = academyLearning[articleId];
    const academy = document.createElement("section");
    academy.className = "health-academy-learning";
    addText("h2", "Continue Learning in the Pharmacy Academy", academy);
    addText("p", "Try the related learning notes or practice case in the Academy.", academy);
    const link = document.createElement("a");
    link.href = `academy.html#${section}`;
    link.textContent = label;
    academy.append(link);
    container.append(academy);
  }
  if (entry.type === "medicine" && audienceDoseSelector) {
    const selectedAudience = ["adults", "children"].includes(audience) ? audience : "adults";
    requestAnimationFrame(() => audienceDoseSelector.querySelector(`[data-audience="${selectedAudience}"]`)?.click());
  }
  if (entry.type === "antibiotics" && audienceDoseSelector && ["adults", "children"].includes(audience)) {
    requestAnimationFrame(() => audienceDoseSelector.querySelector(`[data-audience="${audience}"]`)?.click());
  }
})();
