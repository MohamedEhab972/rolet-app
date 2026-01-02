interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <div className="bg-red-500 text-white px-2 py-1 rounded text-xs shadow-lg">
      {message}
    </div>
  );
};
