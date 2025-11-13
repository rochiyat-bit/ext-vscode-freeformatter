import * as vscode from 'vscode';
import * as path from 'path';
import { logger } from './logger';

export class FileHelper {
  public static async saveFormattedFile(
    content: string,
    originalUri: vscode.Uri,
    suffix: string = '.formatted'
  ): Promise<void> {
    try {
      const ext = path.extname(originalUri.fsPath);
      const baseName = path.basename(originalUri.fsPath, ext);
      const dirName = path.dirname(originalUri.fsPath);
      const newPath = path.join(dirName, `${baseName}${suffix}${ext}`);

      await vscode.workspace.fs.writeFile(
        vscode.Uri.file(newPath),
        Buffer.from(content, 'utf-8')
      );

      const doc = await vscode.workspace.openTextDocument(newPath);
      await vscode.window.showTextDocument(doc);

      logger.info(`Saved formatted file: ${newPath}`);
      vscode.window.showInformationMessage(`Saved: ${baseName}${suffix}${ext}`);
    } catch (error) {
      logger.error('Failed to save formatted file', error as Error);
      throw new Error('Failed to save file');
    }
  }

  public static async readFileContent(uri: vscode.Uri): Promise<string> {
    try {
      const content = await vscode.workspace.fs.readFile(uri);
      return Buffer.from(content).toString('utf-8');
    } catch (error) {
      logger.error('Failed to read file', error as Error);
      throw new Error('Failed to read file');
    }
  }

  public static async writeFileContent(uri: vscode.Uri, content: string): Promise<void> {
    try {
      await vscode.workspace.fs.writeFile(uri, Buffer.from(content, 'utf-8'));
      logger.info(`Wrote file: ${uri.fsPath}`);
    } catch (error) {
      logger.error('Failed to write file', error as Error);
      throw new Error('Failed to write file');
    }
  }

  public static getActiveEditor(): vscode.TextEditor | undefined {
    return vscode.window.activeTextEditor;
  }

  public static getSelectedText(editor: vscode.TextEditor): string {
    return editor.document.getText(editor.selection);
  }

  public static async replaceText(
    editor: vscode.TextEditor,
    text: string,
    range?: vscode.Range
  ): Promise<void> {
    await editor.edit(editBuilder => {
      if (range) {
        editBuilder.replace(range, text);
      } else {
        const fullRange = new vscode.Range(
          editor.document.positionAt(0),
          editor.document.positionAt(editor.document.getText().length)
        );
        editBuilder.replace(fullRange, text);
      }
    });
  }

  public static async replaceSelection(editor: vscode.TextEditor, text: string): Promise<void> {
    await editor.edit(editBuilder => {
      editBuilder.replace(editor.selection, text);
    });
  }
}
