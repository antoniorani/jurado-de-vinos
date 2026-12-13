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
    status.textContent = "No se han podido guardar las respuestas en este navegador.";
  }
  questions.forEach(question => {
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
  });

})();
