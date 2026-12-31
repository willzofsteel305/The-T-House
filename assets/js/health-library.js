(() => {
  const searchInput = document.getElementById("health-search");
  const filterInput = document.getElementById("health-filter");
  const medicineCategoryInput = document.getElementById("medicine-category-filter");
  const conditionCategoryInput = document.getElementById("condition-category-filter");
  const medicineAlphabet = document.getElementById("medicine-alphabet");
  const glossaryAlphabet = document.getElementById("glossary-alphabet");
  const clearButton = document.getElementById("clear-search");
  const count = document.getElementById("health-result-count");
  const emptyResults = document.getElementById("health-empty-results");
  const audienceDialog = document.getElementById("otc-audience-dialog");
  const audienceTitle = document.getElementById("otc-audience-title");
  const audienceNote = document.getElementById("otc-audience-note");
  const adultAudienceButton = document.getElementById("otc-audience-adults");
  const childAudienceButton = document.getElementById("otc-audience-children");
  const closeAudienceButton = document.getElementById("otc-audience-close");
  const groups = {
    condition: document.getElementById("condition-results"),
    "pharmacy-first": document.getElementById("pharmacy-first-results"),
    antibiotics: document.getElementById("antibiotics-results"),
    "otc-condition": document.getElementById("otc-condition-results"),
    medicine: document.getElementById("medicine-results"),
    "otc-medicine": document.getElementById("otc-medicine-results"),
    wellness: document.getElementById("wellness-results"),
    "pharmacy-topic": document.getElementById("pharmacy-topic-results"),
    glossary: document.getElementById("glossary-results"),
  };
  const medicineCategories = [
    "CATEGORY 1: CARDIOVASCULAR MEDICINES",
    "CATEGORY 2: DIABETES AND ENDOCRINE MEDICINES",
    "CATEGORY 3: MENTAL HEALTH AND NEUROLOGICAL MEDICINES",
    "CATEGORY 4: RESPIRATORY MEDICINES",
    "CATEGORY 5: GASTROINTESTINAL MEDICINES",
    "CATEGORY 6: MUSCULOSKELETAL SYSTEM MEDICINES",
    "CATEGORY 7: LIVER MEDICINES",
    "CATEGORY 8: KIDNEY MEDICINES",
    "CATEGORY 9: SKIN MEDICINES",
  ];

  if (!searchInput || !filterInput || !medicineCategoryInput || !conditionCategoryInput || !medicineAlphabet || !glossaryAlphabet || !clearButton || !count || !emptyResults || !audienceDialog || !audienceTitle || !adultAudienceButton || !childAudienceButton || !closeAudienceButton || Object.values(groups).some((group) => !group) || !Array.isArray(window.healthEntries)) return;
  const pharmacyTopics = [
    ["How Medicines Work", "A guide to how medicines produce intended effects and why responses can vary."],
    ["Understanding Prescriptions", "A guide to common prescription information and when to ask a pharmacist or prescriber for clarification."],
    ["Generic vs Branded Medicines", "A guide to generic and branded medicines, without assuming that every product is interchangeable."],
    ["Understanding Medicine Labels", "A guide to common label information and safe medicine use."],
    ["Medicine Safety", "A guide to practical principles for using and storing medicines safely."],
    ["Drug Interactions Explained", "A guide to how medicines, foods and other substances can affect one another."],
    ["Understanding Side Effects", "A guide to unwanted effects and why suspected reactions may need professional review."],
    ["How Medicines Are Developed", "A guide to the stages involved in medicine research, evaluation and ongoing safety monitoring."],
    ["What Pharmacists Do", "A guide to the different roles pharmacists have in supporting patients and healthcare teams."],
  ].map(([title, summary]) => ({
    type: "pharmacy-topic",
    title,
    summary,
    keywords: "understanding pharmacy fundamentals planned topic",
    sections: [],
  }));
  const glossaryTerms = [
    ["Adverse effect", "An unwanted effect that happens after using a medicine. It may be mild or serious, and not every effect is caused by the medicine.", "In pharmacology, an adverse effect is an unintended response to a medicine used at a usual dose; assessment considers timing, dose, other causes and clinical significance.", "medicine-ramipril"],
    ["Bioavailability", "The proportion of a medicine dose that reaches the bloodstream in a form the body can use.", "Bioavailability describes the rate and extent to which an active ingredient is absorbed and becomes available at its site of action; oral bioavailability can be reduced by incomplete absorption or first-pass metabolism.", "medicine-omeprazole"],
    ["Contraindication", "A situation or health factor in which a particular medicine or treatment should not be used, because it may cause harm.", "Contraindications can be absolute or relative and are interpreted alongside the product information, indication, alternatives and an individual's clinical circumstances.", "medicine-ramipril"],
    ["Drug interaction", "A change in how a medicine works or affects the body when it is used with another medicine, food or substance.", "Interactions may alter absorption, distribution, metabolism or elimination, or produce additive, opposing or otherwise clinically significant effects.", "medicine-omeprazole"],
    ["Half-life", "The time taken for the amount of a medicine in the body to fall by about half.", "The elimination half-life is the time for plasma concentration to decrease by 50% during the elimination phase; it can inform dosing intervals and time to steady state, but does not alone determine duration of action.", "medicine-salbutamol"],
    ["Indication", "The condition or reason for which a medicine or treatment is used.", "An indication defines the clinical purpose for treatment and may be limited by evidence, authorisation, guidelines or patient-specific factors.", "medicine-amlodipine"],
    ["Metabolism", "The chemical processing of a medicine by the body, often involving the liver.", "Drug metabolism converts compounds into metabolites through enzymatic processes; it may inactivate a medicine, activate a prodrug or produce metabolites with activity.", "medicine-atorvastatin"],
    ["Monitoring", "Checks used to assess whether a treatment is working and whether it is causing problems.", "Monitoring can include clinical review, laboratory tests or other measurements, selected according to the treatment's benefits, risks and current guidance.", "medicine-ramipril"],
    ["Pharmacodynamics", "What a medicine does to the body, including its effects and how it produces them.", "Pharmacodynamics studies the biochemical and physiological effects of medicines and their mechanisms of action, including relationships between concentration and response.", "medicine-salbutamol"],
    ["Pharmacokinetics", "How the body absorbs, distributes, changes and removes a medicine.", "Pharmacokinetics describes absorption, distribution, metabolism and excretion (ADME), and how these processes influence medicine concentration over time.", "medicine-omeprazole"],
  ].map(([title, plain, advanced, relatedArticle]) => ({
    type: "glossary",
    title,
    summary: plain,
    keywords: `${title} health medicine pharmacy terminology`,
    sections: [
      ["Plain-English explanation", plain],
      ["Explore the Science", advanced],
      ["Related learning", `Open the related medicine guide for ${relatedArticle.replace(/^medicine-/, "").replace(/-/g, " ")}.`, `health-entry.html?article=${relatedArticle}`],
    ],
  }));
  const entries = [...window.healthEntries, ...pharmacyTopics, ...glossaryTerms];
  const duplicateTitles = new Map();
  entries.forEach((entry) => {
    const key = entry.title.toLocaleLowerCase();
    duplicateTitles.set(key, (duplicateTitles.get(key) || 0) + 1);
  });
  let medicineLetter = "all";
  let glossaryLetter = "all";
  const initialQuery = new URLSearchParams(window.location.search).get("q");
  if (initialQuery) searchInput.value = initialQuery;

  function textElement(tagName, text) {
    const element = document.createElement(tagName);
    element.textContent = text;
    return element;
  }

  function displayTitle(entry) {
    if ((duplicateTitles.get(entry.title.toLocaleLowerCase()) || 0) < 2) return entry.title;
    if (entry.type === "pharmacy-first") return `Pharmacy First pathway: ${entry.title}`;
    if (entry.type === "otc-condition") return `Self-care guide: ${entry.title}`;
    if (entry.type === "condition") return `Condition guide: ${entry.title}`;
    return entry.title;
  }

  function bulletItems(text) {
    const value = String(text || "").trim();
    if (typeof Intl.Segmenter === "function") {
      return Array.from(new Intl.Segmenter("en", { granularity: "sentence" }).segment(value), ({ segment }) => segment.trim())
        .flatMap((sentence) => sentence.split(/;\s+(?=[A-Z])/))
        .filter(Boolean);
    }
    return value.split(/;\s+(?=[A-Z])|(?<=[.!?])\s+(?=[A-Z])/).map((item) => item.trim()).filter(Boolean);
  }

  function createSectionContent(heading, description, url, parent) {
    if (heading.startsWith("Step-by-step treatment")) {
      const steps = document.createElement("ol");
      const text = String(description || "");
      const numberedSteps = text.split(/(?=\d+\.\s)/).filter(Boolean);
      if (numberedSteps.length > 1 || /^\d+\.\s/.test(text)) {
        numberedSteps.forEach((step) => steps.append(textElement("li", step.replace(/^\d+\.\s/, ""))));
        parent.append(steps);
      } else {
        const list = document.createElement("ul");
        bulletItems(text).forEach((item) => list.append(textElement("li", item)));
        parent.append(list);
      }
      if (url) {
        const list = document.createElement("ul");
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "NICE guidance";
        item.append(link);
        list.append(item);
        parent.append(list);
      }
      return;
    }

    const list = document.createElement("ul");
    if (url) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = description;
      item.append(link);
      list.append(item);
    } else if (Array.isArray(description)) {
      description.forEach(([label, explanation]) => {
        const item = document.createElement("li");
        item.append(textElement("strong", `${label}: `));
        item.append(document.createTextNode(explanation));
        list.append(item);
      });
    } else {
      bulletItems(description).forEach((item) => list.append(textElement("li", item)));
    }
    parent.append(list);
  }

  function createAudienceDoseSelector(entry) {
    if (!entry.audienceDoses) return null;
    const selector = document.createElement("section");
    selector.className = "antibiotic-audience-doses";
    const controls = document.createElement("div");
    controls.className = "antibiotic-audience-controls";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", `${entry.title} dosage audience`);
    const panels = {};
    const showDosePanels = entry.type !== "medicine";

    ["adults", "children"].forEach((audience, index) => {
      const label = entry.type === "medicine"
        ? audience === "adults" ? "For Adults" : "For Children"
        : audience === "adults" ? "Adults" : "Children";
      const button = textElement("button", label);
      button.type = "button";
      button.className = "btn-primary antibiotic-audience-button";
      button.setAttribute("aria-pressed", String(index === 0));
      if (showDosePanels) {
        const panel = document.createElement("div");
        panel.className = "antibiotic-audience-panel";
        panel.hidden = index !== 0;
        panel.append(textElement("h3", `${label} dosage and duration`));
        const list = document.createElement("ul");
        entry.audienceDoses[audience].forEach((dose) => list.append(textElement("li", dose)));
        panel.append(list);
        panels[audience] = panel;
        selector.append(panel);
      }
      button.addEventListener("click", () => {
        ["adults", "children"].forEach((panelAudience) => {
          const selected = panelAudience === audience;
          if (panels[panelAudience]) panels[panelAudience].hidden = !selected;
          controls.querySelector(`[data-audience="${panelAudience}"]`)?.setAttribute("aria-pressed", String(selected));
        });
        selector.dispatchEvent(new CustomEvent("audiencechange", { bubbles: true, detail: { audience } }));
      });
      button.dataset.audience = audience;
      controls.append(button);
    });

    selector.prepend(controls);
    return selector;
  }

  function entryId(entry) {
    const slug = entry.title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return `${entry.type}-${slug}`;
  }

  function medicineCategory(entry) {
    if (entry.type !== "medicine") return "";
    const categoryIndex = medicineCategories.indexOf(entry.category);
    return ["cardiovascular", "diabetes-endocrine", "mental-neurology", "respiratory", "gastrointestinal", "musculoskeletal", "liver", "kidney", "dermatology"][categoryIndex] || "";
  }

  function conditionCategories(entry) {
    if (!["condition", "otc-condition"].includes(entry.type)) return [];
    const text = `${entry.title} ${entry.summary} ${entry.keywords}`.toLocaleLowerCase();
    const categories = [];
    if (entry.type === "otc-condition") categories.push("everyday");
    if (entry.type === "condition" || /irritable bowel|psoriasis|eczema|low back pain|migraine/.test(text)) categories.push("long-term");
    if (/common cold|sore throat|bacterial conjunctivitis|oral thrush|gingivitis|impetigo|ringworm|scabies|threadworm|vaginal thrush|cold sores|acute otitis media|sinusitis/.test(text)) categories.push("infectious");
    if (/anxiety|depression/.test(text)) categories.push("mental-health");
    if (/eczema|dermatitis|warts|verrucas|fungal skin|ringworm|impetigo|corns|scabies|psoriasis|cold sores|bites and stings/.test(text)) categories.push("skin");
    if (/asthma|copd|cough|common cold|rhinitis|hay fever|sore throat/.test(text)) categories.push("respiratory");
    if (/hypertension|high blood pressure/.test(text)) categories.push("cardiovascular");
    return categories;
  }

  function addLetterButtons(container, entriesForLetters, onSelect) {
    const letters = new Set(entriesForLetters.map(({ title }) => title.trim().charAt(0).toLocaleUpperCase()));
    const options = [["all", "All"], ...Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ", (letter) => [letter, letter])];
    options.forEach(([value, label]) => {
      const button = textElement("button", label);
      button.type = "button";
      button.className = "medicine-letter-button";
      button.dataset.letter = value;
      button.setAttribute("aria-pressed", "false");
      button.disabled = value !== "all" && !letters.has(value);
      button.addEventListener("click", () => onSelect(value));
      container.append(button);
    });
  }

  function updateLetterButtons(container, selectedLetter) {
    container.querySelectorAll("button[data-letter]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.letter === selectedLetter));
    });
  }

  function openAudienceDialog(entry) {
    audienceTitle.textContent = entry.title;
    audienceNote.textContent = entry.type === "medicine"
      ? "Choose an audience to open this medicine guide at its adult or child dose information. Use the linked BNF or BNFC guidance and exact product information."
      : entry.type === "antibiotics"
        ? "Choose an audience to open this antibiotic guide at the relevant dose and duration heading. These educational examples are not prescribing instructions; check current local guidance and the exact prescription."
      : entry.type === "condition"
        ? "Choose an age group to open the full guide. Treatment pathways may vary by age; the child guide includes a reminder to use age-appropriate clinical guidance."
        : "Choose the age group to open the full condition guide. Child doses depend on age, weight and product; never use an adult dose for a child.";
    audienceDialog.dataset.entryIndex = entries.indexOf(entry);
    if (audienceDialog.showModal) audienceDialog.showModal();
    else audienceDialog.setAttribute("open", "");
  }

  function openGuideForAudience(audience) {
    const entry = entries[Number(audienceDialog.dataset.entryIndex)];
    if (!entry || !["condition", "otc-condition", "medicine", "antibiotics"].includes(entry.type)) return;
    const article = entryId(entry);
    window.location.href = `health-entry.html?article=${encodeURIComponent(article)}&audience=${audience}`;
  }

  adultAudienceButton.addEventListener("click", () => openGuideForAudience("adults"));
  childAudienceButton.addEventListener("click", () => openGuideForAudience("children"));
  closeAudienceButton.addEventListener("click", () => audienceDialog.close());
  audienceDialog.addEventListener("click", (event) => {
    if (event.target === audienceDialog) audienceDialog.close();
  });

  function createCard(entry, entryIndex) {
    const article = document.createElement("article");
    article.className = "health-card";
    article.dataset.entryIndex = entryIndex;
    article.id = entryId(entry);

    if (["condition", "otc-condition"].includes(entry.type) || (["medicine", "antibiotics"].includes(entry.type) && entry.audienceDoses)) {
      const chooseButton = document.createElement("button");
      chooseButton.type = "button";
      chooseButton.className = "health-condition-select";
      if (entry.type === "otc-condition") {
        const illustration = window.otcConditionIllustrations?.[entry.title];
        if (illustration) {
          const image = document.createElement("img");
          image.className = "health-condition-illustration";
          image.src = illustration.src;
          image.alt = illustration.alt;
          image.loading = "lazy";
          image.decoding = "async";
          chooseButton.append(image);
        }
      }
      chooseButton.append(textElement("span", displayTitle(entry)));
      chooseButton.append(textElement("small", entry.summary));
      chooseButton.addEventListener("click", () => openAudienceDialog(entry));
      article.append(chooseButton);
      return article;
    }

    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.append(textElement("span", displayTitle(entry)));
    summary.append(textElement("small", entry.summary));
    details.append(summary);

    const content = document.createElement("div");
    content.className = "health-card-content";
    if (entry.type === "pharmacy-topic") {
      content.append(textElement("p", "This topic is planned and has not yet been written or clinically reviewed."));
      const link = document.createElement("a");
      link.href = "contact.html";
      link.textContent = "Suggest a topic";
      content.append(link);
      details.append(content);
      article.append(details);
      return article;
    }
    const audienceDoseSelector = createAudienceDoseSelector(entry);
    if (audienceDoseSelector) content.append(audienceDoseSelector);
    const sections = entry.type === "antibiotics"
      ? entry.sections
        .map((section, index) => ({ section, index }))
        .sort((a, b) => a.section[0].localeCompare(b.section[0], "en", { sensitivity: "base" }) || a.index - b.index)
        .map(({ section }) => section)
      : entry.sections;
    let indicationDoseSection = null;
    let bnfReferenceSection = null;
    sections.forEach(([heading, description, url]) => {
      const section = document.createElement("section");
      section.className = "health-topic-accordion";
      const sectionDetails = document.createElement("details");
      sectionDetails.append(textElement("summary", heading));
      const sectionContent = document.createElement("div");
      sectionContent.className = "health-topic-content";
      createSectionContent(heading, description, url, sectionContent);
      sectionDetails.append(sectionContent);
      section.append(sectionDetails);
      content.append(section);
      if (entry.type === "medicine" && heading === "Indications and usual adult doses" && entry.audienceDoses) {
        const bnfUrl = entry.sections.find(([sectionHeading]) => sectionHeading === "BNF")?.[2];
        indicationDoseSection = {
          sectionDetails,
          sectionContent,
          adultDescription: description,
          adultUrl: url,
          childDescription: entry.audienceDoses.children.join(" ").replace(/\s*BNFC:\s*https?:\/\/\S+/g, ""),
          childUrl: bnfUrl?.replace("bnf.nice.org.uk", "bnfc.nice.org.uk"),
        };
      }
      if (entry.type === "medicine" && heading === "BNF" && entry.audienceDoses) {
        bnfReferenceSection = { sectionDetails, sectionContent, adultDescription: description, adultUrl: url };
      }
    });
    if (indicationDoseSection || bnfReferenceSection) {
      content.addEventListener("audiencechange", ({ detail }) => {
        const isChild = detail.audience === "children";
        if (indicationDoseSection) {
          indicationDoseSection.sectionDetails.open = true;
          indicationDoseSection.sectionDetails.querySelector("summary").textContent = isChild
            ? "Indications and usual child doses"
            : "Indications and usual adult doses";
          indicationDoseSection.sectionContent.replaceChildren();
          createSectionContent(
            isChild ? "Indications and usual child doses" : "Indications and usual adult doses",
            isChild ? indicationDoseSection.childDescription : indicationDoseSection.adultDescription,
            isChild ? null : indicationDoseSection.adultUrl,
            indicationDoseSection.sectionContent,
          );
          indicationDoseSection.sectionDetails.scrollIntoView({ behavior: "smooth", block: "start" });
          if (isChild && indicationDoseSection.childUrl) {
            const referenceList = document.createElement("ul");
            const referenceItem = document.createElement("li");
            const referenceLink = document.createElement("a");
            referenceLink.href = indicationDoseSection.childUrl;
            referenceLink.target = "_blank";
            referenceLink.rel = "noopener noreferrer";
            referenceLink.textContent = "BNFC guidance";
            referenceItem.append(referenceLink);
            referenceList.append(referenceItem);
            indicationDoseSection.sectionContent.append(referenceList);
          }
        }
        if (bnfReferenceSection) {
          bnfReferenceSection.sectionDetails.querySelector("summary").textContent = isChild ? "BNFC" : "BNF";
          bnfReferenceSection.sectionContent.replaceChildren();
          createSectionContent(
            isChild ? "BNFC" : "BNF",
            isChild ? `BNFC: ${entry.title}` : bnfReferenceSection.adultDescription,
            isChild ? bnfReferenceSection.adultUrl?.replace("bnf.nice.org.uk", "bnfc.nice.org.uk") : bnfReferenceSection.adultUrl,
            bnfReferenceSection.sectionContent,
          );
        }
      });
    }

    details.append(content);
    article.append(details);
    return article;
  }

  Object.entries(groups).forEach(([type, group]) => {
    const sortedEntries = entries
      .map((entry, index) => ({ entry, index }))
      .filter(({ entry }) => entry.type === type)
      .sort((a, b) => {
        if (type === "medicine") {
          const categoryDifference = medicineCategories.indexOf(a.entry.category) - medicineCategories.indexOf(b.entry.category);
          if (categoryDifference !== 0) return categoryDifference;
        }
        return a.entry.title.localeCompare(b.entry.title, "en", { sensitivity: "base" }) || a.index - b.index;
      });
    if (type === "medicine") {
      const categoryGroups = new Map();
      sortedEntries.forEach(({ entry, index }) => {
        const category = medicineCategories.includes(entry.category) ? entry.category : "Other POM medicine guides";
        if (!categoryGroups.has(category)) {
          const categorySection = document.createElement("section");
          categorySection.className = "pom-medicine-category";
          const heading = textElement("h3", category);
          heading.className = "pom-medicine-category-heading";
          const categoryGrid = document.createElement("div");
          categoryGrid.className = "health-card-grid pom-medicine-category-grid";
          categorySection.append(heading, categoryGrid);
          group.append(categorySection);
          categoryGroups.set(category, categoryGrid);
        }
        categoryGroups.get(category).append(createCard(entry, index));
      });
    } else {
      sortedEntries.forEach(({ entry, index }) => group.append(createCard(entry, index)));
    }
  });

  addLetterButtons(medicineAlphabet, entries.filter(({ type }) => ["medicine", "otc-medicine", "antibiotics"].includes(type)), (letter) => {
    medicineLetter = letter;
    filterInput.value = "medicines-a-z";
    updateLetterButtons(medicineAlphabet, medicineLetter);
    filterEntries();
  });
  addLetterButtons(glossaryAlphabet, glossaryTerms, (letter) => {
    glossaryLetter = letter;
    filterInput.value = "glossary";
    updateLetterButtons(glossaryAlphabet, glossaryLetter);
    filterEntries();
  });
  updateLetterButtons(medicineAlphabet, medicineLetter);
  updateLetterButtons(glossaryAlphabet, glossaryLetter);

  function filterEntries() {
    const queryTerms = searchInput.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const selectedType = filterInput.value;
    const visibleEntries = new Set();

    Object.entries(groups).forEach(([type, group]) => {
      let groupCount = 0;
      Array.from(group.querySelectorAll(".health-card")).forEach((card) => {
        const entry = entries[Number(card.dataset.entryIndex)];
        const categoryLabel = medicineCategories.includes(entry.category) ? entry.category : "";
        const searchableText = [
          entry.title,
          entry.summary,
          entry.keywords,
          entry.category,
          categoryLabel,
          ...entry.sections.flatMap(([heading, description]) => [heading, description]),
        ].join(" ").toLocaleLowerCase();
        const matchesQuery = queryTerms.every((term) => searchableText.includes(term));
        const entryCategory = {
          medicine: "medicines-a-z",
          "otc-medicine": "medicines-a-z",
          antibiotics: "medicines-a-z",
          condition: "health-conditions",
          "otc-condition": "health-conditions",
          "pharmacy-first": "pharmacy-first",
          wellness: "self-care",
          "pharmacy-topic": "understanding-pharmacy",
          glossary: "glossary",
        }[entry.type];
        const matchesCategory = selectedType === "all" || entryCategory === selectedType;
        const matchesLetter = entryCategory !== "medicines-a-z" || medicineLetter === "all" || entry.title.trim().charAt(0).toLocaleUpperCase() === medicineLetter;
        const matchesGlossaryLetter = entry.type !== "glossary" || glossaryLetter === "all" || entry.title.trim().charAt(0).toLocaleUpperCase() === glossaryLetter;
        const matchesMedicineCategory = medicineCategoryInput.value === "all"
          || (entry.type === "medicine" && medicineCategory(entry) === medicineCategoryInput.value);
        const matchesConditionCategory = conditionCategoryInput.value === "all"
          || conditionCategories(entry).includes(conditionCategoryInput.value);
        const isVisible = matchesCategory && matchesQuery && matchesLetter && matchesGlossaryLetter && matchesMedicineCategory && matchesConditionCategory;
        card.hidden = !isVisible;
        if (isVisible) {
          groupCount += 1;
          visibleEntries.add(`${entry.type}:${entry.title}`);
        }
      });
      group.querySelectorAll(".pom-medicine-category").forEach((category) => {
        category.hidden = !category.querySelector(".health-card:not([hidden])");
      });
      const healthGroup = group.closest(".health-group");
      if (healthGroup) healthGroup.hidden = groupCount === 0;
      else group.closest(".library-category").hidden = groupCount === 0;
    });

    document.querySelectorAll(".health-group").forEach((healthGroup) => {
      if (healthGroup.querySelectorAll(".health-card").length) healthGroup.hidden = !healthGroup.querySelector(".health-card:not([hidden])");
    });
    document.querySelectorAll(".library-category").forEach((category) => {
      category.hidden = !category.querySelector(".health-card:not([hidden])");
    });
    const visibleCount = visibleEntries.size;
    emptyResults.hidden = visibleCount > 0;
    count.textContent = queryTerms.length || selectedType !== "all" || medicineLetter !== "all" || glossaryLetter !== "all" || medicineCategoryInput.value !== "all"
      ? `${visibleCount} ${visibleCount === 1 ? "result" : "results"}`
      : `${visibleCount} articles`;
  }

  searchInput.addEventListener("input", filterEntries);
  filterInput.addEventListener("change", filterEntries);
  medicineCategoryInput.addEventListener("change", () => {
    if (medicineCategoryInput.value !== "all") filterInput.value = "medicines-a-z";
    filterEntries();
  });
  conditionCategoryInput.addEventListener("change", () => {
    if (conditionCategoryInput.value !== "all") filterInput.value = "health-conditions";
    filterEntries();
  });
  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    filterInput.value = "all";
    medicineCategoryInput.value = "all";
    conditionCategoryInput.value = "all";
    medicineLetter = "all";
    glossaryLetter = "all";
    updateLetterButtons(medicineAlphabet, medicineLetter);
    updateLetterButtons(glossaryAlphabet, glossaryLetter);
    filterEntries();
    searchInput.focus();
  });
  filterEntries();
})();
