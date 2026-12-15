// Contract between the page and the chart panel. Both sides are same-origin,
// so the panel reaches the host through `window.parent.__workbookHost` directly.

export type CellValue = string | number | null;

export interface WorkbookHost {
  listWorksheets(): string[];
  getActiveWorksheet(): string;
  onWorksheetActivated(handler: () => void): void;
  getChartSettings(): { settings: unknown; fileName: string | null };
  saveChartSettings(settings: unknown, fileName: string | null): void;
  listTables(worksheet: string): string[];
  listColumns(worksheet: string, table: string): string[];
  /** Column values shaped as one row per entry. */
  getColumnValues(worksheet: string, table: string, column: string): CellValue[][];
  /** Element in the hosting page that the chart is rendered into. */
  getChartHost(): HTMLElement;
  /** Creates a worksheet containing the data currently represented by the chart. */
  addChartData(
    chartType: string,
    sourceWorksheet: string,
    headers: string[],
    values: Array<Array<string | number | boolean>>
  ): string;
  /** Downloads the data currently represented by the chart as a CSV file. */
  exportChartData(
    chartType: string,
    sourceWorksheet: string,
    headers: string[],
    values: Array<Array<string | number | boolean>>
  ): void;
}

declare global {
  interface Window {
    __workbookHost?: WorkbookHost;
    /** Set by taskpane.ts once the panel's DOM is built. */
    __panelReady?: boolean;
    /** Installed by the embedded taskpane so the page can redraw the chart. */
    __refreshChart?: () => void;
    /** Installed by taskpane.ts: whether enough fields are selected to render a preview. */
    __isChartPreviewReady?: () => boolean;
    /** Installed by taskpane.ts: re-renders the preview into its (possibly re-parented) container. */
    __renderChartPreview?: () => void;
    /** Installed by the embedded taskpane to clear the hosting page's rendered state. */
    __clearChartPreview?: () => void;
  }
}

export function resolveHost(): WorkbookHost {
  // Same-origin frame, so the hosting page is reachable directly.
  const found = (window.parent as Window | undefined)?.__workbookHost ?? window.__workbookHost;
  if (!found) {
    throw new Error("The chart panel must be loaded inside index.html.");
  }
  return found;
}

/** Runs hook once taskpane.ts has built the panel DOM, whichever script loads first. */
export function afterPanelReady(hook: () => void): void {
  if (window.__panelReady) {
    hook();
  } else {
    document.addEventListener("panel-ready", hook, { once: true });
  }
}
