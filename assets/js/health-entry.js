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

  const createAudienceDoseSelector = (doseOptions, title, hideDosePanels = false) => {
    if (!doseOptions) return null;
    const selector = document.createElement("section");
    selector.className = "antibiotic-audience-doses";
    const controls = document.createElement("div");
    controls.className = "antibiotic-audience-controls";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", `${title} dosage audience`);
    const panels = {};

    ["adults", "children"].forEach((audience, index) => {
      const label = !hideDosePanels
        ? audience === "adults" ? "Adults" : "Children"
        : audience === "adults" ? "For Adults" : "For Children";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn-primary antibiotic-audience-button";
      button.textContent = label;
      button.setAttribute("aria-pressed", String(index === 0));
      button.dataset.audience = audience;
      if (!hideDosePanels) {
        const panel = document.createElement("div");
        panel.className = "antibiotic-audience-panel";
        panel.hidden = index !== 0;
        addText("h2", `${label} dosage and duration`, panel);
        createBulletList(doseOptions[audience], panel);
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
          : "Child-specific guidance: Never use an adult dose for a child. Check the exact product's age limits and dose for the child's age and weight. If this guide does not state a suitable child dose, ask a pharmacist or clinician rather than estimating one. Some conditions or treatments require clinical assessment and are not appropriate for self-care."
        : "Adult-specific guidance: Use adult doses only where explicitly stated and follow the exact product's dose, maximum daily amount and duration. Do not apply adult doses to children. Check contraindications, other medicines and health conditions before treatment.";
    }
    container.append(audienceNote);
  }

  const article = document.createElement("article");
  article.className = "health-entry-sections health-entry-sections--interactive";
  const audienceDoseSelector = createAudienceDoseSelector(entry.audienceDoses, entry.title, entry.type === "medicine");
  if (audienceDoseSelector) article.append(audienceDoseSelector);
  const sections = entry.type === "antibiotics"
    ? entry.sections
      .map((section, index) => ({ section, index }))
      .sort((a, b) => a.section[0].localeCompare(b.section[0], "en", { sensitivity: "base" }) || a.index - b.index)
      .map(({ section }) => section)
    : entry.sections;
  let indicationDoseSection = null;
  let bnfReferenceSection = null;
  sections.forEach(([heading, description, url]) => {
    const section = document.createElement("details");
    section.className = "health-entry-section";
    const toggle = document.createElement("summary");
    toggle.className = "health-entry-section-toggle";
    addText("span", heading, toggle);
    section.append(toggle);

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
    } else if (url) {
      appendReference(url, content, description);
    } else {
      createBulletList(description, content);
    }
    section.append(content);
    article.append(section);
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
  if (entry.type === "medicine" && audienceDoseSelector) {
    const selectedAudience = ["adults", "children"].includes(audience) ? audience : "adults";
    requestAnimationFrame(() => audienceDoseSelector.querySelector(`[data-audience="${selectedAudience}"]`)?.click());
  }
})();
