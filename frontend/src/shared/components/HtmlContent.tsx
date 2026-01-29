import React, { useMemo } from 'react';

type AllowedTag = 'br' | 'b' | 'strong' | 'i' | 'em' | 'u' | 'span';

const ALLOWED_TAGS = new Set<AllowedTag>(['br', 'b', 'strong', 'i', 'em', 'u', 'span']);
const ALLOWED_SPAN_CLASSES = new Set<string>(['highlight-mention']);

function sanitizeLimitedHtml(inputHtml: string): string {
  // Use browser DOM APIs to parse/sanitize. This runs in the client.
  const parser = new DOMParser();
  const doc = parser.parseFromString(inputHtml, 'text/html');

  const sanitizeNode = (node: Node): void => {
    switch (node.nodeType) {
      case Node.ELEMENT_NODE: {
        const el = node as Element;
        const tag = el.tagName.toLowerCase();

        if (!ALLOWED_TAGS.has(tag as AllowedTag)) {
          // Replace disallowed elements with plain text to preserve readability.
          const text = doc.createTextNode(el.textContent ?? '');
          el.replaceWith(text);
          return;
        }

        // Strip all attributes; allow a safe class on a span for mention highlighting.
        for (const attr of Array.from(el.attributes)) {
          el.removeAttribute(attr.name);
        }

        if (tag === 'span') {
          // Restore only safe class name(s)
          const originalClass = (node as HTMLElement).className || '';
          const safeClasses = originalClass
            .split(/\s+/)
            .map((c) => c.trim())
            .filter((c) => !!c && ALLOWED_SPAN_CLASSES.has(c));
          if (safeClasses.length > 0) {
            el.setAttribute('class', safeClasses.join(' '));
          }
        }

        // Sanitize children after potential replacements.
        for (const child of Array.from(el.childNodes)) {
          sanitizeNode(child);
        }
        return;
      }
      case Node.COMMENT_NODE: {
        node.parentNode?.removeChild(node);
        return;
      }
      default:
        // Text nodes are safe; other node types removed.
        if (node.nodeType !== Node.TEXT_NODE) {
          node.parentNode?.removeChild(node);
        }
    }
  };

  for (const child of Array.from(doc.body.childNodes)) {
    sanitizeNode(child);
  }

  return doc.body.innerHTML;
}

export interface HtmlContentProps {
  html?: string | null;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

/**
 * Renders a limited/sanitized subset of HTML for API-provided note content.
 * Allowed tags: br, b/strong, i/em, u, span.highlight-mention
 */
export const HtmlContent: React.FC<HtmlContentProps> = ({ html, className, as = 'div' }) => {
  const sanitized = useMemo(() => {
    const value = html ?? '';
    if (!value.trim()) return '';
    return sanitizeLimitedHtml(value);
  }, [html]);

  const Comp = as as any;

  if (!sanitized) {
    return null;
  }

  return <Comp className={className} dangerouslySetInnerHTML={{ __html: sanitized }} />;
};

export default HtmlContent;


