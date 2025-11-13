import * as jsBeautify from 'js-beautify';
import { HTMLFormatterOptions, ValidationResult, ValidationError } from '../../models/types';

export class HTMLFormatter {
  public static format(content: string, options: Partial<HTMLFormatterOptions> = {}): string {
    const {
      indentation = 2,
      wrapLineLength = 120,
      preserveNewlines = true,
      preserveInlineElements = true,
    } = options;

    try {
      const beautifyOptions: jsBeautify.HTMLBeautifyOptions = {
        indent_size: indentation === 'tab' ? 1 : (indentation as number),
        indent_char: indentation === 'tab' ? '\t' : ' ',
        wrap_line_length: wrapLineLength,
        preserve_newlines: preserveNewlines,
        max_preserve_newlines: preserveNewlines ? 2 : 0,
        indent_inner_html: true,
        inline: preserveInlineElements ? ['a', 'span', 'strong', 'em', 'b', 'i'] : [],
        unformatted: ['code', 'pre'],
        content_unformatted: ['pre', 'textarea'],
      };

      return jsBeautify.html(content, beautifyOptions);
    } catch (error) {
      throw new Error(`HTML formatting failed: ${(error as Error).message}`);
    }
  }

  public static minify(content: string): string {
    // Remove comments, extra whitespace, and newlines
    return content
      .replace(/<!--[\s\S]*?-->/g, '') // Remove comments
      .replace(/\s+/g, ' ') // Replace multiple spaces with single space
      .replace(/>\s+</g, '><') // Remove spaces between tags
      .trim();
  }

  public static validate(content: string): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationError[] = [];

    // Basic HTML validation
    const lines = content.split('\n');
    const tagStack: { tag: string; line: number }[] = [];
    const selfClosingTags = new Set([
      'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
      'link', 'meta', 'param', 'source', 'track', 'wbr',
    ]);

    lines.forEach((line, index) => {
      const lineNum = index + 1;

      // Find opening tags
      const openingTagRegex = /<(\w+)[^>]*>/g;
      let match;

      while ((match = openingTagRegex.exec(line)) !== null) {
        const tagName = match[1].toLowerCase();
        if (!selfClosingTags.has(tagName) && !line.includes(`</${tagName}>`)) {
          tagStack.push({ tag: tagName, line: lineNum });
        }
      }

      // Find closing tags
      const closingTagRegex = /<\/(\w+)>/g;
      while ((match = closingTagRegex.exec(line)) !== null) {
        const tagName = match[1].toLowerCase();
        const lastOpen = tagStack[tagStack.length - 1];

        if (!lastOpen) {
          errors.push({
            line: lineNum,
            column: match.index + 1,
            message: `Unexpected closing tag: ${tagName}`,
            severity: 'error',
            code: 'UNEXPECTED_CLOSING_TAG',
          });
        } else if (lastOpen.tag !== tagName) {
          errors.push({
            line: lineNum,
            column: match.index + 1,
            message: `Mismatched closing tag: expected ${lastOpen.tag}, found ${tagName}`,
            severity: 'error',
            code: 'MISMATCHED_TAG',
          });
        } else {
          tagStack.pop();
        }
      }
    });

    // Check for unclosed tags
    tagStack.forEach(({ tag, line }) => {
      errors.push({
        line,
        column: 1,
        message: `Unclosed tag: ${tag}`,
        severity: 'error',
        code: 'UNCLOSED_TAG',
      });
    });

    // Check for DOCTYPE
    if (!content.toLowerCase().includes('<!doctype')) {
      warnings.push({
        line: 1,
        column: 1,
        message: 'Missing DOCTYPE declaration',
        severity: 'warning',
        code: 'MISSING_DOCTYPE',
      });
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      message: errors.length === 0 ? 'HTML is valid' : 'HTML has validation errors',
    };
  }

  public static escape(content: string): string {
    return content
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  public static unescape(content: string): string {
    return content
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
  }
}
