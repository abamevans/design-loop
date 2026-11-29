export type Severity = "blocker" | "warn";

export interface Rule {
  id: string;
  severity: Severity;
  allow?: string[];
  minRatio?: number;
}

export interface IgnoreRule {
  /** Absolute file or directory. Matches the path and everything inside it. */
  prefix: string | null;
  /** Posix glob, relative to the config file. */
  glob: string | null;
}

export interface TokenPrefixes {
  color: string[];
  spacing: string[];
  fontSize: string[];
  radius: string[];
}

export interface Config {
  path: string;
  failOn: Severity;
  scan: {
    roots: string[];
    extensions: Set<string>;
    ignore: IgnoreRule[];
  };
  designSystem: {
    tokensPath: string;
    tokensDisplay: string;
    prefixes: TokenPrefixes;
    /** Named utilities that count as theme tokens. Empty means named utilities are not checked. */
    theme: string[];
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
