(() => {
  const searchInput = document.getElementById("health-search");
  const filterInput = document.getElementById("health-filter");
  const clearButton = document.getElementById("clear-search");
  const count = document.getElementById("health-result-count");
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

  if (!searchInput || !filterInput || !clearButton || !count || !audienceDialog || !audienceTitle || !adultAudienceButton || !childAudienceButton || !closeAudienceButton || !groups["pharmacy-first"] || !groups.antibiotics || !groups["otc-condition"] || !groups["otc-medicine"] || !Array.isArray(window.healthEntries)) return;
  const entries = window.healthEntries;
  const initialQuery = new URLSearchParams(window.location.search).get("q");
  if (initialQuery) searchInput.value = initialQuery;

  function textElement(tagName, text) {
    const element = document.createElement(tagName);
    element.textContent = text;
    return element;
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

  function openAudienceDialog(entry) {
    audienceTitle.textContent = entry.title;
    audienceNote.textContent = entry.type === "medicine"
      ? "Choose an audience to open this medicine guide at its adult or child dose information. Use the linked BNF or BNFC guidance and exact product information."
      : entry.type === "condition"
        ? "Choose an age group to open the full guide. Treatment pathways may vary by age; the child guide includes a reminder to use age-appropriate clinical guidance."
        : "Choose the age group to open the full condition guide. Child doses depend on age, weight and product; never use an adult dose for a child.";
    audienceDialog.dataset.entryIndex = entries.indexOf(entry);
    if (audienceDialog.showModal) audienceDialog.showModal();
    else audienceDialog.setAttribute("open", "");
  }

  function openGuideForAudience(audience) {
    const entry = entries[Number(audienceDialog.dataset.entryIndex)];
    if (!entry || !["condition", "otc-condition", "medicine"].includes(entry.type)) return;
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

    if (["condition", "otc-condition"].includes(entry.type) || (entry.type === "medicine" && entry.audienceDoses)) {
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
      chooseButton.append(textElement("span", entry.title));
      chooseButton.append(textElement("small", entry.summary));
      chooseButton.addEventListener("click", () => openAudienceDialog(entry));
      article.append(chooseButton);
      return article;
    }

    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.append(textElement("span", entry.title));
    summary.append(textElement("small", entry.summary));
    details.append(summary);

    const content = document.createElement("div");
    content.className = "health-card-content";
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

  function filterEntries() {
    const queryTerms = searchInput.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const selectedType = filterInput.value;
    const visibleEntries = new Set();

    Object.entries(groups).forEach(([type, group]) => {
      let groupCount = 0;
      Array.from(group.querySelectorAll(".health-card")).forEach((card) => {
        const entry = entries[Number(card.dataset.entryIndex)];
        const searchableText = [
          entry.title,
          entry.summary,
          entry.keywords,
          ...entry.sections.flatMap(([heading, description]) => [heading, description]),
        ].join(" ").toLocaleLowerCase();
        const matchesQuery = queryTerms.every((term) => searchableText.includes(term));
        const matchesType = selectedType === "all"
          || (selectedType === "condition" && entry.type === "condition")
          || entry.type === selectedType;
        const isVisible = matchesType && matchesQuery;
        card.hidden = !isVisible;
        if (isVisible) {
          groupCount += 1;
          visibleEntries.add(`${entry.type}:${entry.title}`);
        }
      });
      group.querySelectorAll(".pom-medicine-category").forEach((category) => {
        category.hidden = !category.querySelector(".health-card:not([hidden])");
      });
      group.closest(".health-group").hidden = groupCount === 0;
    });

    const visibleCount = visibleEntries.size;
    count.textContent = queryTerms.length || selectedType !== "all"
      ? `${visibleCount} ${visibleCount === 1 ? "result" : "results"}`
      : `${visibleCount} articles`;
  }

  searchInput.addEventListener("input", filterEntries);
  filterInput.addEventListener("change", filterEntries);
  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    filterInput.value = "all";
    filterEntries();
    searchInput.focus();
  });
  filterEntries();
})();
