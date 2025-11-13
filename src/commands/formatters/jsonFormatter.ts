import * as vscode from 'vscode';
import { JSONFormatter } from '../../lib/formatters/jsonLib';
import { ConfigManager } from '../../utils/config';
import { ErrorHandler } from '../../utils/errorHandler';
import { FileHelper } from '../../utils/fileHelper';
import { ClipboardHelper } from '../../utils/clipboardHelper';
import { logger } from '../../utils/logger';

export class JSONFormatterCommand {
  public static async format(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const config = ConfigManager.getConfig();
      const selection = editor.selection;
      const text = selection.isEmpty
        ? editor.document.getText()
        : editor.document.getText(selection);

      const formatted = JSONFormatter.format(text, {
        indentation: config.json.defaultIndentation as 2 | 3 | 4,
        sortKeys: config.json.sortKeys,
        trailingComma: config.json.trailingComma,
      });

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, formatted);
      } else {
        await FileHelper.replaceSelection(editor, formatted);
      }

      logger.info('JSON formatted successfully');
      vscode.window.showInformationMessage('JSON formatted successfully');
    }, 'Format JSON');
  }

  public static async validate(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const text = editor.document.getText();
      const result = JSONFormatter.validate(text);

      if (result.valid) {
        vscode.window.showInformationMessage('✓ JSON is valid');
      } else {
        const errorMessages = result.errors.map(
          e => `Line ${e.line}, Column ${e.column}: ${e.message}`
        );
        vscode.window.showErrorMessage(
          `JSON validation failed:\n${errorMessages.join('\n')}`
        );
      }

      logger.info(`JSON validation: ${result.valid ? 'valid' : 'invalid'}`);
    }, 'Validate JSON');
  }

  public static async minify(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const selection = editor.selection;
      const text = selection.isEmpty
        ? editor.document.getText()
        : editor.document.getText(selection);

      const minified = JSONFormatter.minify(text);

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, minified);
      } else {
        await FileHelper.replaceSelection(editor, minified);
      }

      logger.info('JSON minified successfully');
      vscode.window.showInformationMessage('JSON minified successfully');
    }, 'Minify JSON');
  }

  public static async escape(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const action = await vscode.window.showQuickPick(['Escape', 'Unescape'], {
        placeHolder: 'Select action',
      });

      if (!action) {
        return;
      }

      const selection = editor.selection;
      const text = selection.isEmpty
        ? editor.document.getText()
        : editor.document.getText(selection);

      const result =
        action === 'Escape' ? JSONFormatter.escape(text) : JSONFormatter.unescape(text);

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, result);
      } else {
        await FileHelper.replaceSelection(editor, result);
      }

      logger.info(`JSON ${action.toLowerCase()}d successfully`);
      vscode.window.showInformationMessage(`JSON ${action.toLowerCase()}d successfully`);
    }, 'Escape/Unescape JSON');
  }

  public static async copyFormatted(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const config = ConfigManager.getConfig();
      const text = editor.document.getText();

      const formatted = JSONFormatter.format(text, {
        indentation: config.json.defaultIndentation as 2 | 3 | 4,
        sortKeys: config.json.sortKeys,
        trailingComma: config.json.trailingComma,
      });

      await ClipboardHelper.copyToClipboard(formatted);
    }, 'Copy Formatted JSON');
  }
}
