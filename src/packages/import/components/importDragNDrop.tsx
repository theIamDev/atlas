"use client"

import React, { DragEvent, ChangeEvent, useState } from "react"
import { CloudUpload } from "lucide-react"
import "@/app/drag-drop.css"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import PreviewTable from "@/packages/import/components/importPreviewTable"
import { parseFile } from "../parser/parseExcel"

interface DragNdropProps {
  className?: string;
  importData: any[];
  setImportData: React.Dispatch<React.SetStateAction<any[]>>;
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;
  files: any[];
}

const supportedFileTypes = ".csv,.xlsx,.xls"

const DragNDrop: React.FC<DragNdropProps> = ({
  className,
  importData,
  setImportData,
  setFiles,
  files,
}) => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Validate file type
  const isValidFileType = (fileName: string): boolean => {
    const allowedTypes = supportedFileTypes
      .split(",")
      .map((type) => type.trim())
    const fileExtension = `.${fileName.split(".").pop()?.toLowerCase()}`
    return allowedTypes.includes(fileExtension)
  }

  // Handle file selection from input
  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files
    if (selectedFiles && selectedFiles.length > 0) {
      const newFiles = Array.from(selectedFiles)
      const invalidFiles = newFiles.filter(
        (file) => !isValidFileType(file.name)
      )

      if (invalidFiles.length > 0) {
        setErrorMessage(
          `Unsupported file type: ${invalidFiles
            .map((file) => file.name)
            .join(", ")}`
        )
        return
      }

      setFiles((prevFiles) => [...prevFiles, ...newFiles])
      const parsedFile = await parseFile(newFiles[0])
      setImportData(parsedFile)
      setErrorMessage(null) // Clear any previous errors
    }
  }

  // Handle file drop
  const handleDrop = async (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const droppedFiles = event.dataTransfer.files
    if (droppedFiles.length > 0) {
      const newFiles = Array.from(droppedFiles)
      const invalidFiles = newFiles.filter(
        (file) => !isValidFileType(file.name)
      )

      if (invalidFiles.length > 0) {
        setErrorMessage(
          `Unsupported file type: ${invalidFiles
            .map((file) => file.name)
            .join(", ")}`
        )
        return
      }

      setFiles((prevFiles) => [...prevFiles, ...newFiles])
      const parsedFile = await parseFile(newFiles[0])
      setImportData(parsedFile)
      setErrorMessage(null) // Clear any previous errors
    }
  }

  // Handle file removal
  const handleRemoveFile = (index: number) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index))
    setImportData([])
  }

  return (
    <>
      <section
        className={`bg-charcoal-foregroundAccent rounded-md ${className}`}
      >
        <div
          className={`document-uploader border-2 border-dashed border-sky-600 rounded-lg p-4 flex items-center justify-evenly flex-col relative cursor-pointer min-h-64 ${
            files.length > 0 ? "upload-box border-sky-500" : "upload-box"
          }`}
          onDrop={handleDrop}
          onDragOver={(event) => event.preventDefault()}
        >
          <>
            <div className="upload-info flex items-center mb-4 flex-col md:flex-row max-md:text-center">
              <CloudUpload className="mr-4" />
              <div>
                <p>Drag and drop your files here</p>
                <p>
                  Limit 15MB per file. Supported files:{" "}
                  {supportedFileTypes.replace(/,/g, ", ")}
                </p>
              </div>
            </div>
            <Input
              type="file"
              hidden
              id="browse"
              onChange={handleFileChange}
              accept={supportedFileTypes}
              multiple
            />
            <Button type="button" className="bg-sky-600 hover:bg-sky-500">
              <Label htmlFor="browse" className="browse-btn border">
                Browse files
              </Label>
            </Button>
          </>
          {errorMessage && (
            <div className="error-message text-red-500 mt-4">
              <p>{errorMessage}</p>
            </div>
          )}
        </div>
      </section>
      <section className="mt-4">
        {importData.length > 0 && <PreviewTable data={importData} />}
      </section>
    </>
  )
}

export default DragNDrop
