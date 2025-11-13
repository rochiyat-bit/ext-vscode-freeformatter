import { ToolCategory } from './types';

export const EXTENSION_ID = 'freeformatter-pro';
export const EXTENSION_NAME = 'FreeFormatter Pro';
export const OUTPUT_CHANNEL_NAME = 'FreeFormatter';

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'formatters',
    label: 'Formatters & Beautifiers',
    icon: '📝',
    tools: [
      {
        id: 'json-format',
        label: 'JSON Formatter',
        description: 'Format and beautify JSON',
        command: 'freeformatter.json.format',
        category: 'formatters',
        languages: ['json', 'jsonc'],
      },
      {
        id: 'html-format',
        label: 'HTML Formatter',
        description: 'Format and beautify HTML',
        command: 'freeformatter.html.format',
        category: 'formatters',
        languages: ['html'],
      },
      {
        id: 'xml-format',
        label: 'XML Formatter',
        description: 'Format and beautify XML',
        command: 'freeformatter.xml.format',
        category: 'formatters',
        languages: ['xml'],
      },
      {
        id: 'sql-format',
        label: 'SQL Formatter',
        description: 'Format and beautify SQL',
        command: 'freeformatter.sql.format',
        category: 'formatters',
        languages: ['sql'],
      },
      {
        id: 'js-beautify',
        label: 'JavaScript Beautifier',
        description: 'Beautify JavaScript code',
        command: 'freeformatter.js.beautify',
        category: 'formatters',
        languages: ['javascript', 'typescript'],
      },
      {
        id: 'css-beautify',
        label: 'CSS Beautifier',
        description: 'Beautify CSS code',
        command: 'freeformatter.css.beautify',
        category: 'formatters',
        languages: ['css', 'scss', 'sass'],
      },
    ],
  },
  {
    id: 'validators',
    label: 'Validators',
    icon: '✅',
    tools: [
      {
        id: 'json-validate',
        label: 'JSON Validator',
        description: 'Validate JSON against RFC 4627',
        command: 'freeformatter.json.validate',
        category: 'validators',
        languages: ['json', 'jsonc'],
      },
      {
        id: 'html-validate',
        label: 'HTML Validator',
        description: 'Validate HTML against W3C standards',
        command: 'freeformatter.html.validate',
        category: 'validators',
        languages: ['html'],
      },
      {
        id: 'xml-validate',
        label: 'XML Validator',
        description: 'Validate XML against XSD',
        command: 'freeformatter.xml.validate',
        category: 'validators',
        languages: ['xml'],
      },
    ],
  },
  {
    id: 'minifiers',
    label: 'Minifiers',
    icon: '📦',
    tools: [
      {
        id: 'json-minify',
        label: 'JSON Minifier',
        description: 'Minify JSON',
        command: 'freeformatter.json.minify',
        category: 'minifiers',
        languages: ['json', 'jsonc'],
      },
      {
        id: 'html-minify',
        label: 'HTML Minifier',
        description: 'Minify HTML',
        command: 'freeformatter.html.minify',
        category: 'minifiers',
        languages: ['html'],
      },
      {
        id: 'js-minify',
        label: 'JavaScript Minifier',
        description: 'Minify JavaScript',
        command: 'freeformatter.js.minify',
        category: 'minifiers',
        languages: ['javascript'],
      },
      {
        id: 'css-minify',
        label: 'CSS Minifier',
        description: 'Minify CSS',
        command: 'freeformatter.css.minify',
        category: 'minifiers',
        languages: ['css'],
      },
    ],
  },
  {
    id: 'converters',
    label: 'Converters',
    icon: '🔄',
    tools: [
      {
        id: 'xml-to-json',
        label: 'XML to JSON',
        description: 'Convert XML to JSON',
        command: 'freeformatter.convert.xmlToJson',
        category: 'converters',
      },
      {
        id: 'json-to-xml',
        label: 'JSON to XML',
        description: 'Convert JSON to XML',
        command: 'freeformatter.convert.jsonToXml',
        category: 'converters',
      },
      {
        id: 'yaml-to-json',
        label: 'YAML to JSON',
        description: 'Convert YAML to JSON',
        command: 'freeformatter.convert.yamlToJson',
        category: 'converters',
      },
      {
        id: 'json-to-yaml',
        label: 'JSON to YAML',
        description: 'Convert JSON to YAML',
        command: 'freeformatter.convert.jsonToYaml',
        category: 'converters',
      },
    ],
  },
  {
    id: 'encoders',
    label: 'Encoders & Decoders',
    icon: '🔐',
    tools: [
      {
        id: 'url-encode',
        label: 'URL Encoder/Decoder',
        description: 'Encode or decode URLs',
        command: 'freeformatter.encode.url',
        category: 'encoders',
      },
      {
        id: 'base64-encode',
        label: 'Base64 Encoder/Decoder',
        description: 'Encode or decode Base64',
        command: 'freeformatter.encode.base64',
        category: 'encoders',
      },
    ],
  },
  {
    id: 'escapers',
    label: 'Escapers',
    icon: '🔒',
    tools: [
      {
        id: 'html-escape',
        label: 'HTML Escape/Unescape',
        description: 'Escape or unescape HTML entities',
        command: 'freeformatter.escape.html',
        category: 'escapers',
      },
      {
        id: 'xml-escape',
        label: 'XML Escape/Unescape',
        description: 'Escape or unescape XML special characters',
        command: 'freeformatter.escape.xml',
        category: 'escapers',
      },
      {
        id: 'json-escape',
        label: 'JSON Escape/Unescape',
        description: 'Escape or unescape JSON strings',
        command: 'freeformatter.json.escape',
        category: 'escapers',
      },
      {
        id: 'sql-escape',
        label: 'SQL Escape/Unescape',
        description: 'Escape or unescape SQL strings',
        command: 'freeformatter.sql.escape',
        category: 'escapers',
      },
    ],
  },
  {
    id: 'testers',
    label: 'Testers',
    icon: '🧪',
    tools: [
      {
        id: 'regex-test',
        label: 'Regex Tester',
        description: 'Test regular expressions',
        command: 'freeformatter.test.regex',
        category: 'testers',
      },
      {
        id: 'xpath-test',
        label: 'XPath Tester',
        description: 'Test XPath expressions',
        command: 'freeformatter.xml.xpath',
        category: 'testers',
      },
    ],
  },
  {
    id: 'generators',
    label: 'Generators',
    icon: '🎲',
    tools: [
      {
        id: 'uuid-generate',
        label: 'UUID Generator',
        description: 'Generate UUIDs',
        command: 'freeformatter.generate.uuid',
        category: 'generators',
      },
      {
        id: 'lorem-generate',
        label: 'Lorem Ipsum Generator',
        description: 'Generate Lorem Ipsum text',
        command: 'freeformatter.generate.lorem',
        category: 'generators',
      },
    ],
  },
  {
    id: 'cryptography',
    label: 'Cryptography',
    icon: '🔑',
    tools: [
      {
        id: 'hash-generate',
        label: 'Hash Generator',
        description: 'Generate message digests (MD5, SHA, etc.)',
        command: 'freeformatter.crypto.hash',
        category: 'cryptography',
      },
    ],
  },
  {
    id: 'utilities',
    label: 'Utilities',
    icon: '🛠️',
    tools: [],
  },
];

export const DEFAULT_FORMATTER_OPTIONS = {
  json: {
    indentation: 2,
    sortKeys: false,
    trailingComma: false,
  },
  html: {
    indentSize: 2,
    wrapLineLength: 120,
    preserveNewlines: true,
  },
  xml: {
    indentSize: 2,
    selfClosingTag: true,
  },
  sql: {
    keywordCase: 'upper' as const,
    indentSize: 2,
  },
};
