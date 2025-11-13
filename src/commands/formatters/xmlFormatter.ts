import * as vscode from 'vscode';
import { XMLFormatter } from '../../lib/formatters/xmlLib';
import { ConfigManager } from '../../utils/config';
import { ErrorHandler } from '../../utils/errorHandler';
import { FileHelper } from '../../utils/fileHelper';
import { logger } from '../../utils/logger';

export class XMLFormatterCommand {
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

      const formatted = XMLFormatter.format(text, {
        indentation: config.xml.indentSize,
        selfClosingTag: config.xml.selfClosingTag,
      });

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, formatted);
      } else {
        await FileHelper.replaceSelection(editor, formatted);
      }

      logger.info('XML formatted successfully');
      vscode.window.showInformationMessage('XML formatted successfully');
    }, 'Format XML');
  }

  public static async validate(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const text = editor.document.getText();
      const result = XMLFormatter.validate(text);

      if (result.valid) {
        vscode.window.showInformationMessage('✓ XML is valid');
      } else {
        const errorMessages = result.errors.slice(0, 5).map(
          e => `Line ${e.line}: ${e.message}`
        );
        const moreErrors = result.errors.length > 5 ? `\n... and ${result.errors.length - 5} more errors` : '';
        vscode.window.showErrorMessage(
          `XML validation failed:\n${errorMessages.join('\n')}${moreErrors}`
        );
      }

      logger.info(`XML validation: ${result.valid ? 'valid' : 'invalid'} (${result.errors.length} errors)`);
    }, 'Validate XML');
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
        action === 'Escape' ? XMLFormatter.escape(text) : XMLFormatter.unescape(text);

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, result);
      } else {
        await FileHelper.replaceSelection(editor, result);
      }

      logger.info(`XML ${action.toLowerCase()}d successfully`);
      vscode.window.showInformationMessage(`XML ${action.toLowerCase()}d successfully`);
    }, 'Escape/Unescape XML');
  }
}
