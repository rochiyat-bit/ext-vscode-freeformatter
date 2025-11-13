import * as vscode from 'vscode';
import { HTMLFormatter } from '../../lib/formatters/htmlLib';
import { ConfigManager } from '../../utils/config';
import { ErrorHandler } from '../../utils/errorHandler';
import { FileHelper } from '../../utils/fileHelper';
import { logger } from '../../utils/logger';

export class HTMLFormatterCommand {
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

      const formatted = HTMLFormatter.format(text, {
        indentation: config.html.indentSize,
        wrapLineLength: config.html.wrapLineLength,
        preserveNewlines: config.html.preserveNewlines,
      });

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, formatted);
      } else {
        await FileHelper.replaceSelection(editor, formatted);
      }

      logger.info('HTML formatted successfully');
      vscode.window.showInformationMessage('HTML formatted successfully');
    }, 'Format HTML');
  }

  public static async validate(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const text = editor.document.getText();
      const result = HTMLFormatter.validate(text);

      if (result.valid) {
        const warningMsg = result.warnings.length > 0
          ? ` (${result.warnings.length} warning${result.warnings.length > 1 ? 's' : ''})`
          : '';
        vscode.window.showInformationMessage(`✓ HTML is valid${warningMsg}`);
      } else {
        const errorMessages = result.errors.slice(0, 5).map(
          e => `Line ${e.line}: ${e.message}`
        );
        const moreErrors = result.errors.length > 5 ? `\n... and ${result.errors.length - 5} more errors` : '';
        vscode.window.showErrorMessage(
          `HTML validation failed:\n${errorMessages.join('\n')}${moreErrors}`
        );
      }

      logger.info(`HTML validation: ${result.valid ? 'valid' : 'invalid'} (${result.errors.length} errors, ${result.warnings.length} warnings)`);
    }, 'Validate HTML');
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

      const minified = HTMLFormatter.minify(text);

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, minified);
      } else {
        await FileHelper.replaceSelection(editor, minified);
      }

      logger.info('HTML minified successfully');
      vscode.window.showInformationMessage('HTML minified successfully');
    }, 'Minify HTML');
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
        action === 'Escape' ? HTMLFormatter.escape(text) : HTMLFormatter.unescape(text);

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, result);
      } else {
        await FileHelper.replaceSelection(editor, result);
      }

      logger.info(`HTML ${action.toLowerCase()}d successfully`);
      vscode.window.showInformationMessage(`HTML ${action.toLowerCase()}d successfully`);
    }, 'Escape/Unescape HTML');
  }
}
