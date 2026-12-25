const STORAGE_KEY = 'sandcurl-visited';

export function claimFirstVisit() {
  try {
    const isFirstVisit = localStorage.getItem(STORAGE_KEY) === null;
    localStorage.setItem(STORAGE_KEY, 'yes');

    return isFirstVisit;
  } catch {
    return false;
  }
}
