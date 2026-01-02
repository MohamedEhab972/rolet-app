export type RecordingStatus = "idle" | "recording" | "paused";
export type RecordingQuality = "low" | "medium" | "high";

export interface RecordingOptions {
  quality: RecordingQuality;
  format: string;
}

export interface UseScreenRecorderReturn {
  status: RecordingStatus;
  duration: number;
  error: string | null;
  startRecording: (options: RecordingOptions) => Promise<void>;
  pauseRecording: () => void;
  resumeRecording: () => void;
  stopRecording: () => void;
  cancelRecording: () => void;
}
