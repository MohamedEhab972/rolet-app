interface StartButtonProps {
  onClick: () => void;
}

export const StartButton = ({ onClick }: StartButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="w-10 h-10 rounded-full bg-blue-500 text-white shadow-lg hover:bg-blue-600 flex items-center justify-center transition-all hover:scale-105"
      title="Start Recording"
      aria-label="Start recording"
    >
      🎥
    </button>
  );
};
