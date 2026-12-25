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
  const bulletItems = (text) => text
    .split(/;\s+(?=[A-Z])|(?<=[.!?])\s+(?=[A-Z])/)
    .map((item) => item.trim())
    .filter(Boolean);

  const createBulletList = (text, parent) => {
    const list = document.createElement("ul");
    bulletItems(text).forEach((item) => addText("li", item, list));
    parent.append(list);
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
  disclaimer.textContent = "For general education only; this guide is not a diagnosis or a substitute for advice from your doctor or pharmacist. Follow your care plan and medicine instructions. If someone may be in immediate danger, call 999 in the UK. For urgent medical advice that is not an emergency, contact NHS 111.";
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
  article.className = entry.type === "condition"
    ? "health-entry-sections health-entry-sections--interactive"
    : "health-entry-sections";
  entry.sections.forEach(([heading, description, url]) => {
    if (entry.type === "condition") {
      const section = document.createElement("details");
      section.className = "health-entry-section";
      const toggle = document.createElement("summary");
      toggle.className = "health-entry-section-toggle";
      addText("span", heading, toggle);
      section.append(toggle);

      const content = document.createElement("div");
      content.className = "health-entry-section-content";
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
          addText("strong", `${label}: `, item);
          item.append(document.createTextNode(explanation));
          list.append(item);
        });
      } else {
        const text = String(description || "").trim();
        const sentences = typeof Intl.Segmenter === "function"
          ? Array.from(new Intl.Segmenter("en", { granularity: "sentence" }).segment(text), ({ segment }) => segment.trim()).filter(Boolean)
          : [text];
        sentences.forEach((sentence) => addText("li", sentence, list));
      }
      content.append(list);
      section.append(content);
      article.append(section);
      return;
    }

    const section = document.createElement("section");
    if (["condition", "otc-condition"].includes(entry.type)) {
      section.className = "health-topic-accordion";
      const details = document.createElement("details");
      addText("summary", heading, details);
      section.append(details);
      const content = document.createElement("div");
      content.className = "health-topic-content";
      if (url) {
        const list = document.createElement("ul");
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = description;
        item.append(link);
        list.append(item);
        content.append(list);
      } else {
        createBulletList(description, content);
      }
      details.append(content);
    } else {
      addText("h2", heading, section);
      if (heading.startsWith("Step-by-step treatment")) {
        const steps = document.createElement("ol");
        description.split(/(?=\d+\.\s)/).filter(Boolean).forEach((step) => {
          const item = document.createElement("li");
          item.textContent = step.replace(/^\d+\.\s/, "");
          steps.append(item);
        });
        section.append(steps);
        if (url) {
          const link = document.createElement("a");
          link.href = url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "NICE guidance";
          section.append(link);
        }
      } else if (url) {
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = description;
        section.append(link);
      } else {
        addText("p", description, section);
      }
    }
    article.append(section);
  });
  container.append(article);
})();
