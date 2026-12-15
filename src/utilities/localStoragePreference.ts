const preferenceKey = "web-controlcharts:save-local-data";

const managedStorageKeys = [
  "web-controlcharts:workbook",
  "web-controlcharts:workbook-width",
  "web-controlcharts:panel-width",
  "web-controlcharts:panel-collapsed",
  "web-controlcharts-theme",
];

export function isLocalStorageEnabled(): boolean {
  try {
    return window.localStorage.getItem(preferenceKey) !== "false";
  } catch {
    return false;
  }
}

export function setLocalStorageEnabled(enabled: boolean): void {
  try {
    if (!enabled) {
      managedStorageKeys.forEach((key) => window.localStorage.removeItem(key));
    }
    window.localStorage.setItem(preferenceKey, String(enabled));
  } catch {
    // Storage can be unavailable in private browsing or disabled by browser policy.
  }
}
