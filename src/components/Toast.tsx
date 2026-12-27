import { useState } from 'react';

type ToastProps = {
  message: string;
  duration?: number; // in milliseconds
};

export default function Toast({ message, duration = 3000 }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(false), duration);
    return () => clearTimeout(timeout);
  }, [duration]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-4 right-4 z-50 bg-white shadow-lg rounded-lg p-4 transform transition-opacity duration-300">
      {message}
    </div>
  );
}