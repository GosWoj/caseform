type Criterion = { index: number } | { check: string };

export function ratingGroup(criterion: Criterion) {
  // Existing backups use 1–3 for rubric ratings and 0–2 for pilot checks.
  const { labels, name, attributes, minimum } =
    "check" in criterion
      ? {
          labels: ["No", "Partial", "Yes"],
          name: criterion.check,
          attributes: `data-check="${criterion.check}"`,
          minimum: 0,
        }
      : {
          labels: ["Weak", "Partial", "Strong"],
          name: `d${criterion.index}`,
          attributes: `data-action="rating" data-index="${criterion.index}"`,
          minimum: 1,
        };
  const inputs = labels.map(
    (label, offset) => `
 <label><input type="radio" name="${name}" ${attributes} value="${minimum + offset}">${label}</label>`,
  );
  return `<div class="ratings">${inputs.join("")}</div>`;
}
