export interface PromiseValidation {
  valid: boolean;
  issues: string[];
}

export function validatePromise(text: string): PromiseValidation {
  const issues: string[] = [];
  const trimmed = text.trim();

  if (trimmed.length < 10) issues.push("Promise must be at least 10 characters.");
  if (trimmed.length > 200) issues.push("Promise must be 200 characters or fewer.");
  if (!/^i (will|'ll)\b/i.test(trimmed)) {
    issues.push("Promise should start with an action, such as \"I will...\".");
  }

  const vaguePatterns = [/be happier/i, /be successful/i, /better person/i, /change my life/i];
  if (vaguePatterns.some((pattern) => pattern.test(trimmed))) {
    issues.push("Promise should be a small concrete action, not a vague wish.");
  }

  return { valid: issues.length === 0, issues };
}