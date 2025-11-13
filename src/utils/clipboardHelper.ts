import * as vscode from 'vscode';
import { logger } from './logger';

export class ClipboardHelper {
  public static async copyToClipboard(text: string, showMessage: boolean = true): Promise<void> {
    try {
      await vscode.env.clipboard.writeText(text);
      logger.info('Content copied to clipboard');

      if (showMessage) {
        vscode.window.showInformationMessage('Copied to clipboard!');
      }
    } catch (error) {
      logger.error('Failed to copy to clipboard', error as Error);
      throw new Error('Failed to copy to clipboard');
    }
  }

  public static async pasteFromClipboard(): Promise<string> {
    try {
      const text = await vscode.env.clipboard.readText();
      logger.info('Content pasted from clipboard');
      return text;
    } catch (error) {
      logger.error('Failed to paste from clipboard', error as Error);
      throw new Error('Failed to paste from clipboard');
    }
  }

  public static async replaceSelectionWithClipboard(editor: vscode.TextEditor): Promise<void> {
    const text = await this.pasteFromClipboard();
    await editor.edit(editBuilder => {
      editBuilder.replace(editor.selection, text);
    });
  }

  public static async copySelectionToClipboard(editor: vscode.TextEditor, showMessage: boolean = true): Promise<void> {
    const text = editor.document.getText(editor.selection);
    await this.copyToClipboard(text, showMessage);
  }
}
