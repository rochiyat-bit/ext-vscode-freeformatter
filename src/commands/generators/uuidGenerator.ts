import * as vscode from 'vscode';
import { v4 as uuidv4 } from 'uuid';
import { ErrorHandler } from '../../utils/errorHandler';
import { FileHelper } from '../../utils/fileHelper';
import { ClipboardHelper } from '../../utils/clipboardHelper';
import { logger } from '../../utils/logger';

export class UUIDGeneratorCommand {
  public static async generate(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const count = await vscode.window.showInputBox({
        prompt: 'How many UUIDs to generate?',
        value: '1',
        validateInput: (value) => {
          const num = parseInt(value);
          return isNaN(num) || num < 1 || num > 100 ? 'Please enter a number between 1 and 100' : null;
        },
      });

      if (!count) {
        return;
      }

      const numCount = parseInt(count);
      const uuids: string[] = [];

      for (let i = 0; i < numCount; i++) {
        uuids.push(uuidv4());
      }

      const result = uuids.join('\n');

      const action = await vscode.window.showQuickPick(
        ['Insert at cursor', 'Replace document', 'Copy to clipboard'],
        { placeHolder: 'What to do with the UUID(s)?' }
      );

      if (!action) {
        return;
      }

      const editor = FileHelper.getActiveEditor();

      if (action === 'Insert at cursor' && editor) {
        await editor.edit(editBuilder => {
          editBuilder.insert(editor.selection.active, result);
        });
      } else if (action === 'Replace document' && editor) {
        await FileHelper.replaceText(editor, result);
      } else if (action === 'Copy to clipboard') {
        await ClipboardHelper.copyToClipboard(result);
      }

      logger.info(`Generated ${numCount} UUID(s)`);
      vscode.window.showInformationMessage(`Generated ${numCount} UUID(s)`);
    }, 'Generate UUID');
  }
}
