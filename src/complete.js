/* ==================================================================
   Autocomplete lists for HTML tags and attributes, CSS properties and
   common JavaScript words.
================================================================== */

const HTML_TAGS = [
  'a', 'abbr', 'address', 'article', 'aside', 'audio', 'b', 'blockquote', 'body', 'br', 'button', 'canvas',
  'caption', 'code', 'col', 'colgroup', 'dd', 'del', 'details', 'dialog', 'div', 'dl', 'dt', 'em', 'fieldset',
  'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'head', 'header', 'hr', 'html',
  'i', 'iframe', 'img', 'input', 'ins', 'label', 'legend', 'li', 'link', 'main', 'mark', 'meta', 'nav',
  'noscript', 'ol', 'option', 'p', 'pre', 'q', 'script', 'section', 'select', 'small', 'source', 'span',
  'strong', 'style', 'sub', 'summary', 'sup', 'table', 'tbody', 'td', 'textarea', 'tfoot', 'th', 'thead',
  'time', 'title', 'tr', 'u', 'ul', 'video',
];

const HTML_ATTRS = [
  'alt', 'action', 'autocomplete', 'autoplay', 'charset', 'checked', 'class', 'cols', 'colspan', 'content',
  'controls', 'disabled', 'for', 'height', 'href', 'id', 'lang', 'max', 'maxlength', 'method', 'min',
  'multiple', 'name', 'placeholder', 'readonly', 'rel', 'required', 'rows', 'rowspan', 'selected', 'src',
  'srcset', 'step', 'style', 'target', 'title', 'type', 'value', 'width',
];

const CSS_PROPERTIES = [
  'align-content', 'align-items', 'align-self', 'animation', 'background', 'background-color',
  'background-image', 'background-position', 'background-repeat', 'background-size', 'border', 'border-bottom',
  'border-bottom-color', 'border-bottom-left-radius', 'border-bottom-right-radius', 'border-bottom-width',
  'border-collapse', 'border-color', 'border-left', 'border-left-color', 'border-left-width', 'border-radius',
  'border-right', 'border-right-color', 'border-right-width', 'border-style', 'border-top', 'border-top-color',
  'border-top-left-radius', 'border-top-right-radius', 'border-top-width', 'border-width', 'bottom',
  'box-shadow', 'box-sizing', 'clear', 'color', 'column-gap', 'content', 'cursor', 'display', 'filter',
  'flex', 'flex-basis', 'flex-direction', 'flex-flow', 'flex-grow', 'flex-shrink', 'flex-wrap', 'float',
  'font', 'font-family', 'font-size', 'font-style', 'font-weight', 'gap', 'grid', 'grid-area',
  'grid-column', 'grid-gap', 'grid-row', 'grid-template', 'grid-template-areas', 'grid-template-columns',
  'grid-template-rows', 'height', 'justify-content', 'justify-items', 'justify-self', 'left', 'letter-spacing',
  'line-height', 'list-style', 'list-style-type', 'margin', 'margin-bottom', 'margin-left', 'margin-right',
  'margin-top', 'max-height', 'max-width', 'min-height', 'min-width', 'object-fit', 'opacity', 'order',
  'outline', 'overflow', 'overflow-x', 'overflow-y', 'padding', 'padding-bottom', 'padding-left',
  'padding-right', 'padding-top', 'pointer-events', 'position', 'right', 'row-gap', 'text-align',
  'text-decoration', 'text-indent', 'text-overflow', 'text-shadow', 'text-transform', 'top', 'transform',
  'transition', 'transition-duration', 'transition-property', 'vertical-align', 'visibility', 'white-space',
  'width', 'word-break', 'word-spacing', 'z-index',
];

const JS_WORDS = [
  { label: 'alert', type: 'function' },
  { label: 'break', type: 'keyword' },
  { label: 'case', type: 'keyword' },
  { label: 'catch', type: 'keyword' },
  { label: 'class', type: 'keyword' },
  { label: 'const', type: 'keyword' },
  { label: 'continue', type: 'keyword' },
  { label: 'document', type: 'variable' },
  { label: 'else', type: 'keyword' },
  { label: 'false', type: 'keyword' },
  { label: 'for', type: 'keyword' },
  { label: 'forEach', type: 'method' },
  { label: 'function', type: 'keyword' },
  { label: 'if', type: 'keyword' },
  { label: 'innerHTML', type: 'property' },
  { label: 'let', type: 'keyword' },
  { label: 'Math', type: 'variable' },
  { label: 'new', type: 'keyword' },
  { label: 'null', type: 'keyword' },
  { label: 'Number', type: 'variable' },
  { label: 'parseFloat', type: 'function' },
  { label: 'parseInt', type: 'function' },
  { label: 'prompt', type: 'function' },
  { label: 'return', type: 'keyword' },
  { label: 'String', type: 'variable' },
  { label: 'switch', type: 'keyword' },
  { label: 'textContent', type: 'property' },
  { label: 'this', type: 'keyword' },
  { label: 'true', type: 'keyword' },
  { label: 'typeof', type: 'keyword' },
  { label: 'undefined', type: 'keyword' },
  { label: 'value', type: 'property' },
  { label: 'var', type: 'keyword' },
  { label: 'while', type: 'keyword' },
  { label: 'window', type: 'variable' },
];

const JS_MEMBERS = [
  { label: 'addEventListener', type: 'method' },
  { label: 'appendChild', type: 'method' },
  { label: 'classList', type: 'property' },
  { label: 'click', type: 'method' },
  { label: 'createElement', type: 'method' },
  { label: 'focus', type: 'method' },
  { label: 'forEach', type: 'method' },
  { label: 'getAttribute', type: 'method' },
  { label: 'getElementById', type: 'method' },
  { label: 'getElementsByClassName', type: 'method' },
  { label: 'getElementsByTagName', type: 'method' },
  { label: 'includes', type: 'method' },
  { label: 'innerHTML', type: 'property' },
  { label: 'innerText', type: 'property' },
  { label: 'length', type: 'property' },
  { label: 'map', type: 'method' },
  { label: 'push', type: 'method' },
  { label: 'querySelector', type: 'method' },
  { label: 'querySelectorAll', type: 'method' },
  { label: 'removeAttribute', type: 'method' },
  { label: 'setAttribute', type: 'method' },
  { label: 'style', type: 'property' },
  { label: 'textContent', type: 'property' },
  { label: 'toFixed', type: 'method' },
  { label: 'toString', type: 'method' },
  { label: 'value', type: 'property' },
];

const HTML_TAG_OPTIONS = HTML_TAGS.map((label) => ({ label, type: 'keyword', detail: 'tag' }));

function attributeApply(label) {
  return (targetView, _completion, from, to) => {
    const text = `${label}=""`;
    targetView.dispatch({
      changes: { from, to, insert: text },
      selection: { anchor: from + label.length + 2 },
    });
  };
}

const HTML_ATTR_OPTIONS = HTML_ATTRS.map((label) => ({
  label,
  type: 'property',
  detail: 'attr',
  apply: attributeApply(label),
}));

const CSS_OPTIONS = CSS_PROPERTIES.map((label) => ({
  label,
  type: 'property',
  detail: 'CSS',
  apply: `${label}: `,
}));

const JS_OPTIONS = [
  ...JS_WORDS,
  { label: 'console.log', type: 'function', apply: 'console.log()' },
  { label: 'console.error', type: 'function', apply: 'console.error()' },
  { label: 'document.getElementById', type: 'function', apply: 'document.getElementById("")' },
  { label: 'document.querySelector', type: 'function', apply: 'document.querySelector("")' },
  { label: 'addEventListener', type: 'method', apply: 'addEventListener("", function () {\n  \n});' },
];

function insideCssBlock(docText) {
  const open = docText.lastIndexOf('{');
  const close = docText.lastIndexOf('}');
  return open !== -1 && open > close;
}

/**
 * Build a CodeMirror completion source for one editor language.
 * @param {string} language 'html' | 'css' | 'javascript'
 */
export function makeCompletionSource(language) {
  return (context) => {
    const wordPattern = language === 'javascript' ? /[\w$]+/ : /[\w-]+/;
    const word = context.matchBefore(wordPattern);
    if (!word || (word.from === word.to && !context.explicit)) return null;

    if (language === 'css') {
      const before = context.state.doc.sliceString(0, word.from);
      if (!insideCssBlock(before)) return null;
      const open = before.lastIndexOf('{');
      const statement = before.slice(open + 1);
      const lastBreak = Math.max(statement.lastIndexOf(';'), statement.lastIndexOf('{'));
      if (statement.slice(lastBreak + 1).includes(':')) return null;
      return { from: word.from, options: CSS_OPTIONS, validFor: /^[\w-]*$/ };
    }

    if (language === 'javascript') {
      const before = context.state.doc.sliceString(0, word.from);
      const options = before.endsWith('.') ? JS_MEMBERS : JS_OPTIONS;
      return { from: word.from, options, validFor: /^[\w$]*$/ };
    }

    const charBefore = word.from > 0 ? context.state.doc.sliceString(word.from - 1, word.from) : '';
    if (charBefore === '<') {
      return { from: word.from, options: HTML_TAG_OPTIONS, validFor: /^[\w-]*$/ };
    }
    const before = context.state.doc.sliceString(0, word.from);
    const lastOpen = before.lastIndexOf('<');
    const lastClose = before.lastIndexOf('>');
    if (lastOpen > lastClose && /\s/.test(charBefore)) {
      return { from: word.from, options: HTML_ATTR_OPTIONS, validFor: /^[\w-]*$/ };
    }
    return null;
  };
}
