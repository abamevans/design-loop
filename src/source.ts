export interface Tag {
  name: string;
  line: number;
  attributes: string;
  attributeIndex: number;
  selfClosing: boolean;
  ancestors: string[];
}

export interface Snippet {
  text: string;
  start: number;
}

export interface Declaration {
  property: string;
  value: string;
  line: number;
}

export interface Attribute {
  name: string;
  /** Raw value, including quotes or braces. Null when the attribute is boolean. */
  value: string | null;
  valueOffset: number;
}

interface Range {
  start: number;
  end: number;
}

export function lineOf(source: string, index: number): number {
  let line = 1;
  const end = Math.min(Math.max(index, 0), source.length);
  for (let i = 0; i < end; i++) {
    if (source.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

export function jsxTags(source: string): Tag[] {
  const tags: Tag[] = [];
  const stack: string[] = [];
  let i = 0;
  while (i < source.length) {
    const skipped = skipNoise(source, i);
    if (skipped > i) {
      i = skipped;
      continue;
    }
    if (source[i] === "<" && isJsxStart(source, i)) {
      const parsed = parseTag(source, i, stack);
      if (parsed.tag) tags.push(parsed.tag);
      if (parsed.pop !== undefined) popStack(stack, parsed.pop);
      if (parsed.push !== undefined) stack.push(parsed.push);
      i = parsed.end > i ? parsed.end : i + 1;
      continue;
    }
    i += 1;
  }
  return tags;
}

export function stringLiterals(source: string): Snippet[] {
  return collectSnippets(source).strings;
}

export function jsxText(source: string): Snippet[] {
  const hidden = collectSnippets(source).hidden;
  const snippets: Snippet[] = [];
  for (const match of source.matchAll(/>([^<]+)</g)) {
    const index = match.index ?? 0;
    if (inside(hidden, index)) continue;
    const raw = match[1] ?? "";
    const lead = raw.length - raw.trimStart().length;
    const text = raw.trim();
    if (text.length === 0 || !/[A-Za-z]/.test(text) || /[{};=]/.test(text)) continue;
    snippets.push({ text, start: index + 1 + lead });
  }
  return snippets;
}

export function styleDeclarations(source: string): Declaration[] {
  return jsxTags(source).flatMap((tag) => tagStyleDeclarations(source, tag));
}

export function tagStyleDeclarations(source: string, tag: Tag): Declaration[] {
  const style = readAttributes(tag.attributes).find((attr) => attr.name.toLowerCase() === "style");
  if (!style?.value) return [];
  return declarationsFromStyleValue(source, style.value, tag.attributeIndex + style.valueOffset);
}

export function cssDeclarations(source: string): Declaration[] {
  const masked = source
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "))
    .replace(/\/\/[^\n]*/g, (comment) => " ".repeat(comment.length));
  return parseCssDeclarations(masked, 0, source).filter(
    (declaration) => !declaration.property.startsWith("--"),
  );
}

export function readAttributes(attributes: string): Attribute[] {
  const attrs: Attribute[] = [];
  let i = 0;
  while (i < attributes.length) {
    while (i < attributes.length && /\s/.test(attributes[i] ?? "")) i += 1;
    if (i >= attributes.length) break;
    if (attributes[i] === "{") {
      i = skipBalanced(attributes, i);
      continue;
    }
    if (attributes[i] === "/" && attributes[i + 1] === "*") {
      i = skipBlockComment(attributes, i);
      continue;
    }
    const nameStart = i;
    while (i < attributes.length && /[A-Za-z0-9_:-]/.test(attributes[i] ?? "")) i += 1;
    const name = attributes.slice(nameStart, i);
    if (name.length === 0) {
      i += 1;
      continue;
    }
    while (i < attributes.length && /\s/.test(attributes[i] ?? "")) i += 1;
    if (attributes[i] !== "=") {
      attrs.push({ name, value: null, valueOffset: -1 });
      continue;
    }
    i += 1;
    while (i < attributes.length && /\s/.test(attributes[i] ?? "")) i += 1;
    const valueOffset = i;
    const value = readAttributeValue(attributes, i);
    attrs.push({ name, value: value.raw, valueOffset });
    i = value.end;
  }
  return attrs;
}

export function staticString(raw: string | null): string | null {
  if (raw === null) return null;
  if (
    (raw.startsWith('"') && raw.endsWith('"') && raw.length >= 2) ||
    (raw.startsWith("'") && raw.endsWith("'") && raw.length >= 2)
  ) {
    return raw.slice(1, -1);
  }
  const expression = raw.match(/^\{\s*(["'])([\s\S]*)\1\s*\}$/);
  if (expression) return expression[2] ?? "";
  return null;
}

function collectSnippets(source: string): { strings: Snippet[]; hidden: Range[] } {
  const strings: Snippet[] = [];
  const hidden: Range[] = [];
  let i = 0;
  while (i < source.length) {
    const skipped = skipNoise(source, i);
    if (skipped > i) {
      hidden.push({ start: i, end: skipped });
      i = skipped;
      continue;
    }
    const current = source[i];
    if (current === "'" || current === '"') {
      const quoted = readQuoted(source, i);
      strings.push({ text: quoted.inner, start: i + 1 });
      hidden.push({ start: i, end: quoted.end });
      i = quoted.end > i ? quoted.end : i + 1;
      continue;
    }
    if (current === "`") {
      const template = readTemplate(source, i);
      if (template.inner !== null) strings.push({ text: template.inner, start: i + 1 });
      hidden.push({ start: i, end: template.end });
      i = template.end > i ? template.end : i + 1;
      continue;
    }
    i += 1;
  }
  return { strings, hidden };
}

function declarationsFromStyleValue(source: string, raw: string, absolute: number): Declaration[] {
  if (raw.startsWith("'") || raw.startsWith('"')) {
    return parseCssDeclarations(raw.slice(1, -1), absolute + 1, source);
  }
  if (!raw.startsWith("{")) return [];

  const expression = unwrapBraces(raw);
  const expressionStart = absolute + expression.offset;
  const lead = expression.inner.length - expression.inner.trimStart().length;
  const body = expression.inner.trimStart();
  if (!body.startsWith("{")) return [];

  const object = unwrapBraces(body);
  return parseObjectBody(object.inner, expressionStart + lead + object.offset, source);
}

function parseObjectBody(body: string, absolute: number, source: string): Declaration[] {
  const declarations: Declaration[] = [];
  let i = 0;
  while (i < body.length) {
    const before = i;
    while (i < body.length && /[\s,]/.test(body[i] ?? "")) i += 1;
    if (i >= body.length) break;
    if (body.startsWith("...", i)) {
      i += 3;
      i = skipUntilComma(body, i);
      continue;
    }
    if (!/[A-Za-z_]/.test(body[i] ?? "")) {
      i += 1;
      if (i === before) i += 1;
      continue;
    }
    const keyStart = i;
    i += 1;
    while (i < body.length && /[A-Za-z0-9_-]/.test(body[i] ?? "")) i += 1;
    const property = body.slice(keyStart, i);
    while (i < body.length && /\s/.test(body[i] ?? "")) i += 1;
    if (body[i] !== ":") {
      i += 1;
      continue;
    }
    i += 1;
    while (i < body.length && /\s/.test(body[i] ?? "")) i += 1;
    const valueStart = i;
    const read = readJsValue(body, i);
    declarations.push({
      property,
      value: read.text,
      line: lineOf(source, absolute + valueStart),
    });
    i = read.end > i ? read.end : i + 1;
  }
  return declarations;
}

function parseCssDeclarations(body: string, absolute: number, source: string): Declaration[] {
  const declarations: Declaration[] = [];
  for (const match of body.matchAll(/([A-Za-z-]+)\s*:\s*([^;{}]+);/g)) {
    const property = match[1];
    const value = match[2];
    if (!property || value === undefined) continue;
    declarations.push({
      property,
      value: unquote(value.trim()),
      line: lineOf(source, absolute + (match.index ?? 0)),
    });
  }
  return declarations;
}

function parseTag(
  source: string,
  start: number,
  stack: string[],
): { tag: Tag | null; end: number; push?: string; pop?: string } {
  let i = start + 1;
  let closing = false;
  if (source[i] === "/") {
    closing = true;
    i += 1;
  }
  const nameStart = i;
  while (i < source.length && /[A-Za-z0-9.]/.test(source[i] ?? "")) i += 1;
  const name = source.slice(nameStart, i);
  const attributeIndex = i;
  let brace = 0;
  let paren = 0;
  let quote: string | null = null;

  while (i < source.length) {
    const current = source[i] ?? "";
    if (quote) {
      if (current === "\\") {
        i += 2;
        continue;
      }
      if (current === quote) quote = null;
      i += 1;
      continue;
    }
    if (current === "'" || current === '"' || current === "`") {
      quote = current;
      i += 1;
      continue;
    }
    if (current === "{") brace += 1;
    else if (current === "}") brace = Math.max(0, brace - 1);
    else if (current === "(") paren += 1;
    else if (current === ")") paren = Math.max(0, paren - 1);
    else if (brace === 0 && paren === 0 && current === "/" && source[i + 1] === ">") {
      return {
        tag: tagAt(source, start, name, attributeIndex, i, true, stack),
        end: i + 2,
      };
    } else if (brace === 0 && paren === 0 && current === ">") {
      if (closing) return { tag: null, end: i + 1, pop: name };
      return {
        tag: tagAt(source, start, name, attributeIndex, i, false, stack),
        end: i + 1,
        push: name,
      };
    }
    i += 1;
  }

  return { tag: null, end: source.length };
}

function tagAt(
  source: string,
  start: number,
  name: string,
  attributeIndex: number,
  attributeEnd: number,
  selfClosing: boolean,
  stack: string[],
): Tag {
  return {
    name,
    line: lineOf(source, start),
    attributes: source.slice(attributeIndex, attributeEnd),
    attributeIndex,
    selfClosing,
    ancestors: [...stack],
  };
}

function isJsxStart(source: string, index: number): boolean {
  const next = source[index + 1];
  if (next === undefined) return false;
  if (next === "/") {
    const after = source[index + 2];
    if (after !== ">" && (after === undefined || !/[A-Za-z]/.test(after))) return false;
  } else if (next !== ">" && !/[A-Za-z]/.test(next)) {
    return false;
  }

  let previous = index - 1;
  while (previous >= 0 && /[ \t]/.test(source[previous] ?? "")) previous -= 1;
  if (previous < 0) return true;
  if (!/[A-Za-z0-9_$]/.test(source[previous] ?? "")) return true;
  // `return <div>` is JSX. `count < 3` and `Array<T>` are not.
  const word = identifierEndingAt(source, previous);
  return word === "return" || word === "throw" || word === "yield" || word === "case";
}

function identifierEndingAt(source: string, end: number): string {
  let start = end;
  while (start >= 0 && /[A-Za-z0-9_$]/.test(source[start] ?? "")) start -= 1;
  return source.slice(start + 1, end + 1);
}

function popStack(stack: string[], name: string): void {
  if (stack[stack.length - 1] === name) {
    stack.pop();
    return;
  }
  const at = stack.lastIndexOf(name);
  if (at >= 0) stack.length = at;
}

function readAttributeValue(source: string, start: number): { raw: string; end: number } {
  const current = source[start];
  if (current === "'" || current === '"') {
    const quoted = readQuoted(source, start);
    return { raw: source.slice(start, quoted.end), end: quoted.end };
  }
  if (current === "{") {
    const end = skipBalanced(source, start);
    return { raw: source.slice(start, end), end };
  }
  let i = start;
  while (i < source.length && /[^\s=>]/.test(source[i] ?? "")) i += 1;
  return { raw: source.slice(start, i), end: i };
}

function readJsValue(body: string, start: number): { text: string; end: number } {
  const current = body[start];
  if (current === "'" || current === '"') {
    const quoted = readQuoted(body, start);
    return { text: quoted.inner, end: quoted.end };
  }
  let i = start;
  let brace = 0;
  let paren = 0;
  let bracket = 0;
  let quote: string | null = null;
  while (i < body.length) {
    const character = body[i] ?? "";
    if (quote) {
      if (character === "\\") {
        i += 2;
        continue;
      }
      if (character === quote) quote = null;
      i += 1;
      continue;
    }
    if (character === "'" || character === '"' || character === "`") {
      quote = character;
      i += 1;
      continue;
    }
    if (character === "{") brace += 1;
    else if (character === "}") {
      if (brace === 0 && paren === 0 && bracket === 0) break;
      brace -= 1;
    } else if (character === "(") paren += 1;
    else if (character === ")") paren = Math.max(0, paren - 1);
    else if (character === "[") bracket += 1;
    else if (character === "]") bracket = Math.max(0, bracket - 1);
    else if (character === "," && brace === 0 && paren === 0 && bracket === 0) break;
    i += 1;
  }
  return { text: body.slice(start, i).trim(), end: i };
}

function unwrapBraces(value: string): { inner: string; offset: number } {
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < value.length; i += 1) {
    const character = value[i] ?? "";
    if (quote) {
      if (character === "\\") {
        i += 1;
        continue;
      }
      if (character === quote) quote = null;
      continue;
    }
    if (character === "'" || character === '"' || character === "`") {
      quote = character;
      continue;
    }
    if (character === "{") depth += 1;
    else if (character === "}") {
      depth -= 1;
      if (depth === 0) return { inner: value.slice(1, i), offset: 1 };
    }
  }
  return { inner: value.slice(1), offset: 1 };
}

function readQuoted(source: string, start: number): { inner: string; end: number } {
  const quote = source[start];
  let i = start + 1;
  while (i < source.length) {
    if (source[i] === "\\") {
      i += 2;
      continue;
    }
    if (source[i] === quote) return { inner: source.slice(start + 1, i), end: i + 1 };
    if ((quote === "'" || quote === '"') && source[i] === "\n") break;
    i += 1;
  }
  return { inner: source.slice(start + 1, i), end: i };
}

function readTemplate(source: string, start: number): { inner: string | null; end: number } {
  let i = start + 1;
  let simple = true;
  while (i < source.length) {
    if (source[i] === "\\") {
      i += 2;
      continue;
    }
    if (source[i] === "`") {
      return { inner: simple ? source.slice(start + 1, i) : null, end: i + 1 };
    }
    if (source[i] === "$" && source[i + 1] === "{") {
      simple = false;
      i = skipBalanced(source, i + 1);
      continue;
    }
    i += 1;
  }
  return { inner: null, end: i };
}

function skipNoise(source: string, index: number): number {
  if (source[index] === "/" && source[index + 1] === "/") return skipLineComment(source, index);
  if (source[index] === "/" && source[index + 1] === "*") return skipBlockComment(source, index);
  return index;
}

function skipLineComment(source: string, start: number): number {
  let i = start;
  while (i < source.length && source[i] !== "\n") i += 1;
  return i;
}

function skipBlockComment(source: string, start: number): number {
  const end = source.indexOf("*/", start + 2);
  return end === -1 ? source.length : end + 2;
}

function skipBalanced(source: string, start: number): number {
  const open = source[start];
  const close = open === "{" ? "}" : ")";
  let depth = 1;
  let i = start + 1;
  let quote: string | null = null;
  while (i < source.length && depth > 0) {
    const character = source[i] ?? "";
    if (quote) {
      if (character === "\\") {
        i += 2;
        continue;
      }
      if (character === quote) quote = null;
      i += 1;
      continue;
    }
    if (character === "'" || character === '"') {
      quote = character;
      i += 1;
      continue;
    }
    if (character === "`") {
      i = readTemplate(source, i).end;
      continue;
    }
    if (character === open) depth += 1;
    else if (character === close) depth -= 1;
    i += 1;
  }
  return i;
}

function skipUntilComma(body: string, start: number): number {
  let i = start;
  let brace = 0;
  while (i < body.length) {
    const character = body[i];
    if (character === "{") brace += 1;
    else if (character === "}") {
      if (brace === 0) return i;
      brace -= 1;
    } else if (character === "," && brace === 0) return i + 1;
    i += 1;
  }
  return i;
}

function unquote(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).trim();
  }
  return value;
}

function inside(ranges: Range[], index: number): boolean {
  return ranges.some((range) => index >= range.start && index < range.end);
}
