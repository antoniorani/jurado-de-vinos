(() => {
  const section = document.querySelector("[data-worksheet]");
  if (!section) return;
  const step = section.dataset.worksheet;
  const prefix = "jurado-vinos:answers:v1:" + step + ":";
  const status = section.querySelector(".worksheet-status");
  const fields = section.querySelector(".worksheet-fields");
  const questions = window.JURADO_QUESTIONS?.[step] || [];
  function storageError() {
    status.hidden = false;
    status.textContent = "No se han podido conservar las respuestas. Descárgalas antes de salir.";
  }
  const items = questions.map(question => {
    const item = document.createElement("div");
    item.className = "worksheet-item";
    const label = document.createElement("label");
    const answer = document.createElement("textarea");
    answer.id = "answer-" + step + "-" + question.id;
    answer.rows = 3;
    label.htmlFor = answer.id;
    label.textContent = question.number + ". " + question.text;
    try { answer.value = localStorage.getItem(prefix + question.id) || ""; }
    catch { storageError(); }
    answer.addEventListener("input", () => {
      try {
        localStorage.setItem(prefix + question.id, answer.value);
        status.hidden = true;
        status.textContent = "";
      } catch { storageError(); }
    });
    item.append(label, answer);
    fields.append(item);
    return { question, answer };
  });
  section.querySelector(".worksheet-export").addEventListener("click", () => {
    const title = document.querySelector(".step-card--active .step-card__title")?.textContent || "Paso " + step;
    const content = "Jurado de Vinos · " + title + "\n\n" + items.map(({question, answer}) =>
      question.number + ". " + question.text + "\n" + (answer.value.trim() || "(Sin respuesta)")
    ).join("\n\n") + "\n";
    const url = URL.createObjectURL(new Blob([content], {type:"text/plain;charset=utf-8"}));
    const link = document.createElement("a");
    link.href = url; link.download = "jurado-vinos-paso-" + step + ".txt";
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
