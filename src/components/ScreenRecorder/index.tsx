"use client";

import { useState } from "react";
import { SettingsPanel } from "./SettingsPanel";
import { RecordingControls } from "./RecordingControls";
import { StartButton } from "./StartButton";
import { ErrorMessage } from "./ErrorMessage";
import { useScreenRecorder } from "@/lib/hooks/useScreenRecorder";
import { RecordingOptions } from "@/lib/Types/recorder.types";
import { DEFAULT_OPTIONS } from "@/lib/constants/recorder.constants";

export default function ScreenRecorder() {
  const {
    status,
    duration,
    error,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
    cancelRecording,
  } = useScreenRecorder();

  const [showSettings, setShowSettings] = useState(false);
  const [options, setOptions] = useState<RecordingOptions>(DEFAULT_OPTIONS);

  const handleStart = () => {
    startRecording(options);
    setShowSettings(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col items-end gap-2">
      {error && <ErrorMessage message={error} />}

      {status === "idle" ? (
        showSettings ? (
          <SettingsPanel
            options={options}
            onChange={setOptions}
            onStart={handleStart}
            onClose={() => setShowSettings(false)}
          />
        ) : (
          <StartButton onClick={() => setShowSettings(true)} />
        )
      ) : (
        <RecordingControls
          status={status}
          duration={duration}
          onPause={pauseRecording}
          onResume={resumeRecording}
          onStop={stopRecording}
          onCancel={cancelRecording}
        />
      )}
    </div>
  );
}
