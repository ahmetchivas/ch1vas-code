/* ==================================================================
   Code checks
   Finds common mistakes while the user types: unclosed HTML tags,
   missing CSS semicolons/colons/braces and JavaScript syntax errors.
   Every diagnostic returns a translation key and, when possible, an
   automatic fix that the editor can apply.
================================================================== */

import { parser as jsParser } from '@lezer/javascript';

const HTML_VOID = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

const HTML_RAW_TEXT = new Set(['script', 'style', 'textarea', 'title']);

const CSS_PROPS = new Set([
  'align-content', 'align-items', 'align-self', 'animation', 'background', 'background-attachment',
  'background-color', 'background-image', 'background-position', 'background-repeat', 'background-size',
  'border', 'border-bottom', 'border-bottom-color', 'border-bottom-left-radius', 'border-bottom-right-radius',
  'border-bottom-style', 'border-bottom-width', 'border-collapse', 'border-color', 'border-left',
  'border-left-color', 'border-left-style', 'border-left-width', 'border-radius', 'border-right',
  'border-right-color', 'border-right-style', 'border-right-width', 'border-spacing', 'border-style',
  'border-top', 'border-top-color', 'border-top-left-radius', 'border-top-right-radius', 'border-top-style',
  'border-top-width', 'border-width', 'bottom', 'box-shadow', 'box-sizing', 'clear', 'clip', 'color',
  'column-gap', 'content', 'cursor', 'display', 'filter', 'flex', 'flex-basis', 'flex-direction', 'flex-flow',
  'flex-grow', 'flex-shrink', 'flex-wrap', 'float', 'font', 'font-family', 'font-size', 'font-style',
  'font-variant', 'font-weight', 'gap', 'grid', 'grid-area', 'grid-auto-columns', 'grid-auto-flow',
  'grid-auto-rows', 'grid-column', 'grid-column-end', 'grid-column-gap', 'grid-column-start', 'grid-gap',
  'grid-row', 'grid-row-end', 'grid-row-gap', 'grid-row-start', 'grid-template', 'grid-template-areas',
  'grid-template-columns', 'grid-template-rows', 'height', 'justify-content', 'justify-items', 'justify-self',
  'left', 'letter-spacing', 'line-height', 'list-style', 'list-style-image', 'list-style-position',
  'list-style-type', 'margin', 'margin-bottom', 'margin-left', 'margin-right', 'margin-top', 'max-height',
  'max-width', 'min-height', 'min-width', 'object-fit', 'opacity', 'order', 'outline', 'outline-color',
  'outline-style', 'outline-width', 'overflow', 'overflow-x', 'overflow-y', 'padding', 'padding-bottom',
  'padding-left', 'padding-right', 'padding-top', 'pointer-events', 'position', 'resize', 'right',
  'row-gap', 'text-align', 'text-decoration', 'text-decoration-color', 'text-decoration-line',
  'text-decoration-style', 'text-indent', 'text-overflow', 'text-shadow', 'text-transform', 'top',
  'transform', 'transform-origin', 'transition', 'transition-delay', 'transition-duration',
  'transition-property', 'transition-timing-function', 'user-select', 'vertical-align', 'visibility',
  'white-space', 'width', 'word-break', 'word-spacing', 'word-wrap', 'z-index',
]);

function makeDiag(from, to, messageKey, params = null, fix = null, severity = 'error') {
  return { from, to, severity, messageKey, params, fix };
}

/* ---------------------------------------------------------------- HTML */

export function htmlDiagnostics(text, base = 0) {
  const out = [];
  const stack = [];
  const len = text.length;
  let i = 0;

  while (i < len) {
    const lt = text.indexOf('<', i);
    if (lt === -1) break;

    if (text.startsWith('<!--', lt)) {
      const end = text.indexOf('-->', lt + 4);
      if (end === -1) {
        out.push(
          makeDiag(base + lt, base + Math.min(len, lt + 4), 'lint.html.unclosedComment', null, {
            from: base + len,
            to: base + len,
            insert: '-->',
          }),
        );
        break;
      }
      i = end + 3;
      continue;
    }

    if (text[lt + 1] === '!' || text[lt + 1] === '?') {
      const end = text.indexOf('>', lt + 2);
      i = end === -1 ? len : end + 1;
      continue;
    }

    const isClose = text[lt + 1] === '/';
    const nameStart = lt + (isClose ? 2 : 1);
    const nameMatch = /^[A-Za-z][A-Za-z0-9:-]*/.exec(text.slice(nameStart, nameStart + 64));
    if (!nameMatch) {
      i = lt + 1;
      continue;
    }
    const name = nameMatch[0];
    const lower = name.toLowerCase();

    let j = nameStart + name.length;
    let quote = null;
    for (; j < len; j += 1) {
      const ch = text[j];
      if (quote) {
        if (ch === quote) quote = null;
        continue;
      }
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '>') break;
      else if (ch === '<' && !isClose) break;
    }

    if (j >= len || text[j] !== '>') {
      const endPos = Math.min(len, nameStart + name.length);
      out.push(makeDiag(base + lt, base + Math.max(endPos, lt + 1), 'lint.html.unfinished', { tag: lower }));
      if (j <= lt) break;
      i = j;
      if (j >= len) break;
      continue;
    }

    const tagEnd = j + 1;
    const rawTag = text.slice(lt, tagEnd);
    const selfClosing = /\/\s*>$/.test(rawTag);
    i = tagEnd;

    if (isClose) {
      if (!stack.length) {
        out.push(
          makeDiag(base + lt, base + tagEnd, 'lint.html.extraClose', { tag: lower }, {
            from: base + lt,
            to: base + tagEnd,
            insert: '',
          }),
        );
        continue;
      }
      const top = stack[stack.length - 1];
      if (top.name === lower) {
        stack.pop();
        continue;
      }
      let idx = -1;
      for (let k = stack.length - 1; k >= 0; k -= 1) {
        if (stack[k].name === lower) {
          idx = k;
          break;
        }
      }
      if (idx === -1) {
        out.push(
          makeDiag(base + lt, base + tagEnd, 'lint.html.extraClose', { tag: lower }, {
            from: base + lt,
            to: base + tagEnd,
            insert: '',
          }),
        );
        continue;
      }
      const missing = stack.slice(idx + 1).reverse();
      const lineStart = text.lastIndexOf('\n', lt - 1) + 1;
      const beforeOnLine = text.slice(lineStart, lt);
      const ownLine = beforeOnLine.trim() === '';
      let insert;
      if (ownLine) {
        const indent = beforeOnLine;
        insert = `${missing.map((item) => `</${item.name}>`).join(`\n${indent}`)}\n${indent}`;
      } else {
        insert = missing.map((item) => `</${item.name}>`).join('');
      }
      missing.forEach((item, index) => {
        out.push(
          makeDiag(
            base + item.openFrom,
            base + item.openEnd,
            'lint.html.unclosed',
            { tag: item.name },
            index === 0 ? { from: base + lt, to: base + lt, insert } : null,
          ),
        );
      });
      stack.length = idx;
      continue;
    }

    if (HTML_RAW_TEXT.has(lower)) {
      // Raw text: skip the content so "<" in scripts and styles is not read as a tag.
      const closeRe = new RegExp(`</${lower}\\s*>`, 'i');
      const rest = text.slice(tagEnd);
      const match = closeRe.exec(rest);
      const innerEnd = match ? tagEnd + match.index : len;
      if (lower === 'style') {
        out.push(...cssDiagnostics(text.slice(tagEnd, innerEnd), base + tagEnd));
      } else if (lower === 'script' && !/\bsrc\s*=/i.test(rawTag)) {
        out.push(...jsDiagnostics(text.slice(tagEnd, innerEnd), base + tagEnd));
      }
      if (match) {
        i = innerEnd + match[0].length;
      } else {
        stack.push({ name: lower, openFrom: lt, openEnd: Math.min(len, lt + 1 + name.length) });
        i = len;
      }
      continue;
    }

    if (HTML_VOID.has(lower) || selfClosing) continue;
    stack.push({ name: lower, openFrom: lt, openEnd: Math.min(len, lt + 1 + name.length) });
  }

  if (stack.length) {
    const missing = stack.slice().reverse();
    const insert = `\n${missing.map((item) => `</${item.name}>`).join('\n')}`;
    missing.forEach((item, index) => {
      out.push(
        makeDiag(
          base + item.openFrom,
          base + item.openEnd,
          'lint.html.unclosed',
          { tag: item.name },
          index === 0 ? { from: base + len, to: base + len, insert } : null,
        ),
      );
    });
  }

  return out;
}

/* ----------------------------------------------------------------- CSS */

export function cssDiagnostics(text, base = 0) {
  const out = [];
  const len = text.length;
  const chars = text.split('');

  const maskRange = (start, end) => {
    for (let k = start; k < end && k < len; k += 1) {
      if (chars[k] !== '\n') chars[k] = ' ';
    }
  };

  for (let i = 0; i < len; i += 1) {
    const ch = text[i];
    if (ch === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2);
      const stop = end === -1 ? len : end + 2;
      maskRange(i, stop);
      if (end === -1) {
        out.push(
          makeDiag(base + i, base + Math.min(len, i + 2), 'lint.css.unclosedComment', null, {
            from: base + len,
            to: base + len,
            insert: '*/',
          }),
        );
        break;
      }
      i = stop - 1;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < len) {
        if (text[j] === '\\') {
          j += 2;
          continue;
        }
        if (text[j] === quote) break;
        if (text[j] === '\n') break;
        j += 1;
      }
      if (j >= len || text[j] !== quote) {
        const insertAt = Math.min(j, len);
        out.push(
          makeDiag(base + i, base + Math.min(len, i + 1), 'lint.css.unclosedString', null, {
            from: base + insertAt,
            to: base + insertAt,
            insert: quote,
          }),
        );
        maskRange(i, Math.min(j, len));
        i = j - 1;
        continue;
      }
      maskRange(i, j + 1);
      i = j;
    }
  }

  const masked = chars.join('');
  const openStack = [];
  for (let k = 0; k < masked.length; k += 1) {
    const ch = masked[k];
    if (ch === '{') openStack.push(k);
    else if (ch === '}') {
      if (!openStack.length) {
        out.push(
          makeDiag(base + k, base + k + 1, 'lint.css.extraBrace', null, {
            from: base + k,
            to: base + k + 1,
            insert: '',
          }),
        );
      } else {
        openStack.pop();
      }
    }
  }

  if (openStack.length) {
    const open = openStack[openStack.length - 1];
    let lineEnd = masked.indexOf('\n', open);
    if (lineEnd === -1) lineEnd = masked.length;
    let insertAt = len;
    while (insertAt > 0 && /\s/.test(text[insertAt - 1])) insertAt -= 1;
    out.push(
      makeDiag(base + open, base + Math.max(open + 1, lineEnd), 'lint.css.missingBrace', null, {
        from: base + insertAt,
        to: base + insertAt,
        insert: `\n${'}'.repeat(openStack.length)}`,
      }),
    );
  }

  const lines = [];
  let depth = 0;
  let lineStart = 0;
  while (lineStart <= len) {
    let lineEnd = text.indexOf('\n', lineStart);
    if (lineEnd === -1) lineEnd = len;
    const maskedLine = masked.slice(lineStart, lineEnd);
    lines.push({
      start: lineStart,
      end: lineEnd,
      text: text.slice(lineStart, lineEnd),
      depthStart: depth,
    });
    for (let k = 0; k < maskedLine.length; k += 1) {
      if (maskedLine[k] === '{') depth += 1;
      else if (maskedLine[k] === '}') depth = Math.max(0, depth - 1);
    }
    if (lineEnd === len) break;
    lineStart = lineEnd + 1;
  }

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (line.depthStart <= 0) continue;
    const code = line.text.replace(/\/\*[\s\S]*?\*\//g, '').trim();
    if (!code || code.startsWith('@') || code.startsWith('/*') || /[{}]/.test(code)) continue;
    if (code.endsWith(';') && /^[A-Za-z-]+\s*:/.test(code)) continue;

    const noColon = /^([A-Za-z-]+)\s+([^:;]+?);?$/.exec(code);
    if (noColon && CSS_PROPS.has(noColon[1].toLowerCase())) {
      const lead = line.text.length - line.text.trimStart().length;
      const propEnd = line.start + lead + noColon[1].length;
      out.push(
        makeDiag(
          base + line.start + lead,
          base + propEnd,
          'lint.css.missingColon',
          { prop: noColon[1] },
          { from: base + propEnd, to: base + propEnd, insert: ':' },
        ),
      );
      continue;
    }

    const decl = /^([A-Za-z-]+)\s*:\s*([^;]+)$/.exec(code);
    if (!decl || !CSS_PROPS.has(decl[1].toLowerCase())) continue;

    let next = index + 1;
    while (next < lines.length && lines[next].text.trim() === '') next += 1;
    if (next >= lines.length) continue;
    const nextCode = lines[next].text.replace(/\/\*[\s\S]*?\*\//g, '').trim();
    if (!nextCode || nextCode.startsWith('}') || nextCode.startsWith('@') || /\{/.test(nextCode)) continue;
    const nextDecl = /^([A-Za-z-]+)\s*:/.exec(nextCode) || /^([A-Za-z-]+)\s+[^:]+;?$/.exec(nextCode);
    if (!nextDecl || !CSS_PROPS.has(nextDecl[1].toLowerCase())) continue;

    out.push(
      makeDiag(
        base + line.start,
        base + line.end,
        'lint.css.missingSemicolon',
        null,
        { from: base + line.end, to: base + line.end, insert: ';' },
      ),
    );
  }

  return out;
}

/* ------------------------------------------------------------------ JS */

export function jsDiagnostics(text, base = 0) {
  const out = [];
  const len = text.length;
  const brackets = [];
  let quote = null;

  for (let i = 0; i < len; i += 1) {
    const ch = text[i];
    if (quote) {
      if (ch === '\\') {
        i += 1;
        continue;
      }
      if (ch === quote) quote = null;
      else if (ch === '\n' && quote !== '`') {
        out.push(
          makeDiag(base + Math.max(0, i - 1), base + i, 'lint.js.unclosedString', null, {
            from: base + i,
            to: base + i,
            insert: quote,
          }),
        );
        quote = null;
      }
      continue;
    }
    if (ch === '/' && text[i + 1] === '/') {
      const nl = text.indexOf('\n', i);
      i = nl === -1 ? len : nl - 1;
      continue;
    }
    if (ch === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2);
      i = end === -1 ? len : end + 1;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      quote = ch;
      continue;
    }
    if (ch === '(' || ch === '{' || ch === '[') brackets.push({ ch, pos: i });
    else if (ch === ')' || ch === '}' || ch === ']') {
      const expected = ch === ')' ? '(' : ch === '}' ? '{' : '[';
      if (!brackets.length || brackets[brackets.length - 1].ch !== expected) {
        out.push(
          makeDiag(base + i, base + i + 1, 'lint.js.extraBracket', { ch }, {
            from: base + i,
            to: base + i + 1,
            insert: '',
          }),
        );
      } else {
        brackets.pop();
      }
    }
  }

  if (quote) {
    out.push(
      makeDiag(base + len, base + len, 'lint.js.unclosedString', null, {
        from: base + len,
        to: base + len,
        insert: quote,
      }),
    );
  }

  if (brackets.length) {
    const missing = brackets
      .slice()
      .reverse()
      .map((item) => (item.ch === '(' ? ')' : item.ch === '{' ? '}' : ']'))
      .join('');
    const top = brackets[brackets.length - 1];
    out.push(
      makeDiag(base + top.pos, base + top.pos + 1, 'lint.js.unclosedBracket', { ch: top.ch }, {
        from: base + len,
        to: base + len,
        insert: missing,
      }),
    );
  }

  if (!out.length) {
    let tree = null;
    try {
      tree = jsParser.parse(text);
    } catch {
      tree = null;
    }
    if (tree) {
      const seen = new Set();
      tree.iterate({
        enter(node) {
          if (!node.type.isError) return;
          const pos = node.from;
          if (seen.has(pos)) return;
          seen.add(pos);
          const from = Math.min(pos, len);
          const to = node.to > node.from ? Math.min(node.to, len) : Math.min(len, from + 1);
          out.push(makeDiag(base + from, base + Math.max(to, from + (from < len ? 1 : 0)), 'lint.js.syntax'));
        },
      });
    }
  }

  return out;
}

/* ------------------------------------------------------------- Dispatch */

export function getDiagnostics(text, language) {
  const source = String(text ?? '');
  if (language === 'css') return cssDiagnostics(source);
  if (language === 'javascript' || language === 'js') return jsDiagnostics(source);
  return htmlDiagnostics(source);
}

export function getQuickFixes(text, language) {
  const source = String(text ?? '');
  const diagnostics = getDiagnostics(source, language);
  const seen = new Set();
  const fixes = [];
  for (const diag of diagnostics) {
    if (!diag.fix) continue;
    const fix = diag.fix;
    const key = `${fix.from}:${fix.to}:${fix.insert}`;
    if (seen.has(key)) continue;
    seen.add(key);
    fixes.push({ from: fix.from, to: fix.to, insert: fix.insert });
  }
  fixes.sort((a, b) => a.from - b.from || a.to - b.to);
  const result = [];
  let lastEnd = -1;
  for (const fix of fixes) {
    if (fix.from < lastEnd) continue;
    const previous = result[result.length - 1];
    if (previous && previous.from === previous.to && fix.from === previous.to && fix.to === fix.from) {
      previous.insert += fix.insert;
      continue;
    }
    result.push({ ...fix });
    lastEnd = Math.max(lastEnd, fix.to);
  }
  return result;
}
