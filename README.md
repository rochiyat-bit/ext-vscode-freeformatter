# FreeFormatter Pro - 50+ Dev Tools for VSCode

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

Complete suite of formatters, validators, converters, encoders, generators, and utilities for developers - all within VSCode!

## Features

FreeFormatter Pro brings all the power of FreeFormatter.com directly into your IDE, eliminating the need to switch to a browser for formatting, validation, conversion, and encoding tasks.

### 📝 Formatters & Beautifiers

- **JSON Formatter** - Format, beautify, and minify JSON with customizable indentation
- **HTML Formatter** - Format and beautify HTML with W3C validation
- **XML Formatter** - Format XML with namespace support and XSD validation
- **SQL Formatter** - Format SQL queries with database-specific syntax support
- **JavaScript Beautifier** - Beautify JavaScript and TypeScript code
- **CSS Beautifier** - Beautify CSS, SCSS, and SASS files

### ✅ Validators

- **JSON Validator** - Validate JSON against RFC 4627 with detailed error messages
- **HTML Validator** - Validate HTML structure and check for unclosed tags
- **XML Validator** - Validate XML structure with comprehensive error reporting

### 🔄 Converters

- **XML ↔ JSON** - Convert between XML and JSON formats
- **JSON ↔ YAML** - Convert between JSON and YAML formats
- **CSV ↔ XML/JSON** - Convert CSV to XML or JSON (coming soon)

### 🔐 Encoders & Decoders

- **URL Encoder/Decoder** - Encode and decode URL strings (RFC 1738)
- **Base64 Encoder/Decoder** - Encode and decode Base64 strings
- **Hex Encoder/Decoder** - Encode and decode hexadecimal strings (coming soon)

### 🔒 String Escapers

- **HTML Escape/Unescape** - Escape and unescape HTML entities
- **XML Escape/Unescape** - Escape and unescape XML special characters
- **JSON Escape/Unescape** - Escape and unescape JSON strings
- **SQL Escape/Unescape** - Escape and unescape SQL strings

### 🎲 Generators

- **UUID Generator** - Generate UUIDs (v4)
- **Lorem Ipsum Generator** - Generate placeholder text (coming soon)
- **QR Code Generator** - Generate QR codes (coming soon)
- **Password Generator** - Generate secure passwords (coming soon)

### 🔑 Cryptography

- **Hash Generator** - Generate message digests (MD5, SHA1, SHA256, SHA384, SHA512)
- **HMAC Generator** - Generate HMAC hashes (coming soon)

### 🧪 Testers

- **XPath Tester** - Test XPath expressions (coming soon)
- **Regex Tester** - Test regular expressions with match highlighting (coming soon)

## Installation

1. Open VSCode
2. Press `Ctrl+P` (or `Cmd+P` on Mac)
3. Type `ext install freeformatter-pro`
4. Press Enter

Or install from the [VSCode Marketplace](https://marketplace.visualstudio.com/items?itemName=freeformatter.freeformatter-pro)

## Usage

### Sidebar View

Click the FreeFormatter icon in the activity bar to access all tools organized by category:
- Formatters & Beautifiers
- Validators
- Minifiers
- Converters
- Encoders & Decoders
- Escapers
- Testers
- Generators
- Cryptography

### Command Palette

Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac) and type `FreeFormatter` to see all available commands.

### Context Menu

Right-click in any editor and select from the **FreeFormatter** submenu to quickly format, validate, or convert the current file or selection.

### Keyboard Shortcuts

- `Ctrl+Alt+J` - Format JSON
- `Ctrl+Alt+H` - Format HTML
- `Ctrl+Alt+X` - Format XML
- `Ctrl+Alt+S` - Format SQL
- `Ctrl+Alt+F` - Open FreeFormatter Panel

## Configuration

Access settings through VSCode preferences or by editing `settings.json`:

```json
{
  // JSON formatting
  "freeformatter.json.defaultIndentation": 2,
  "freeformatter.json.sortKeys": false,
  "freeformatter.json.trailingComma": false,

  // HTML formatting
  "freeformatter.html.indentSize": 2,
  "freeformatter.html.wrapLineLength": 120,

  // XML formatting
  "freeformatter.xml.indentSize": 2,
  "freeformatter.xml.selfClosingTag": true,

  // SQL formatting
  "freeformatter.sql.keywordCase": "upper",

  // General settings
  "freeformatter.autoFormat.enabled": false,
  "freeformatter.validation.showInlineErrors": true,
  "freeformatter.general.theme": "auto"
}
```

## Examples

### Format JSON

1. Open a JSON file
2. Press `Ctrl+Alt+J` or use Command Palette: `FreeFormatter: Format JSON`
3. JSON will be formatted according to your settings

### Convert XML to JSON

1. Open an XML file
2. Use Command Palette: `FreeFormatter: Convert XML to JSON`
3. XML content will be converted to JSON format

### Generate UUID

1. Use Command Palette: `FreeFormatter: Generate UUID`
2. Choose how many UUIDs to generate
3. Select where to insert the UUID(s)

### Generate Hash

1. Select text in any file
2. Use Command Palette: `FreeFormatter: Generate Hash`
3. Choose hash algorithm (MD5, SHA256, etc.)
4. Copy or insert the hash

## Requirements

- VSCode 1.85.0 or higher
- Node.js 20.x or higher (for development)

## Extension Settings

This extension contributes the following settings:

* `freeformatter.json.defaultIndentation`: Set default indentation for JSON (2, 3, or 4 spaces)
* `freeformatter.json.sortKeys`: Sort object keys alphabetically
* `freeformatter.html.indentSize`: Set indentation for HTML
* `freeformatter.xml.indentSize`: Set indentation for XML
* `freeformatter.sql.keywordCase`: Set SQL keyword case (upper, lower, capitalize)
* `freeformatter.autoFormat.enabled`: Enable auto-format on save
* `freeformatter.validation.showInlineErrors`: Show validation errors inline

## Known Issues

- Some tools are still in development and marked as "coming soon"
- XPath tester requires valid XML input
- Large file formatting (>10MB) may take longer

## Roadmap

- [ ] Add regex tester with match highlighting
- [ ] Add Lorem Ipsum generator
- [ ] Add QR code generator
- [ ] Add HMAC generator
- [ ] Add CSV converter
- [ ] Add diff viewer
- [ ] Add color picker/converter
- [ ] Webview panel with interactive UI
- [ ] Batch file processing
- [ ] Custom formatter templates

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Development

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/vscode-freeformatter.git

# Install dependencies
npm install

# Compile
npm run compile

# Watch for changes
npm run watch
```

### Running the Extension

1. Press `F5` to open a new VSCode window with the extension loaded
2. Make changes to the code
3. Reload (`Ctrl+R` or `Cmd+R`) the extension development window to load changes

### Testing

```bash
# Run tests
npm test

# Run linter
npm run lint
```

## License

This extension is licensed under the [MIT License](LICENSE).

## Support

- [Report an Issue](https://github.com/yourusername/vscode-freeformatter/issues)
- [Request a Feature](https://github.com/yourusername/vscode-freeformatter/issues/new?labels=enhancement)
- [Documentation](https://github.com/yourusername/vscode-freeformatter/wiki)

## Credits

Inspired by [FreeFormatter.com](https://www.freeformatter.com/)

Built with:
- [js-beautify](https://github.com/beautify-web/js-beautify)
- [sql-formatter](https://github.com/sql-formatter-org/sql-formatter)
- [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser)
- [yaml](https://github.com/eemeli/yaml)
- And more...

## Release Notes

### 1.0.0

Initial release of FreeFormatter Pro

**Features:**
- JSON, HTML, XML, SQL formatters
- JSON, HTML, XML validators
- XML/JSON/YAML converters
- URL and Base64 encoders
- UUID generator
- Hash generator (MD5, SHA1, SHA256, SHA384, SHA512)
- String escapers for HTML, XML, JSON, SQL
- Sidebar with categorized tools
- Favorites and recent tools
- Customizable keyboard shortcuts
- Context menu integration

---

**Enjoy coding with FreeFormatter Pro!** ⚡
