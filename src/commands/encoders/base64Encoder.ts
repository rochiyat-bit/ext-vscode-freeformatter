import * as vscode from 'vscode';
import { ErrorHandler } from '../../utils/errorHandler';
import { FileHelper } from '../../utils/fileHelper';
import { logger } from '../../utils/logger';

export class Base64EncoderCommand {
  public static async encode(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const action = await vscode.window.showQuickPick(['Encode', 'Decode'], {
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
        action === 'Encode'
          ? Buffer.from(text, 'utf-8').toString('base64')
          : Buffer.from(text, 'base64').toString('utf-8');

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, result);
      } else {
        await FileHelper.replaceSelection(editor, result);
      }

      logger.info(`Base64 ${action.toLowerCase()}d successfully`);
      vscode.window.showInformationMessage(`Base64 ${action.toLowerCase()}d successfully`);
    }, 'Base64 Encode/Decode');
  }
}
