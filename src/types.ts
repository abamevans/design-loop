export type Severity = "blocker" | "warn";

export interface Rule {
  id: string;
  severity: Severity;
  allow?: string[];
  minRatio?: number;
}

export interface Config {
  path: string;
  failOn: Severity;
  scan: {
    roots: string[];
    extensions: Set<string>;
    ignore: Set<string>;
  };
  designSystem: {
    tokensPath: string;
    tokensDisplay: string;
    rules: Rule[];
  };
  accessibility: {
    rules: Rule[];
  };
  copy: {
    guidelinesPath: string;
    guidelinesDisplay: string;
    rules: Rule[];
  };
}

export interface SourceFile {
  path: string;
  text: string;
}

export interface Finding {
  severity: Severity;
  rule: string;
  file: string;
  line: number;
  message: string;
}

export interface Guidelines {
  lorem: string[];
  placeholders: string[];
  banned: string[];
  terminology: Array<{ avoid: string; prefer: string }>;
}

export function finding(
  severity: Severity,
  area: string,
  id: string,
  file: string,
  line: number,
  message: string,
): Finding {
  return { severity, rule: `${area}/${id}`, file, line, message };
}
