(() => {
  const byId = (id) => document.getElementById(id);
  const showText = (id, message) => {
    const output = byId(id);
    if (output) output.textContent = message;
  };
  const readNumber = (id) => Number(byId(id).value);

  byId("bmi-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const age = readNumber("bmi-age");
    const height = readNumber("bmi-height") / 100;
    const weight = readNumber("bmi-weight");
    if (age < 18 || age > 120 || height <= 0 || weight <= 0) return;

    const bmi = weight / (height * height);
    const category = bmi < 18.5
      ? "below the usual adult reference range"
      : bmi < 25
        ? "within the usual adult reference range"
        : bmi < 30
          ? "above the usual adult reference range"
          : "in the higher adult reference range";
    showText("bmi-result", `Estimated BMI: ${bmi.toFixed(1)} — ${category}. BMI is only a screening measure, not a diagnosis.`);
  });

  byId("water-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const glassMl = readNumber("water-glass");
    if (glassMl < 100 || glassMl > 1000) return;
    const lower = Math.round(glassMl * 6);
    const upper = Math.round(glassMl * 8);
    showText("water-result", `Six to eight ${glassMl} ml glasses is about ${lower.toLocaleString()}–${upper.toLocaleString()} ml of fluids a day.`);
  });

  const alcoholForm = byId("alcohol-form");
  const alcoholRows = byId("alcohol-drinks");
  if (alcoholForm && alcoholRows) {
    const drinkTypes = {
      beer: {
        label: "Beer or lager",
        abv: 4.5,
        servings: [["Half pint", 284], ["Pint", 568], ["Bottle", 330], ["Can", 440]],
      },
      cider: {
        label: "Cider",
        abv: 4.5,
        servings: [["Half pint", 284], ["Pint", 568], ["Bottle", 500], ["Can", 440]],
      },
      wine: {
        label: "Wine",
        abv: 12,
        servings: [["Small glass", 125], ["Medium glass", 175], ["Large glass", 250], ["Bottle", 750]],
      },
      champagne: {
        label: "Champagne or sparkling wine",
        abv: 12,
        servings: [["Small flute", 125], ["Medium flute", 175], ["Bottle", 750]],
      },
      spirits: {
        label: "Spirits",
        abv: 40,
        servings: [["Single shot", 25], ["Double shot", 50], ["Bottle", 700]],
      },
      alcopop: {
        label: "Alcopop",
        abv: 4,
        servings: [["Bottle", 275], ["Large bottle", 500], ["Can", 330]],
      },
      fortified: {
        label: "Fortified wine (for example, sherry or port)",
        abv: 17.5,
        servings: [["Small glass", 50], ["Large glass", 100], ["Bottle", 750]],
      },
      other: {
        label: "Other drink",
        abv: 5,
        servings: [["Enter volume", 330]],
      },
    };

    const createField = (labelText, control, className = "") => {
      const wrapper = document.createElement("div");
      wrapper.className = `form-field ${className}`.trim();
      const label = document.createElement("label");
      label.htmlFor = control.id;
      label.textContent = labelText;
      wrapper.append(label, control);
      return wrapper;
    };

    const addDrinkRow = () => {
      const row = document.createElement("fieldset");
      row.className = "alcohol-drink-row";

      const legend = document.createElement("legend");
      const rowNumber = alcoholRows.children.length + 1;
      legend.textContent = `Drink ${rowNumber}`;
      row.append(legend);

      const drinkSelect = document.createElement("select");
      drinkSelect.id = `alcohol-type-${rowNumber}`;
      drinkSelect.required = true;
      Object.entries(drinkTypes).forEach(([value, drink]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = drink.label;
        drinkSelect.append(option);
      });

      const servingSelect = document.createElement("select");
      servingSelect.id = `alcohol-serving-${rowNumber}`;
      servingSelect.required = true;

      const volumeInput = document.createElement("input");
      volumeInput.id = `alcohol-volume-${rowNumber}`;
      volumeInput.type = "number";
      volumeInput.min = "1";
      volumeInput.max = "5000";
      volumeInput.step = "1";
      volumeInput.required = true;
      volumeInput.inputMode = "numeric";

      const abvInput = document.createElement("input");
      abvInput.id = `alcohol-abv-${rowNumber}`;
      abvInput.type = "number";
      abvInput.min = "0.1";
      abvInput.max = "100";
      abvInput.step = "0.1";
      abvInput.required = true;
      abvInput.inputMode = "decimal";

      const quantityInput = document.createElement("input");
      quantityInput.id = `alcohol-quantity-${rowNumber}`;
      quantityInput.type = "number";
      quantityInput.min = "0.1";
      quantityInput.max = "100";
      quantityInput.step = "0.1";
      quantityInput.value = "1";
      quantityInput.required = true;
      quantityInput.inputMode = "decimal";

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "alcohol-remove";
      removeButton.textContent = "Remove drink";
      removeButton.setAttribute("aria-label", `Remove drink ${rowNumber}`);
      removeButton.addEventListener("click", () => {
        row.remove();
        [...alcoholRows.children].forEach((drinkRow, index) => {
          const number = index + 1;
          drinkRow.querySelector("legend").textContent = `Drink ${number}`;
          drinkRow.querySelectorAll("select, input").forEach((control) => {
            const field = control.id.split("-")[1];
            const previousId = control.id;
            control.id = `alcohol-${field}-${number}`;
            const label = drinkRow.querySelector(`label[for="${previousId}"]`);
            if (label) label.htmlFor = control.id;
          });
          const remove = drinkRow.querySelector(".alcohol-remove");
          remove.setAttribute("aria-label", `Remove drink ${number}`);
        });
        updateRemoveButtons();
        byId("alcohol-result").replaceChildren();
      });

      const updateServings = () => {
        const drink = drinkTypes[drinkSelect.value];
        servingSelect.replaceChildren();
        drink.servings.forEach(([label, volume]) => {
          const option = document.createElement("option");
          option.value = String(volume);
          option.textContent = label;
          servingSelect.append(option);
        });
        const customOption = document.createElement("option");
        customOption.value = "custom";
        customOption.textContent = "Custom volume";
        servingSelect.append(customOption);
        volumeInput.value = String(drink.servings[0][1]);
        abvInput.value = String(drink.abv);
        byId("alcohol-result").replaceChildren();
      };

      servingSelect.addEventListener("change", () => {
        volumeInput.value = servingSelect.value === "custom" ? "" : servingSelect.value;
        byId("alcohol-result").replaceChildren();
      });
      drinkSelect.addEventListener("change", updateServings);
      volumeInput.addEventListener("input", () => {
        servingSelect.value = "custom";
        byId("alcohol-result").replaceChildren();
      });
      abvInput.addEventListener("input", () => byId("alcohol-result").replaceChildren());
      quantityInput.addEventListener("input", () => byId("alcohol-result").replaceChildren());

      row.append(
        createField("Drink", drinkSelect),
        createField("Serving size", servingSelect),
        createField("Volume (ml)", volumeInput),
        createField("Strength (ABV %)", abvInput),
        createField("Quantity", quantityInput),
        removeButton,
      );
      alcoholRows.append(row);
      updateServings();
      updateRemoveButtons();
    };

    const updateRemoveButtons = () => {
      const buttons = alcoholRows.querySelectorAll(".alcohol-remove");
      buttons.forEach((button) => {
        button.disabled = buttons.length === 1;
      });
    };

    byId("add-alcohol-drink")?.addEventListener("click", () => {
      addDrinkRow();
      byId("alcohol-result").replaceChildren();
    });

    alcoholForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!alcoholForm.reportValidity()) return;

      const drinks = [...alcoholRows.children].map((row) => {
        const volume = Number(row.querySelector('[id^="alcohol-volume-"]').value);
        const abv = Number(row.querySelector('[id^="alcohol-abv-"]').value);
        const quantity = Number(row.querySelector('[id^="alcohol-quantity-"]').value);
        const label = row.querySelector('[id^="alcohol-type-"]').selectedOptions[0].textContent;
        const servingControl = row.querySelector('[id^="alcohol-serving-"]');
        const serving = servingControl.value === "custom"
          ? `${volume} ml`
          : servingControl.selectedOptions[0]?.textContent || `${volume} ml`;
        return { label, serving, volume, abv, quantity, units: volume * abv * quantity / 1000 };
      });

      if (drinks.some(({ volume, abv, quantity, units }) => (
        !Number.isFinite(units) || volume <= 0 || volume > 5000 || abv <= 0 || abv > 100 || quantity <= 0 || quantity > 100
      ))) return;

      const total = drinks.reduce((sum, drink) => sum + drink.units, 0);
      const output = byId("alcohol-result");
      output.replaceChildren();
      const heading = document.createElement("p");
      heading.textContent = `Estimated total: ${total.toFixed(1)} UK units`;
      const comparison = document.createElement("p");
      const weeklyPercent = (total / 14) * 100;
      comparison.textContent = total > 14
        ? `That is more than the 14-unit weekly guideline (${weeklyPercent.toFixed(0)}% of 14 units). This is only a comparison with the amount entered, not a personal assessment.`
        : `That is about ${weeklyPercent.toFixed(0)}% of the 14-unit weekly guideline. This is only a comparison with the amount entered, not a personal assessment.`;
      const list = document.createElement("ul");
      drinks.forEach(({ label, serving, quantity, units }) => {
        const item = document.createElement("li");
        item.textContent = `${quantity} × ${serving} ${label}: ${units.toFixed(1)} units`;
        list.append(item);
      });
      output.append(heading, comparison, list);
    });

    addDrinkRow();
  }

  byId("calorie-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const age = readNumber("calorie-age");
    const height = readNumber("calorie-height");
    const weight = readNumber("calorie-weight");
    if (age < 18 || age > 100 || height <= 0 || weight <= 0) return;

    const equationConstant = byId("calorie-equation").value === "male" ? 5 : -161;
    const activityMultiplier = Number(byId("calorie-activity").value);
    const restingEnergy = (10 * weight) + (6.25 * height) - (5 * age) + equationConstant;
    const maintenanceEstimate = restingEnergy * activityMultiplier;
    if (restingEnergy <= 0 || !Number.isFinite(maintenanceEstimate)) return;
    showText("calorie-result", `Estimated resting energy: about ${Math.round(restingEnergy).toLocaleString()} kcal/day. Rough maintenance estimate at the selected activity level: about ${Math.round(maintenanceEstimate).toLocaleString()} kcal/day.`);
  });

  byId("heart-rate-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const age = readNumber("heart-rate-age");
    if (age < 18 || age > 100) return;
    const maximum = 208 - (0.7 * age);
    const output = byId("heart-rate-result");
    output.replaceChildren();
    const list = document.createElement("ul");
    [
      ["Light", 0.5, 0.6],
      ["Moderate", 0.6, 0.7],
      ["Vigorous", 0.7, 0.8],
      ["High", 0.8, 0.9],
      ["Very high", 0.9, 1],
    ].forEach(([label, lower, upper]) => {
      const item = document.createElement("li");
      item.textContent = `${label}: ${Math.round(maximum * lower)}–${Math.round(maximum * upper)} beats per minute`;
      list.append(item);
    });
    const estimate = document.createElement("p");
    estimate.textContent = `Estimated maximum heart rate: about ${Math.round(maximum)} beats per minute.`;
    output.append(estimate, list);
  });

  const educatorForm = byId("educator-form");
  if (educatorForm && Array.isArray(window.healthEntries)) {
    const stopWords = new Set(["about", "does", "explain", "give", "help", "into", "more", "please", "simple", "tell", "that", "the", "this", "what", "with"]);
    educatorForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = byId("educator-question").value.trim().toLocaleLowerCase();
      const words = query.split(/[^a-z0-9]+/).filter((word) => word.length > 2 && !stopWords.has(word));
      const results = byId("educator-results");
      results.replaceChildren();

      if (!words.length) {
        showText("educator-results", "Try a condition or medicine name, such as asthma, migraine, or ramipril.");
        return;
      }

      const ranked = window.healthEntries.map((entry) => {
        const title = entry.title.toLocaleLowerCase();
        const keywords = (entry.keywords || "").toLocaleLowerCase();
        const body = entry.sections.map(([heading, text]) => `${heading} ${text}`).join(" ").toLocaleLowerCase();
        const score = words.reduce((total, word) => (
          total + (title.includes(word) ? 5 : 0) + (keywords.includes(word) ? 3 : 0) + (body.includes(word) ? 1 : 0)
        ), 0);
        return { entry, score };
      }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score).slice(0, 4);

      if (!ranked.length) {
        showText("educator-results", "I could not find a matching guide in the library. Try a condition, symptom, medicine name, or browse all articles.");
        return;
      }

      ranked.forEach(({ entry }) => {
        const card = document.createElement("article");
        card.className = "educator-result";
        const title = document.createElement("h3");
        title.textContent = entry.title;
        const summary = document.createElement("p");
        summary.textContent = entry.summary;
        const details = entry.sections.find(([heading]) => heading === "What is it?" || heading === "What is it for?") || entry.sections[0];
        const excerpt = document.createElement("p");
        excerpt.textContent = details[1];
        const link = document.createElement("a");
        const slug = entry.title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        link.href = `health-entry.html?article=${encodeURIComponent(`${entry.type}-${slug}`)}`;
        link.textContent = "Open full guide";
        card.append(title, summary, excerpt, link);
        results.append(card);
      });
    });
  }

  const symptomSelect = byId("navigator-symptom");
  const coughQuestions = byId("cough-questions");
  if (symptomSelect && coughQuestions) {
    symptomSelect.addEventListener("change", () => {
      coughQuestions.hidden = symptomSelect.value !== "cough";
      byId("navigator-results").replaceChildren();
    });
  }

  const navigatorForm = byId("navigator-form");
  if (navigatorForm) {
    const pathways = {
      cough: {
        note: "Coughs have many possible causes. The type of cough does not identify its cause. NHS guidance advises contacting a GP if a cough lasts more than 3 weeks, is very bad or quickly gets worse, or you feel very unwell.",
        nhs: ["NHS information about coughs", "https://www.nhs.uk/symptoms/cough/"],
        articles: ["condition-asthma", "condition-copd", "condition-acid-reflux-gord"],
      },
      headache: {
        note: "Headaches have many causes. This route only points to general information; it cannot tell what is causing a headache.",
        nhs: ["NHS information about headaches", "https://www.nhs.uk/symptoms/headache/"],
        articles: ["condition-migraine"],
      },
      breathing: {
        note: "Breathlessness or wheezing can have many causes. New, worsening or concerning breathing symptoms need professional advice.",
        nhs: ["NHS information about shortness of breath", "https://www.nhs.uk/symptoms/shortness-of-breath/"],
        articles: ["condition-asthma", "condition-copd"],
      },
      heartburn: {
        note: "Heartburn and indigestion can have different causes. Persistent symptoms or difficulty swallowing should be discussed with a health professional.",
        nhs: ["NHS information about heartburn and acid reflux", "https://www.nhs.uk/conditions/heartburn-and-acid-reflux/"],
        articles: ["condition-acid-reflux-gord"],
      },
    };

    navigatorForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const symptom = symptomSelect.value;
      const pathway = pathways[symptom];
      const results = byId("navigator-results");
      results.replaceChildren();
      if (!pathway) return;

      const note = document.createElement("p");
      note.textContent = pathway.note;
      results.append(note);

      if (symptom === "cough") {
        const coughType = navigatorForm.elements["cough-type"].value;
        const duration = navigatorForm.elements["cough-duration"].value;
        const answers = document.createElement("p");
        const typeText = coughType === "unsure" ? "unsure about the cough type" : `selected ${coughType} cough`;
        const durationText = duration === "long" ? "selected a cough lasting 3 weeks or more" : duration === "short" ? "selected a cough lasting less than 3 weeks" : "were unsure how long the cough has lasted";
        answers.textContent = `You ${typeText} and ${durationText}. These answers help choose reading only and do not indicate a diagnosis.`;
        results.append(answers);
        if (duration === "long") {
          const durationAdvice = document.createElement("p");
          durationAdvice.textContent = "If the cough has lasted more than 3 weeks, NHS guidance is to contact a GP.";
          results.append(durationAdvice);
        }
      }

      const links = document.createElement("div");
      links.className = "navigator-links";
      const nhsLink = document.createElement("a");
      nhsLink.href = pathway.nhs[1];
      nhsLink.target = "_blank";
      nhsLink.rel = "noopener noreferrer";
      nhsLink.textContent = pathway.nhs[0];
      links.append(nhsLink);

      pathway.articles.forEach((articleId) => {
        const entry = window.healthEntries?.find((item) => {
          const slug = item.title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          return `${item.type}-${slug}` === articleId;
        });
        if (!entry) return;
        const link = document.createElement("a");
        link.href = `health-entry.html?article=${encodeURIComponent(articleId)}`;
        link.textContent = `The T house: ${entry.title}`;
        links.append(link);
      });
      results.append(links);
    });
  }
})();
