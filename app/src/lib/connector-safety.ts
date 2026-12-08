type DiagnosticBindingScope = "table" | "action";

export function diagnosticHttpStatus(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isInteger(value)) return undefined;
  return value >= 100 && value <= 599 ? value : undefined;
}

export function logConnectorFailure(operation: string, bindingScope: DiagnosticBindingScope, error: unknown): void {
  const fields = typeof error === "object" && error !== null ? (error as Record<string, unknown>) : {};
  console.error("connector operation failed", {
    operation,
    bindingScope,
    status: diagnosticHttpStatus(fields.status),
  });
}

export function escapeODataStringLiteral(value: string): string {
  return value.replaceAll("'", "''");
}

export function displayValue(value: unknown): string {
  if (value === null || value === undefined) return "Nicht gesetzt";
  if (typeof value === "string") return value.trim() || "Nicht gesetzt";
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "Nicht verfügbar";
}
