import * as vscode from 'vscode';
import { SQLFormatter } from '../../lib/formatters/sqlLib';
import { ConfigManager } from '../../utils/config';
import { ErrorHandler } from '../../utils/errorHandler';
import { FileHelper } from '../../utils/fileHelper';
import { logger } from '../../utils/logger';

export class SQLFormatterCommand {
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

      const formatted = SQLFormatter.format(text, {
        keywordCase: config.sql.keywordCase,
        indentSize: config.sql.indentSize,
      });

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, formatted);
      } else {
        await FileHelper.replaceSelection(editor, formatted);
      }

      logger.info('SQL formatted successfully');
      vscode.window.showInformationMessage('SQL formatted successfully');
    }, 'Format SQL');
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
        action === 'Escape' ? SQLFormatter.escape(text) : SQLFormatter.unescape(text);

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, result);
      } else {
        await FileHelper.replaceSelection(editor, result);
      }

      logger.info(`SQL ${action.toLowerCase()}d successfully`);
      vscode.window.showInformationMessage(`SQL ${action.toLowerCase()}d successfully`);
    }, 'Escape/Unescape SQL');
  }
}
