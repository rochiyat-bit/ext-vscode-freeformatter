export interface FormatterOptions {
  indentation?: number | 'tab';
  sortKeys?: boolean;
  preserveNewlines?: boolean;
  quoteType?: 'single' | 'double';
  trailingComma?: boolean;
  wrapLineLength?: number;
  selfClosingTag?: boolean;
}

export interface JSONFormatterOptions {
  indentation?: 2 | 3 | 4 | 'tab' | 'compact' | 'js-escaped';
  sortKeys?: boolean;
  trailingComma?: boolean;
}

export interface HTMLFormatterOptions extends FormatterOptions {
  preserveInlineElements?: boolean;
  autoCloseTags?: boolean;
}

export interface XMLFormatterOptions extends FormatterOptions {
  selfClosingTag?: boolean;
  xmlDeclaration?: boolean;
}

export interface SQLFormatterOptions {
  keywordCase?: 'upper' | 'lower' | 'capitalize';
  indentSize?: number;
  database?: 'mysql' | 'postgresql' | 'sqlserver' | 'oracle' | 'generic';
}

export interface ValidationError {
  line: number;
  column: number;
  message: string;
  severity: 'error' | 'warning';
  code?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
  message?: string;
}

export interface ConversionOptions {
  preserveOrder?: boolean;
  prettyPrint?: boolean;
  indentation?: number;
  attributePrefix?: string;
  textNodeName?: string;
}

export interface EncoderOptions {
  encoding?: 'utf8' | 'utf16' | 'iso-8859-1' | 'windows-1252';
  format?: 'hex' | 'base64';
}

export interface HashOptions {
  algorithm: 'md5' | 'sha1' | 'sha256' | 'sha384' | 'sha512';
  encoding?: 'hex' | 'base64';
}

export interface RegexTestResult {
  matches: RegexMatch[];
  totalMatches: number;
  groups?: string[][];
}

export interface RegexMatch {
  text: string;
  start: number;
  end: number;
  groups?: string[];
}

export interface ToolCategory {
  id: string;
  label: string;
  icon: string;
  tools: Tool[];
}

export interface Tool {
  id: string;
  label: string;
  description: string;
  command: string;
  category: string;
  icon?: string;
  languages?: string[];
}

export interface FreeFormatterConfig {
  json: {
    defaultIndentation: number;
    sortKeys: boolean;
    trailingComma: boolean;
  };
  html: {
    indentSize: number;
    wrapLineLength: number;
    preserveNewlines: boolean;
  };
  xml: {
    indentSize: number;
    selfClosingTag: boolean;
  };
  sql: {
    keywordCase: 'upper' | 'lower' | 'capitalize';
    indentSize: number;
  };
  general: {
    autoFormat: boolean;
    showNotifications: boolean;
    theme: 'auto' | 'light' | 'dark';
  };
}

export interface WebviewMessage {
  command: string;
  data?: any;
}
