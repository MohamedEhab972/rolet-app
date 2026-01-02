import { useRef, useState, useCallback, useEffect } from "react";
import { RecordingOptions, RecordingStatus } from "../Types/recorder.types";
import { QUALITY_SETTINGS } from "../constants/recorder.constants";
import { downloadRecording } from "../utils/recorder.utils";

export const useScreenRecorder = () => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const startTimeRef = useRef<Date | null>(null);

  const [status, setStatus] = useState<RecordingStatus>("idle");
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === "recording") {
      interval = setInterval(() => {
        if (startTimeRef.current) {
          setDuration(
            Math.floor((Date.now() - startTimeRef.current.getTime()) / 1000)
          );
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [status]);

  const startRecording = useCallback(async (options: RecordingOptions) => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });

      streamRef.current = stream;

      const qualitySettings = QUALITY_SETTINGS[options.quality];
      const mediaRecorder = new MediaRecorder(stream, qualitySettings);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const finalBlob = new Blob(chunksRef.current, {
          type: `video/${options.format}`,
        });

        downloadRecording(finalBlob, options.format);

        chunksRef.current = [];
        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        startTimeRef.current = null;
        setStatus("idle");
        setDuration(0);
      };

      stream.getVideoTracks()[0].onended = () => {
        stopRecording();
      };

      startTimeRef.current = new Date();
      mediaRecorder.start();
      setStatus("recording");
    } catch (err) {
      const errorMsg =
        err instanceof Error ? err.message : "Failed to start recording";
      setError(errorMsg);
      console.error(err);
    }
  }, []);

  const pauseRecording = useCallback(() => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.pause();
      setStatus("paused");
    }
  }, []);

  const resumeRecording = useCallback(() => {
    if (mediaRecorderRef.current?.state === "paused") {
      mediaRecorderRef.current.resume();
      setStatus("recording");
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && status !== "idle") {
      mediaRecorderRef.current.stop();
    }
  }, [status]);

  const cancelRecording = useCallback(() => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      chunksRef.current = [];
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      startTimeRef.current = null;
      setStatus("idle");
      setDuration(0);
    }
  }, []);

  return {
    status,
    duration,
    error,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
    cancelRecording,
  };
};
