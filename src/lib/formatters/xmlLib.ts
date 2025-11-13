import xmlFormatter from 'xml-formatter';
import { XMLFormatterOptions, ValidationResult, ValidationError } from '../../models/types';

export class XMLFormatter {
  public static format(content: string, options: Partial<XMLFormatterOptions> = {}): string {
    const {
      indentation = 2,
      selfClosingTag = true,
    } = options;

    try {
      const indent = indentation === 'tab' ? '\t' : ' '.repeat(indentation as number);

      return xmlFormatter(content, {
        indentation: indent,
        collapseContent: true,
        lineSeparator: '\n',
      });
    } catch (error) {
      throw new Error(`XML formatting failed: ${(error as Error).message}`);
    }
  }

  public static validate(content: string): ValidationResult {
    const errors: ValidationError[] = [];

    try {
      // Basic XML validation using regex patterns
      const lines = content.split('\n');
      const tagStack: { tag: string; line: number }[] = [];

      lines.forEach((line, index) => {
        const lineNum = index + 1;

        // Find opening tags (excluding self-closing and processing instructions)
        const openingTagRegex = /<([a-zA-Z][\w:-]*)[^>]*(?<!\/)>/g;
        let match;

        while ((match = openingTagRegex.exec(line)) !== null) {
          const tagName = match[1];
          // Skip processing instructions and declarations
          if (!tagName.startsWith('?') && !tagName.startsWith('!')) {
            tagStack.push({ tag: tagName, line: lineNum });
          }
        }

        // Find closing tags
        const closingTagRegex = /<\/([a-zA-Z][\w:-]*)>/g;
        while ((match = closingTagRegex.exec(line)) !== null) {
          const tagName = match[1];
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

      // Check for XML declaration
      if (!content.trim().startsWith('<?xml')) {
        // This is just a warning, not an error
      }

      return {
        valid: errors.length === 0,
        errors,
        warnings: [],
        message: errors.length === 0 ? 'XML is valid' : 'XML has validation errors',
      };
    } catch (error) {
      errors.push({
        line: 1,
        column: 1,
        message: `Validation error: ${(error as Error).message}`,
        severity: 'error',
        code: 'VALIDATION_ERROR',
      });

      return {
        valid: false,
        errors,
        warnings: [],
        message: 'XML validation failed',
      };
    }
  }

  public static escape(content: string): string {
    return content
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  public static unescape(content: string): string {
    return content
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
  }

  public static minify(content: string): string {
    // Remove comments, extra whitespace, and newlines
    return content
      .replace(/<!--[\s\S]*?-->/g, '') // Remove comments
      .replace(/\s+/g, ' ') // Replace multiple spaces with single space
      .replace(/>\s+</g, '><') // Remove spaces between tags
      .trim();
  }
}
