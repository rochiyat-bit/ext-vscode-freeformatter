import * as vscode from 'vscode';
import { MessageDigest } from '../../lib/cryptography/messageDigest';
import { ErrorHandler } from '../../utils/errorHandler';
import { FileHelper } from '../../utils/fileHelper';
import { ClipboardHelper } from '../../utils/clipboardHelper';
import { logger } from '../../utils/logger';

export class HashGeneratorCommand {
  public static async generate(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const algorithm = await vscode.window.showQuickPick(
        ['md5', 'sha1', 'sha256', 'sha384', 'sha512'],
        { placeHolder: 'Select hash algorithm' }
      );

      if (!algorithm) {
        return;
      }

      const selection = editor.selection;
      const text = selection.isEmpty
        ? editor.document.getText()
        : editor.document.getText(selection);

      const hash = MessageDigest.generateHash(text, { algorithm: algorithm as any });

      const action = await vscode.window.showQuickPick(
        ['Copy to clipboard', 'Insert at cursor', 'Show in message'],
        { placeHolder: 'What to do with the hash?' }
      );

      if (!action) {
        return;
      }

      if (action === 'Copy to clipboard') {
        await ClipboardHelper.copyToClipboard(hash);
      } else if (action === 'Insert at cursor') {
        await editor.edit(editBuilder => {
          editBuilder.insert(editor.selection.active, hash);
        });
      } else {
        vscode.window.showInformationMessage(`${algorithm.toUpperCase()}: ${hash}`, 'Copy').then(selection => {
          if (selection === 'Copy') {
            ClipboardHelper.copyToClipboard(hash);
          }
        });
      }

      logger.info(`Generated ${algorithm} hash`);
    }, 'Generate Hash');
  }
}
