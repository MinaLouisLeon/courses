// SUS: odd items score-1, even items 5-score, sum × 2.5
const form = document.querySelector("#sus-form");
const out = document.querySelector("#out");

function sus(answers) {
  return answers.reduce((sum, value, i) => sum + (i % 2 === 0 ? value - 1 : 5 - value), 0) * 2.5;
}

function grade(score) {
  if (score >= 80.3) return "excellent";
  if (score >= 68) return "above average";
  if (score >= 51) return "below average";
  return "poor";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const lines = document.querySelector("#answers").value.split("\n").map((l) => l.trim()).filter(Boolean);
  const rows = [];
  for (const [n, line] of lines.entries()) {
    const values = line.split(/[\s,]+/).map(Number);
    if (values.length !== 10 || values.some((v) => !Number.isInteger(v) || v < 1 || v > 5)) {
      out.innerHTML = `<p class="tag tag--bad">Line ${n + 1} needs exactly 10 whole numbers from 1 to 5.</p>`;
      return;
    }
    rows.push(sus(values));
  }
  const mean = rows.reduce((a, b) => a + b, 0) / rows.length;
  out.innerHTML = `
    <table>
      <thead><tr><th>Participant</th><th>SUS score</th></tr></thead>
      <tbody>${rows.map((s, i) => `<tr><td>P${i + 1}</td><td>${s.toFixed(1)}</td></tr>`).join("")}</tbody>
    </table>
    <p><strong>Mean: ${mean.toFixed(1)}</strong> (${grade(mean)}; the average is about 68). With ${rows.length}
    participants, treat this as a rough signal, not a precise measurement.</p>`;
});

form.requestSubmit();
