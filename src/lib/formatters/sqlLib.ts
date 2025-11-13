import { format } from 'sql-formatter';
import { SQLFormatterOptions } from '../../models/types';

export class SQLFormatter {
  public static format(content: string, options: Partial<SQLFormatterOptions> = {}): string {
    const {
      keywordCase = 'upper',
      indentSize = 2,
      database = 'generic',
    } = options;

    try {
      // Map our database types to sql-formatter's language types
      const languageMap: { [key: string]: string } = {
        mysql: 'mysql',
        postgresql: 'postgresql',
        sqlserver: 'tsql',
        oracle: 'plsql',
        generic: 'sql',
      };

      const language = languageMap[database] || 'sql';

      return format(content, {
        language: language as any,
        keywordCase: keywordCase as any,
        indentStyle: 'standard',
        tabWidth: indentSize,
        linesBetweenQueries: 2,
      });
    } catch (error) {
      throw new Error(`SQL formatting failed: ${(error as Error).message}`);
    }
  }

  public static escape(content: string): string {
    // Escape single quotes for SQL strings
    return content.replace(/'/g, "''");
  }

  public static unescape(content: string): string {
    // Unescape SQL strings
    return content.replace(/''/g, "'");
  }
}
