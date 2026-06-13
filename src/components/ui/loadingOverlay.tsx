"use client";

import { useEffect, useState } from "react";

const LoadingOverlay = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  return (
    <div className="fixed inset-0 bg-white bg-opacity-75 flex justify-center items-center z-50">
      <div className="animate-spin h-8 w-8 border-t-2 border-blue-500 rounded-full"></div>
    </div>
  );
};

export default LoadingOverlay;
