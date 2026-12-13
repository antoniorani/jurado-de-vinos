(() => {
  const section = document.querySelector("[data-worksheet]");
  if (!section) return;
  const step = section.dataset.worksheet;
  const prefix = "jurado-vinos:answers:v1:" + step + ":";
  const status = section.querySelector(".worksheet-status");
  const fields = section.querySelector(".worksheet-fields");
  const official = window.JURADO_QUESTIONS?.[step] || [];
  const draft = { id: "draft", text: "Borrador del paso" };
  function read(id) {
    try { return localStorage.getItem(prefix + id) || ""; }
    catch { status.textContent = "Guardado no disponible. Descarga tus respuestas."; return ""; }
  }
  const questions = official.length ? [...official, ...(read(draft.id) ? [draft] : [])] : [draft];
  const items = questions.map(question => {
    const item = document.createElement("div");
    item.className = "worksheet-item";
    const label = document.createElement("label");
    const answer = document.createElement("textarea");
    answer.id = "answer-" + step + "-" + question.id;
    answer.rows = 4;
    label.htmlFor = answer.id;
    label.textContent = question.text;
    answer.placeholder = "Escribe aquí…";
    answer.value = read(question.id);
    answer.addEventListener("input", () => {
      try {
        localStorage.setItem(prefix + question.id, answer.value);
        status.textContent = "Respuestas guardadas en este navegador.";
      } catch {
        status.textContent = "No se ha podido guardar. Descarga tus respuestas.";
      }
    });
    item.append(label, answer);
    fields.append(item);
    return { question, answer };
  });
  section.querySelector(".worksheet-export").addEventListener("click", () => {
    const title = document.querySelector(".step-card--active .step-card__title")?.textContent || "Paso " + step;
    const content = "Jurado de Vinos · " + title + "\n\n" + items.map(({question, answer}) =>
      question.text + "\n" + (answer.value.trim() || "(Sin respuesta)")
    ).join("\n\n------------------------------------\n\n") + "\n";
    const url = URL.createObjectURL(new Blob([content], {type:"text/plain;charset=utf-8"}));
    const link = document.createElement("a");
    link.href = url; link.download = "jurado-vinos-paso-" + step + ".txt";
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
