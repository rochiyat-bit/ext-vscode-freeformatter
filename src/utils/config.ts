import * as vscode from 'vscode';
import { FreeFormatterConfig } from '../models/types';
import { DEFAULT_FORMATTER_OPTIONS } from '../models/constants';

export class ConfigManager {
  private static readonly CONFIG_SECTION = 'freeformatter';

  public static getConfig(): FreeFormatterConfig {
    const config = vscode.workspace.getConfiguration(this.CONFIG_SECTION);

    return {
      json: {
        defaultIndentation: config.get('json.defaultIndentation', DEFAULT_FORMATTER_OPTIONS.json.indentation),
        sortKeys: config.get('json.sortKeys', DEFAULT_FORMATTER_OPTIONS.json.sortKeys),
        trailingComma: config.get('json.trailingComma', DEFAULT_FORMATTER_OPTIONS.json.trailingComma),
      },
      html: {
        indentSize: config.get('html.indentSize', DEFAULT_FORMATTER_OPTIONS.html.indentSize),
        wrapLineLength: config.get('html.wrapLineLength', DEFAULT_FORMATTER_OPTIONS.html.wrapLineLength),
        preserveNewlines: config.get('html.preserveNewlines', DEFAULT_FORMATTER_OPTIONS.html.preserveNewlines),
      },
      xml: {
        indentSize: config.get('xml.indentSize', DEFAULT_FORMATTER_OPTIONS.xml.indentSize),
        selfClosingTag: config.get('xml.selfClosingTag', DEFAULT_FORMATTER_OPTIONS.xml.selfClosingTag),
      },
      sql: {
        keywordCase: config.get('sql.keywordCase', DEFAULT_FORMATTER_OPTIONS.sql.keywordCase),
        indentSize: config.get('sql.indentSize', DEFAULT_FORMATTER_OPTIONS.sql.indentSize),
      },
      general: {
        autoFormat: config.get('autoFormat.enabled', false),
        showNotifications: config.get('general.showNotifications', true),
        theme: config.get('general.theme', 'auto'),
      },
    };
  }

  public static async updateConfig(section: string, value: any): Promise<void> {
    const config = vscode.workspace.getConfiguration(this.CONFIG_SECTION);
    await config.update(section, value, vscode.ConfigurationTarget.Global);
  }

  public static onConfigChange(callback: () => void): vscode.Disposable {
    return vscode.workspace.onDidChangeConfiguration(e => {
      if (e.affectsConfiguration(this.CONFIG_SECTION)) {
        callback();
      }
    });
  }
}
