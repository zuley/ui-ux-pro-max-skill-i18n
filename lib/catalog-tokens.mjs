/**
 * Shared by the site and the standalone content checker.
 * @param {typeof import('./upstream-content.json')} snapshot
 */
export function catalogTokens(snapshot) {
  const cliPackage = `${snapshot.package}@${snapshot.packageVersion}`;
  return {
    ...snapshot.counts,
    cliPackage,
    cliInstall: `npm install -g ${cliPackage}`,
  };
}
