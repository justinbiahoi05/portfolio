// '?' between letters is lossy encoding, unlike ordinary sentence punctuation.
// Restrict this check to rendered content: source code and URLs legitimately use ?.
export function textIntegrityIssues(value: string): string[] {
  const issues: string[] = [];
  if (/\uFFFD/u.test(value)) issues.push("Unicode replacement character");
  if (/[\p{L}]\?[\p{L}]|\?[\p{L}]{1,3}(?=\s|$)/u.test(value))
    issues.push("Question mark inside a word");
  if (
    /\u00c3[\u0080-\u00bf]|\u00c2[\u0080-\u00bf]|\u00e2\u20ac|\u00f0\u0178/u.test(
      value,
    )
  )
    issues.push("Mojibake");
  if (/[\u3400-\u9fff]/u.test(value)) issues.push("Unsupported Chinese text");
  return issues;
}
