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
    "otc-condition": "OTC condition guide",
    "otc-medicine": "OTC medicine guide",
  };
  addText("div", guideType[entry.type] || "Health guide", header).className = "section-kicker";
  addText("h1", entry.title, header);
  addText("p", entry.summary, header);
  container.append(header);

  const disclaimer = document.createElement("aside");
  disclaimer.className = "health-disclaimer";
  disclaimer.textContent = "For general education only; this guide is not a diagnosis or a substitute for advice from your doctor or pharmacist. Follow your care plan and medicine instructions. If someone may be in immediate danger, call 999 in the UK. For urgent medical advice that is not an emergency, contact NHS 111.";
  container.append(disclaimer);

  const article = document.createElement("article");
  article.className = "health-entry-sections";
  entry.sections.forEach(([heading, description, url]) => {
    const section = document.createElement("section");
    addText("h2", heading, section);
    if (url) {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = description;
      section.append(link);
    } else {
      addText("p", description, section);
    }
    article.append(section);
  });
  container.append(article);
})();
