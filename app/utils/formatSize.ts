export function formatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 KB";
  if (bytes === 0) return "0 KB";

  const KB = 1024;
  const MB = KB * 1024;
  const GB = MB * 1024;

  const format = (value: number, unit: string) => {
    // Use up to one decimal, trim trailing .0
    const num = value >= 100 ? Math.round(value) : Math.round(value * 10) / 10;
    return `${num % 1 === 0 ? num.toFixed(0) : num} ${unit}`;
  };

  if (bytes >= GB) {
    return format(bytes / GB, "GB");
  }
  if (bytes >= MB) {
    return format(bytes / MB, "MB");
  }
  // Default to KB for any positive byte size < 1 MB
  return format(bytes / KB, "KB");
}

export const generateUUID = () => crypto.randomUUID();

export default formatSize;
