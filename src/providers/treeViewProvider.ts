import * as vscode from 'vscode';
import { TOOL_CATEGORIES } from '../models/constants';
import { Tool, ToolCategory } from '../models/types';

export class ToolTreeItem extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState,
    public readonly command?: vscode.Command,
    public readonly contextValue?: string,
    public readonly description?: string,
    public readonly icon?: string
  ) {
    super(label, collapsibleState);
    this.tooltip = description || label;

    if (icon) {
      this.iconPath = new vscode.ThemeIcon(this.getIconName(icon));
    }
  }

  private getIconName(icon: string): string {
    const iconMap: { [key: string]: string } = {
      '📝': 'edit',
      '✅': 'check',
      '📦': 'package',
      '🔄': 'refresh',
      '🔐': 'lock',
      '🔒': 'key',
      '🧪': 'beaker',
      '🎲': 'symbol-misc',
      '🛠️': 'tools',
      '🔑': 'key',
    };

    return iconMap[icon] || 'file';
  }
}

export class FreeFormatterTreeDataProvider implements vscode.TreeDataProvider<ToolTreeItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<ToolTreeItem | undefined | void> =
    new vscode.EventEmitter<ToolTreeItem | undefined | void>();
  readonly onDidChangeTreeData: vscode.Event<ToolTreeItem | undefined | void> =
    this._onDidChangeTreeData.event;

  private favorites: Set<string> = new Set();
  private recentTools: Tool[] = [];

  constructor(private context: vscode.ExtensionContext) {
    this.loadState();
  }

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: ToolTreeItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: ToolTreeItem): Thenable<ToolTreeItem[]> {
    if (!element) {
      // Root level - return categories
      return Promise.resolve(
        TOOL_CATEGORIES.map(
          category =>
            new ToolTreeItem(
              category.label,
              vscode.TreeItemCollapsibleState.Collapsed,
              undefined,
              'category',
              `${category.label} - ${category.tools.length} tools`,
              category.icon
            )
        )
      );
    } else {
      // Category level - return tools in that category
      const category = TOOL_CATEGORIES.find(c => c.label === element.label);
      if (category) {
        return Promise.resolve(
          category.tools.map(
            tool =>
              new ToolTreeItem(
                tool.label,
                vscode.TreeItemCollapsibleState.None,
                {
                  command: tool.command,
                  title: tool.label,
                },
                'tool',
                tool.description
              )
          )
        );
      }
    }

    return Promise.resolve([]);
  }

  addToFavorites(toolId: string): void {
    this.favorites.add(toolId);
    this.saveState();
    this.refresh();
  }

  removeFromFavorites(toolId: string): void {
    this.favorites.delete(toolId);
    this.saveState();
    this.refresh();
  }

  addToRecent(tool: Tool): void {
    // Remove if already exists
    this.recentTools = this.recentTools.filter(t => t.id !== tool.id);

    // Add to beginning
    this.recentTools.unshift(tool);

    // Keep only last 10
    if (this.recentTools.length > 10) {
      this.recentTools = this.recentTools.slice(0, 10);
    }

    this.saveState();
    this.refresh();
  }

  private loadState(): void {
    const favoritesData = this.context.globalState.get<string[]>('favorites', []);
    this.favorites = new Set(favoritesData);

    const recentData = this.context.globalState.get<Tool[]>('recent', []);
    this.recentTools = recentData;
  }

  private saveState(): void {
    this.context.globalState.update('favorites', Array.from(this.favorites));
    this.context.globalState.update('recent', this.recentTools);
  }
}

export class FavoriteTreeDataProvider implements vscode.TreeDataProvider<ToolTreeItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<ToolTreeItem | undefined | void> =
    new vscode.EventEmitter<ToolTreeItem | undefined | void>();
  readonly onDidChangeTreeData: vscode.Event<ToolTreeItem | undefined | void> =
    this._onDidChangeTreeData.event;

  constructor(
    private context: vscode.ExtensionContext,
    private mainProvider: FreeFormatterTreeDataProvider
  ) {}

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: ToolTreeItem): vscode.TreeItem {
    return element;
  }

  getChildren(): Thenable<ToolTreeItem[]> {
    const favorites = this.context.globalState.get<string[]>('favorites', []);

    if (favorites.length === 0) {
      return Promise.resolve([
        new ToolTreeItem(
          'No favorites yet',
          vscode.TreeItemCollapsibleState.None,
          undefined,
          'empty'
        ),
      ]);
    }

    // Find tools by ID from all categories
    const favoriteTools: Tool[] = [];
    for (const category of TOOL_CATEGORIES) {
      for (const tool of category.tools) {
        if (favorites.includes(tool.id)) {
          favoriteTools.push(tool);
        }
      }
    }

    return Promise.resolve(
      favoriteTools.map(
        tool =>
          new ToolTreeItem(
            tool.label,
            vscode.TreeItemCollapsibleState.None,
            {
              command: tool.command,
              title: tool.label,
            },
            'favorite-tool',
            tool.description
          )
      )
    );
  }
}

export class RecentTreeDataProvider implements vscode.TreeDataProvider<ToolTreeItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<ToolTreeItem | undefined | void> =
    new vscode.EventEmitter<ToolTreeItem | undefined | void>();
  readonly onDidChangeTreeData: vscode.Event<ToolTreeItem | undefined | void> =
    this._onDidChangeTreeData.event;

  constructor(
    private context: vscode.ExtensionContext,
    private mainProvider: FreeFormatterTreeDataProvider
  ) {}

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: ToolTreeItem): vscode.TreeItem {
    return element;
  }

  getChildren(): Thenable<ToolTreeItem[]> {
    const recent = this.context.globalState.get<Tool[]>('recent', []);

    if (recent.length === 0) {
      return Promise.resolve([
        new ToolTreeItem(
          'No recent tools',
          vscode.TreeItemCollapsibleState.None,
          undefined,
          'empty'
        ),
      ]);
    }

    return Promise.resolve(
      recent.map(
        tool =>
          new ToolTreeItem(
            tool.label,
            vscode.TreeItemCollapsibleState.None,
            {
              command: tool.command,
              title: tool.label,
            },
            'recent-tool',
            tool.description
          )
      )
    );
  }
}
