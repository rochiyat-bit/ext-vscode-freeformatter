import * as vscode from 'vscode';
import { ErrorHandler } from '../../utils/errorHandler';
import { FileHelper } from '../../utils/fileHelper';
import { logger } from '../../utils/logger';

export class URLEncoderCommand {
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
          ? encodeURIComponent(text)
          : decodeURIComponent(text);

      if (selection.isEmpty) {
        await FileHelper.replaceText(editor, result);
      } else {
        await FileHelper.replaceSelection(editor, result);
      }

      logger.info(`URL ${action.toLowerCase()}d successfully`);
      vscode.window.showInformationMessage(`URL ${action.toLowerCase()}d successfully`);
    }, 'URL Encode/Decode');
  }
}
