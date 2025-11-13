import * as vscode from 'vscode';
import { logger } from './logger';

export class FreeFormatterError extends Error {
  constructor(
    message: string,
    public code: string,
    public severity: 'error' | 'warning' | 'info' = 'error'
  ) {
    super(message);
    this.name = 'FreeFormatterError';
  }
}

export class ErrorHandler {
  public static handle(error: any, context: string, showUser: boolean = true): void {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const fullMessage = `${context}: ${errorMessage}`;

    logger.error(fullMessage, error instanceof Error ? error : undefined);

    if (showUser) {
      if (error instanceof FreeFormatterError) {
        this.showUserMessage(error.severity, fullMessage);
      } else {
        vscode.window.showErrorMessage(`FreeFormatter: ${fullMessage}`, 'View Details').then(selection => {
          if (selection === 'View Details') {
            logger.show();
          }
        });
      }
    }
  }

  private static showUserMessage(severity: 'error' | 'warning' | 'info', message: string): void {
    const fullMessage = `FreeFormatter: ${message}`;

    switch (severity) {
      case 'error':
        vscode.window.showErrorMessage(fullMessage);
        break;
      case 'warning':
        vscode.window.showWarningMessage(fullMessage);
        break;
      case 'info':
        vscode.window.showInformationMessage(fullMessage);
        break;
    }
  }

  public static async handleAsync<T>(
    operation: () => Promise<T>,
    context: string,
    showUser: boolean = true
  ): Promise<T | undefined> {
    try {
      return await operation();
    } catch (error) {
      this.handle(error, context, showUser);
      return undefined;
    }
  }

  public static handleSync<T>(
    operation: () => T,
    context: string,
    showUser: boolean = true
  ): T | undefined {
    try {
      return operation();
    } catch (error) {
      this.handle(error, context, showUser);
      return undefined;
    }
  }
}
