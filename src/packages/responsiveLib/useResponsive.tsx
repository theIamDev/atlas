"use client"
import React, { createContext, useContext, useEffect, useState } from "react"
import { useScreenSize } from "./useResponsiveLib"

interface ScreenSizeContextProps {
  viewMode: string;
  setViewMode: React.Dispatch<React.SetStateAction<string>>;
}

//  context creation
const ScreenSizeContext = createContext<ScreenSizeContextProps | undefined>(
  undefined
)

// Context Provider Component
export const ScreenSizeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [viewMode, setViewMode] = useState("desktop")
  const screenSize = useScreenSize()

  useEffect(() => {
    if (screenSize) {
      setViewMode(screenSize)
    }
  }, [screenSize])

  return (
    <ScreenSizeContext.Provider value={{ viewMode, setViewMode }}>
      {children}
    </ScreenSizeContext.Provider>
  )
}

// Hook to use the ScreenSizeContext
export const useScreenSizeContext = () => {
  const context = useContext(ScreenSizeContext)
  if (!context) {
    throw new Error(
      "useScreenSizeContext must be used within a ScreenSizeProvider"
    )
  }
  return context
}
