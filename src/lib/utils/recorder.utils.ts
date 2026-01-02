export const downloadRecording = (blob: Blob, format: string): void => {
  const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
  const filename = `recording-${timestamp}.${format}`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};
