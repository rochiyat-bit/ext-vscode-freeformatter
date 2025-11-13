# Quick Start Guide - FreeFormatter Pro

## Installation

### From Marketplace (After Publishing)
1. Open VSCode
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "FreeFormatter Pro"
4. Click Install

### From Source (Development)
1. Clone the repository
```bash
git clone <repository-url>
cd ext-vscode-freeformatter
```

2. Install dependencies
```bash
npm install
```

3. Compile the extension
```bash
npm run compile
```

4. Run the extension
- Press F5 in VSCode to open a new window with the extension loaded
- Or use "Run > Start Debugging" from the menu

## First Steps

### 1. Access the Tools Sidebar
- Click the FreeFormatter icon in the Activity Bar (left side)
- You'll see categorized tools organized in the sidebar

### 2. Format Your First JSON File
1. Open a JSON file
2. Press `Ctrl+Alt+J` (Windows/Linux) or `Cmd+Alt+J` (Mac)
3. Your JSON will be formatted according to your settings

### 3. Use the Command Palette
1. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
2. Type "FreeFormatter"
3. Select any command from the list

### 4. Context Menu
1. Right-click in any file
2. Select "FreeFormatter" from the context menu
3. Choose the desired operation

## Common Tasks

### Formatting

**JSON:**
- Keyboard: `Ctrl+Alt+J`
- Command: "FreeFormatter: Format JSON"
- Works on: Full file or selection

**HTML:**
- Keyboard: `Ctrl+Alt+H`
- Command: "FreeFormatter: Format HTML"

**XML:**
- Keyboard: `Ctrl+Alt+X`
- Command: "FreeFormatter: Format XML"

**SQL:**
- Keyboard: `Ctrl+Alt+S`
- Command: "FreeFormatter: Format SQL"

### Validation

**Validate JSON:**
1. Open JSON file
2. Command Palette > "FreeFormatter: Validate JSON"
3. See validation results in a notification

**Validate HTML:**
1. Open HTML file
2. Command Palette > "FreeFormatter: Validate HTML"
3. View detailed error messages

### Conversion

**XML to JSON:**
1. Open XML file
2. Command Palette > "FreeFormatter: Convert XML to JSON"
3. File content is converted in place

**JSON to YAML:**
1. Open JSON file
2. Command Palette > "FreeFormatter: Convert JSON to YAML"
3. File content is converted in place

### Encoding/Decoding

**URL Encode:**
1. Select text to encode
2. Command Palette > "FreeFormatter: URL Encode/Decode"
3. Choose "Encode" or "Decode"

**Base64:**
1. Select text
2. Command Palette > "FreeFormatter: Base64 Encode/Decode"
3. Choose operation

### Generators

**Generate UUID:**
1. Command Palette > "FreeFormatter: Generate UUID"
2. Enter number of UUIDs to generate
3. Choose where to insert them

**Generate Hash:**
1. Select text
2. Command Palette > "FreeFormatter: Generate Hash"
3. Choose algorithm (MD5, SHA256, etc.)
4. Choose output destination

## Configuration

### Access Settings
1. File > Preferences > Settings (Ctrl+,)
2. Search for "FreeFormatter"
3. Customize options

### Common Settings

**JSON Formatting:**
```json
{
  "freeformatter.json.defaultIndentation": 2,
  "freeformatter.json.sortKeys": false,
  "freeformatter.json.trailingComma": false
}
```

**HTML Formatting:**
```json
{
  "freeformatter.html.indentSize": 2,
  "freeformatter.html.wrapLineLength": 120
}
```

**SQL Formatting:**
```json
{
  "freeformatter.sql.keywordCase": "upper"
}
```

**Auto-format on Save:**
```json
{
  "freeformatter.autoFormat.enabled": true
}
```

## Tips & Tricks

### 1. Format Selection
- Select specific text in any file
- Run format command
- Only the selection will be formatted

### 2. Quick Access
- Use keyboard shortcuts for frequently used tools
- Customize shortcuts in Keyboard Shortcuts settings

### 3. Favorites
- Add frequently used tools to favorites
- Access them quickly from the Favorites view

### 4. Recent Tools
- View recently used tools in the Recent view
- Quick access to your workflow tools

### 5. Batch Operations
- Open multiple files
- Run the same operation on each
- Great for cleaning up multiple JSON files

## Troubleshooting

### Extension Not Loading
1. Check VSCode version (requires 1.85.0+)
2. Reload window: Ctrl+R
3. Check Output panel for errors

### Formatting Errors
1. Verify file content is valid
2. Check error messages in notifications
3. Try validating first

### Command Not Found
1. Reload extension
2. Check command palette spelling
3. Verify extension is activated

## Next Steps

1. Explore all tool categories in the sidebar
2. Customize keyboard shortcuts for your workflow
3. Configure formatter options to match your style
4. Try the conversion tools for data transformation
5. Use hash generators for quick checksum generation

## Getting Help

- Check the [README](../README.md) for full documentation
- Report issues on [GitHub](https://github.com/yourusername/vscode-freeformatter/issues)
- View [Changelog](../CHANGELOG.md) for recent updates

## Development

### Run in Debug Mode
```bash
# Watch for changes
npm run watch

# Press F5 in VSCode to launch extension development host
```

### Build for Production
```bash
npm run package
```

### Run Tests
```bash
npm test
```

---

**Happy Formatting! 🚀**
