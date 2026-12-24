(() => {
  const searchInput = document.getElementById("health-search");
  const filterInput = document.getElementById("health-filter");
  const clearButton = document.getElementById("clear-search");
  const count = document.getElementById("health-result-count");
  const groups = {
    condition: document.getElementById("condition-results"),
    "otc-condition-adults": document.getElementById("otc-condition-adult-results"),
    "otc-condition-children": document.getElementById("otc-condition-child-results"),
    medicine: document.getElementById("medicine-results"),
    "otc-medicine": document.getElementById("otc-medicine-results"),
    wellness: document.getElementById("wellness-results"),
  };

  if (!searchInput || !filterInput || !clearButton || !count || !groups["otc-condition-adults"] || !groups["otc-condition-children"] || !groups["otc-medicine"] || !Array.isArray(window.healthEntries)) return;
  const entries = window.healthEntries;
  const initialQuery = new URLSearchParams(window.location.search).get("q");
  if (initialQuery) searchInput.value = initialQuery;

  function textElement(tagName, text) {
    const element = document.createElement(tagName);
    element.textContent = text;
    return element;
  }

  function entryId(entry) {
    const slug = entry.title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return `${entry.type}-${slug}`;
  }

  function createCard(entry, entryIndex, audience) {
    const article = document.createElement("article");
    article.className = "health-card";
    article.dataset.entryIndex = entryIndex;
    article.id = audience ? `${entryId(entry)}-${audience}` : entryId(entry);

    const guideLink = document.createElement("a");
    guideLink.className = "health-full-guide";
    const guideAudience = audience ? `&audience=${audience}` : "";
    guideLink.href = `health-entry.html?article=${encodeURIComponent(entryId(entry))}${guideAudience}`;
    guideLink.textContent = "Open full guide";

    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.append(textElement("span", entry.title));
    summary.append(textElement("small", entry.summary));
    details.append(summary);

    const content = document.createElement("div");
    content.className = "health-card-content";
    if (audience) {
      const section = document.createElement("section");
      section.append(textElement("h3", "Age-specific dose safety"));
      section.append(textElement("p", audience === "children"
        ? "Never use an adult dose for a child. Check the exact product's age limits and dose for the child's age and weight. If no child dose is stated, ask a pharmacist or clinician rather than estimating one."
        : "Use adult doses only where explicitly stated. Follow the exact product's dose, maximum daily amount and duration; do not apply adult doses to children."));
      content.append(section);
    }
    entry.sections.forEach(([heading, description, url]) => {
      const section = document.createElement("section");
      section.append(textElement("h3", heading));
      if (url) {
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = description;
        section.append(link);
      } else {
        section.append(textElement("p", description));
      }
      content.append(section);
    });

    details.append(content);
    article.append(details);
    article.append(guideLink);
    return article;
  }

  Object.entries(groups).forEach(([groupKey, group]) => {
    const type = groupKey.startsWith("otc-condition-") ? "otc-condition" : groupKey;
    const audience = groupKey === "otc-condition-adults"
      ? "adults"
      : groupKey === "otc-condition-children" ? "children" : null;
    const sortedEntries = entries
      .map((entry, index) => ({ entry, index }))
      .filter(({ entry }) => entry.type === type)
      .sort((a, b) => a.entry.title.localeCompare(b.entry.title, "en", { sensitivity: "base" }) || a.index - b.index);
    sortedEntries.forEach(({ entry, index }) => group.append(createCard(entry, index, audience)));
  });

  function filterEntries() {
    const queryTerms = searchInput.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const selectedType = filterInput.value;
    const visibleEntries = new Set();

    Object.entries(groups).forEach(([groupKey, group]) => {
      const type = groupKey.startsWith("otc-condition-") ? "otc-condition" : groupKey;
      let groupCount = 0;
      Array.from(group.children).forEach((card) => {
        const entry = entries[Number(card.dataset.entryIndex)];
        const searchableText = [
          entry.title,
          entry.summary,
          entry.keywords,
          ...entry.sections.flatMap(([heading, description]) => [heading, description]),
        ].join(" ").toLocaleLowerCase();
        const matchesQuery = queryTerms.every((term) => searchableText.includes(term));
        const matchesType = selectedType === "all"
          || (selectedType === "condition" && ["condition", "otc-condition"].includes(entry.type))
          || entry.type === selectedType;
        const isVisible = matchesType && matchesQuery;
        card.hidden = !isVisible;
        if (isVisible) {
          groupCount += 1;
          visibleEntries.add(`${entry.type}:${entry.title}`);
        }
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
