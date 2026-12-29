const filenameCollator = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

export function compareRecordPaths(left: string, right: string) {
  return filenameCollator.compare(left, right);
}
