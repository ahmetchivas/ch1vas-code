/* ==================================================================
   Small CSS formatter
   It keeps every selector, property, value and comment of the source
   and rewrites the whitespace: one declaration per line, two spaces of
   indentation and nested blocks (@media, @supports, keyframes) indented.
================================================================== */

function readCommentEnd(text, start) {
  const end = text.indexOf('*/', start + 2);
  return end === -1 ? text.length : end + 2;
}

/** Collapse runs of whitespace outside strings and comments to one space. */
function collapseSpaces(text) {
  let out = '';
  let quote = null;
  let pendingSpace = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      out += ch;
      if (ch === '\\') {
        i += 1;
        if (i < text.length) out += text[i];
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '/' && text[i + 1] === '*') {
      const end = readCommentEnd(text, i);
      if (pendingSpace && out) out += ' ';
      pendingSpace = false;
      out += text.slice(i, end);
      i = end - 1;
      continue;
    }
    if (ch === '"' || ch === "'") {
      if (pendingSpace && out) out += ' ';
      pendingSpace = false;
      quote = ch;
      out += ch;
      continue;
    }
    if (/\s/.test(ch)) {
      pendingSpace = true;
      continue;
    }
    if (pendingSpace && out) out += ' ';
    pendingSpace = false;
    out += ch;
  }
  return out.trim();
}

function findColon(text) {
  let quote = null;
  let parens = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      if (ch === '\\') i += 1;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '(') parens += 1;
    else if (ch === ')') parens = Math.max(0, parens - 1);
    else if (ch === ':' && parens === 0) return i;
  }
  return -1;
}

function formatDeclaration(text) {
  if (!text || text.startsWith('@')) return text;
  const colon = findColon(text);
  if (colon <= 0) return text;
  const prop = text.slice(0, colon).trim();
  const value = text.slice(colon + 1).trim();
  if (!prop || !value) return text;
  return `${prop}: ${value}`;
}

function formatPrelude(text) {
  if (!text || text.startsWith('@')) return text;
  let out = '';
  let quote = null;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      out += ch;
      if (ch === '\\') {
        i += 1;
        if (i < text.length) out += text[i];
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      out += ch;
      continue;
    }
    if (ch === ',') {
      out = `${out.replace(/\s+$/, '')}, `;
      while (i + 1 < text.length && /\s/.test(text[i + 1])) i += 1;
      continue;
    }
    out += ch;
  }
  return out.trim();
}

/**
 * Format CSS source into readable, indented lines.
 * @param {string} source CSS text.
 * @param {{ indent?: string }} [options]
 * @returns {string} Formatted CSS.
 */
export function formatCss(source, { indent = '  ' } = {}) {
  const text = String(source ?? '').replace(/\r\n?/g, '\n');
  const lines = [];
  let level = 0;
  let i = 0;

  const pushLine = (line) => lines.push(indent.repeat(level) + line);

  const emitComment = (comment) => {
    const parts = comment.trim().split('\n');
    if (parts.length === 1) {
      pushLine(parts[0]);
      return;
    }
    pushLine(parts[0].trim());
    for (const part of parts.slice(1)) {
      const line = part.trim();
      if (line) pushLine(line);
    }
  };

  while (i < text.length) {
    while (i < text.length && /\s/.test(text[i])) i += 1;
    if (i >= text.length) break;

    if (text[i] === '/' && text[i + 1] === '*') {
      const end = readCommentEnd(text, i);
      emitComment(text.slice(i, end));
      i = end;
      continue;
    }

    if (text[i] === '}') {
      level = Math.max(0, level - 1);
      pushLine('}');
      i += 1;
      continue;
    }

    let j = i;
    let quote = null;
    let parens = 0;
    let terminator = '';
    for (; j < text.length; j += 1) {
      const ch = text[j];
      if (quote) {
        if (ch === '\\') j += 1;
        else if (ch === quote) quote = null;
        continue;
      }
      if (ch === '/' && text[j + 1] === '*') {
        j = readCommentEnd(text, j) - 1;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        continue;
      }
      if (ch === '(') {
        parens += 1;
        continue;
      }
      if (ch === ')') {
        parens = Math.max(0, parens - 1);
        continue;
      }
      if (parens > 0) continue;
      if (ch === ';' || ch === '{' || ch === '}') {
        terminator = ch;
        break;
      }
    }

    const raw = text.slice(i, j);
    i = terminator ? j + 1 : j;
    const prelude = collapseSpaces(raw);

    if (terminator === '}') {
      if (prelude) pushLine(`${formatDeclaration(prelude)};`);
      level = Math.max(0, level - 1);
      pushLine('}');
      continue;
    }

    if (!prelude) continue;

    if (terminator === '{') {
      pushLine(`${formatPrelude(prelude)} {`);
      level += 1;
      continue;
    }

    if (prelude.startsWith('@')) pushLine(`${prelude};`);
    else pushLine(`${formatDeclaration(prelude)};`);
  }

  return lines.join('\n');
}
