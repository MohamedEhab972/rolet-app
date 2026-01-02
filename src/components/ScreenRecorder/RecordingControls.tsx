import { RecordingStatus } from "@/lib/Types/recorder.types";
import { formatDuration } from "@/lib/utils/recorder.utils";


interface RecordingControlsProps {
  status: RecordingStatus;
  duration: number;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onCancel: () => void;
}

export const RecordingControls = ({
  status,
  duration,
  onPause,
  onResume,
  onStop,
  onCancel,
}: RecordingControlsProps) => {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg px-2 py-1.5 flex items-center gap-1.5">
      <div className="flex items-center gap-1.5 text-xs">
        {status === "recording" && (
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        )}
        {status === "paused" && (
          <div className="w-2 h-2 bg-yellow-500 rounded-full" />
        )}
        <span className="font-mono font-semibold text-gray-700 min-w-[32px]">
          {formatDuration(duration)}
        </span>
      </div>

      <div className="flex gap-1">
        {status === "recording" && (
          <>
            <button
              onClick={onPause}
              className="w-6 h-6 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors flex items-center justify-center text-xs"
              title="Pause"
              aria-label="Pause recording"
            >
              ⏸
            </button>
            <button
              onClick={onStop}
              className="w-6 h-6 bg-red-500 text-white rounded hover:bg-red-600 transition-colors flex items-center justify-center text-xs"
              title="Stop"
              aria-label="Stop recording"
            >
              ⏹
            </button>
          </>
        )}

        {status === "paused" && (
          <>
            <button
              onClick={onResume}
              className="w-6 h-6 bg-green-500 text-white rounded hover:bg-green-600 transition-colors flex items-center justify-center text-xs"
              title="Resume"
              aria-label="Resume recording"
            >
              ▶
            </button>
            <button
              onClick={onStop}
              className="w-6 h-6 bg-red-500 text-white rounded hover:bg-red-600 transition-colors flex items-center justify-center text-xs"
              title="Stop"
              aria-label="Stop recording"
            >
              ⏹
            </button>
          </>
        )}

        <button
          onClick={onCancel}
          className="w-6 h-6 bg-gray-300 text-gray-600 rounded hover:bg-gray-400 transition-colors flex items-center justify-center text-xs"
          title="Cancel"
          aria-label="Cancel recording"
        >
          ✕
        </button>
      </div>
    </div>
  );
};
