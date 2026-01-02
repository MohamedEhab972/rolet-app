import { RecordingOptions, RecordingQuality } from "@/lib/Types/recorder.types";


interface SettingsPanelProps {
  options: RecordingOptions;
  onChange: (options: RecordingOptions) => void;
  onStart: () => void;
  onClose: () => void;
}

export const SettingsPanel = ({
  options,
  onChange,
  onStart,
  onClose,
}: SettingsPanelProps) => {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3 w-48 text-xs">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-700">Settings</span>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
          aria-label="Close settings"
        >
          ✕
        </button>
      </div>

      <div className="space-y-2">
        <div>
          <label htmlFor="quality-select" className="block text-gray-600 mb-1">
            Quality
          </label>
          <select
            id="quality-select"
            value={options.quality}
            onChange={(e) =>
              onChange({
                ...options,
                quality: e.target.value as RecordingQuality,
              })
            }
            className="w-full px-2 py-1 border border-gray-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label htmlFor="format-select" className="block text-gray-600 mb-1">
            Format
          </label>
          <select
            id="format-select"
            value={options.format}
            onChange={(e) => onChange({ ...options, format: e.target.value })}
            className="w-full px-2 py-1 border border-gray-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
          >
            <option value="webm">WebM</option>
            <option value="mp4">MP4</option>
          </select>
        </div>

        <button
          onClick={onStart}
          className="w-full bg-blue-500 text-white py-1.5 rounded hover:bg-blue-600 transition-colors font-medium"
        >
          Start
        </button>
      </div>
    </div>
  );
};
