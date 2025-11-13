import * as vscode from 'vscode';
import { DataConverter } from '../../lib/converters/dataConverter';
import { ErrorHandler } from '../../utils/errorHandler';
import { FileHelper } from '../../utils/fileHelper';
import { logger } from '../../utils/logger';

export class ConverterCommand {
  public static async xmlToJson(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const text = editor.document.getText();
      const json = DataConverter.xmlToJson(text);

      await FileHelper.replaceText(editor, json);

      logger.info('XML to JSON conversion successful');
      vscode.window.showInformationMessage('Converted XML to JSON successfully');
    }, 'Convert XML to JSON');
  }

  public static async jsonToXml(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const text = editor.document.getText();
      const xml = DataConverter.jsonToXml(text);

      await FileHelper.replaceText(editor, xml);

      logger.info('JSON to XML conversion successful');
      vscode.window.showInformationMessage('Converted JSON to XML successfully');
    }, 'Convert JSON to XML');
  }

  public static async yamlToJson(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const text = editor.document.getText();
      const json = DataConverter.yamlToJson(text);

      await FileHelper.replaceText(editor, json);

      logger.info('YAML to JSON conversion successful');
      vscode.window.showInformationMessage('Converted YAML to JSON successfully');
    }, 'Convert YAML to JSON');
  }

  public static async jsonToYaml(): Promise<void> {
    await ErrorHandler.handleAsync(async () => {
      const editor = FileHelper.getActiveEditor();
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const text = editor.document.getText();
      const yaml = DataConverter.jsonToYaml(text);

      await FileHelper.replaceText(editor, yaml);

      logger.info('JSON to YAML conversion successful');
      vscode.window.showInformationMessage('Converted JSON to YAML successfully');
    }, 'Convert JSON to YAML');
  }
}
