// The single judged line: a museum placard treating an ordinary office object
// as an artifact from a lost civilisation, complete with date, material, donor.
// The deadpan turn is that the donor left before the work was ever finished.
export const LINE =
  "Stapler, c. 1994. Bronze, worn smooth by a thousand quarterly reports. Donor: the intern who left before the second draft.";

// The gate accepts 1 to 180 characters of non-whitespace UTF-8 text, no newlines.
export function checkLine(text: string): string | null {
  const count = [...text].length;
  if (count < 1 || count > 180) {
    return "entry must be 1 to 180 characters, got " + count;
  }
  if (!text.trim()) {
    return "entry must not be only whitespace";
  }
  if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(text)) {
    return "entry must be one line with no control characters";
  }
  return null;
}
