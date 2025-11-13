import { JSONFormatterOptions, ValidationResult, ValidationError } from '../../models/types';

export class JSONFormatter {
  public static format(content: string, options: Partial<JSONFormatterOptions> = {}): string {
    const {
      indentation = 2,
      sortKeys = false,
      trailingComma = false,
    } = options;

    try {
      const parsed = JSON.parse(content);
      const sortedData = sortKeys ? this.sortObjectKeys(parsed) : parsed;

      if (indentation === 'compact') {
        return JSON.stringify(sortedData);
      }

      if (indentation === 'js-escaped') {
        return JSON.stringify(sortedData).replace(/"/g, '\\"');
      }

      const indent = indentation === 'tab' ? '\t' : ' '.repeat(indentation as number);
      let formatted = JSON.stringify(sortedData, null, indent);

      if (trailingComma) {
        formatted = this.addTrailingCommas(formatted);
      }

      return formatted;
    } catch (error) {
      throw new Error(`Invalid JSON: ${(error as Error).message}`);
    }
  }

  public static minify(content: string): string {
    try {
      const parsed = JSON.parse(content);
      return JSON.stringify(parsed);
    } catch (error) {
      throw new Error(`Invalid JSON: ${(error as Error).message}`);
    }
  }

  public static validate(content: string): ValidationResult {
    const errors: ValidationError[] = [];

    try {
      JSON.parse(content);
      return {
        valid: true,
        errors: [],
        warnings: [],
        message: 'JSON is valid',
      };
    } catch (error) {
      const err = error as any;
      const message = err.message || 'Unknown error';

      // Try to extract line and column information
      const match = message.match(/position (\d+)/);
      let line = 1;
      let column = 1;

      if (match) {
        const position = parseInt(match[1], 10);
        const lines = content.substring(0, position).split('\n');
        line = lines.length;
        column = lines[lines.length - 1].length + 1;
      }

      errors.push({
        line,
        column,
        message,
        severity: 'error',
        code: 'JSON_PARSE_ERROR',
      });

      return {
        valid: false,
        errors,
        warnings: [],
        message: 'JSON validation failed',
      };
    }
  }

  public static escape(content: string): string {
    return content
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r')
      .replace(/\t/g, '\\t')
      .replace(/\f/g, '\\f')
      .replace(/\b/g, '\\b');
  }

  public static unescape(content: string): string {
    return content
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, '\\')
      .replace(/\\n/g, '\n')
      .replace(/\\r/g, '\r')
      .replace(/\\t/g, '\t')
      .replace(/\\f/g, '\f')
      .replace(/\\b/g, '\b');
  }

  private static sortObjectKeys(obj: any): any {
    if (obj === null || typeof obj !== 'object') {
      return obj;
    }

    if (Array.isArray(obj)) {
      return obj.map(item => this.sortObjectKeys(item));
    }

    return Object.keys(obj)
      .sort()
      .reduce((result: any, key: string) => {
        result[key] = this.sortObjectKeys(obj[key]);
        return result;
      }, {});
  }

  private static addTrailingCommas(json: string): string {
    // Add trailing commas to arrays and objects (JSON5 style)
    return json
      .replace(/([}\]])\n(\s*[}\]])/g, '$1,\n$2')
      .replace(/"\n(\s*[}\]])/g, '",\n$1')
      .replace(/(\d)\n(\s*[}\]])/g, '$1,\n$2')
      .replace(/(true|false|null)\n(\s*[}\]])/g, '$1,\n$2');
  }
}
