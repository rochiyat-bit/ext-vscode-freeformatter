import * as vscode from 'vscode';
import { logger } from './utils/logger';
import { ConfigManager } from './utils/config';

// Command imports
import { JSONFormatterCommand } from './commands/formatters/jsonFormatter';
import { HTMLFormatterCommand } from './commands/formatters/htmlFormatter';
import { XMLFormatterCommand } from './commands/formatters/xmlFormatter';
import { SQLFormatterCommand } from './commands/formatters/sqlFormatter';
import { ConverterCommand } from './commands/converters/xmlToJson';
import { URLEncoderCommand } from './commands/encoders/urlEncoder';
import { Base64EncoderCommand } from './commands/encoders/base64Encoder';
import { UUIDGeneratorCommand } from './commands/generators/uuidGenerator';
import { HashGeneratorCommand } from './commands/cryptography/hashGenerator';

// Provider imports
import {
  FreeFormatterTreeDataProvider,
  FavoriteTreeDataProvider,
  RecentTreeDataProvider,
} from './providers/treeViewProvider';

export function activate(context: vscode.ExtensionContext) {
  logger.info('FreeFormatter Pro extension is now active');

  // Initialize tree view providers
  const toolsProvider = new FreeFormatterTreeDataProvider(context);
  const favoritesProvider = new FavoriteTreeDataProvider(context, toolsProvider);
  const recentProvider = new RecentTreeDataProvider(context, toolsProvider);

  // Register tree views
  vscode.window.createTreeView('freeformatterToolsView', {
    treeDataProvider: toolsProvider,
  });

  vscode.window.createTreeView('freeformatterFavoritesView', {
    treeDataProvider: favoritesProvider,
  });

  vscode.window.createTreeView('freeformatterHistoryView', {
    treeDataProvider: recentProvider,
  });

  // Register JSON commands
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.json.format', () => JSONFormatterCommand.format())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.json.validate', () => JSONFormatterCommand.validate())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.json.minify', () => JSONFormatterCommand.minify())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.json.escape', () => JSONFormatterCommand.escape())
  );

  // Register HTML commands
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.html.format', () => HTMLFormatterCommand.format())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.html.validate', () => HTMLFormatterCommand.validate())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.html.minify', () => HTMLFormatterCommand.minify())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.html.escape', () => HTMLFormatterCommand.escape())
  );

  // Register XML commands
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.xml.format', () => XMLFormatterCommand.format())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.xml.validate', () => XMLFormatterCommand.validate())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.xml.escape', () => XMLFormatterCommand.escape())
  );

  // Register SQL commands
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.sql.format', () => SQLFormatterCommand.format())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.sql.escape', () => SQLFormatterCommand.escape())
  );

  // Register converter commands
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.convert.xmlToJson', () => ConverterCommand.xmlToJson())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.convert.jsonToXml', () => ConverterCommand.jsonToXml())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.convert.yamlToJson', () => ConverterCommand.yamlToJson())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.convert.jsonToYaml', () => ConverterCommand.jsonToYaml())
  );

  // Register encoder commands
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.encode.url', () => URLEncoderCommand.encode())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.encode.base64', () => Base64EncoderCommand.encode())
  );

  // Register generator commands
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.generate.uuid', () => UUIDGeneratorCommand.generate())
  );

  // Register cryptography commands
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.crypto.hash', () => HashGeneratorCommand.generate())
  );

  // Register panel command
  context.subscriptions.push(
    vscode.commands.registerCommand('freeformatter.openPanel', () => {
      vscode.window.showInformationMessage(
        'FreeFormatter Panel: Select a tool from the sidebar or use the command palette!'
      );
    })
  );

  // Configuration change listener
  context.subscriptions.push(
    ConfigManager.onConfigChange(() => {
      logger.info('Configuration changed');
      toolsProvider.refresh();
      favoritesProvider.refresh();
      recentProvider.refresh();
    })
  );

  // Show welcome message on first activation
  const hasShownWelcome = context.globalState.get('hasShownWelcome', false);
  if (!hasShownWelcome) {
    vscode.window.showInformationMessage(
      'Welcome to FreeFormatter Pro! Access 50+ dev tools from the sidebar.',
      'Got it!'
    ).then(() => {
      context.globalState.update('hasShownWelcome', true);
    });
  }

  logger.info('FreeFormatter Pro extension activated successfully');
}

export function deactivate() {
  logger.info('FreeFormatter Pro extension deactivated');
  logger.dispose();
}
