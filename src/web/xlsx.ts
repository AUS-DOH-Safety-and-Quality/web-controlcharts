import readXlsxFile from "read-excel-file/browser";

export interface ImportedSheet {
  name: string;
  rows: string[][];
}

const pad = (value: number): string => String(value).padStart(2, "0");

// Excel dates carry no timezone, and the reader builds them in UTC, so read them back in UTC.
function formatDate(date: Date): string {
  const day = `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
  const hasTime = date.getUTCHours() + date.getUTCMinutes() + date.getUTCSeconds() > 0;
  return hasTime
    ? `${day}T${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}`
    : day;
}

function cellToString(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  return value instanceof Date ? formatDate(value) : String(value);
}

/** Reads every non-empty sheet of an .xlsx file as a grid of strings, ready for `loadRows`. */
export async function readXlsx(file: File): Promise<ImportedSheet[]> {
  const sheets = await readXlsxFile(file);
  return sheets
    .map(({ sheet, data }) => ({
      name: sheet,
      rows: data.map((row) => row.map(cellToString)),
    }))
    .filter((sheet) => sheet.rows.some((row) => row.some((cell) => cell.trim() !== "")));
}
