"use client"

import ImportHeader from "@/components/lead/ui/importHeader"
import { Separator } from "@/components/ui/separator"
import { useImport } from "./importContext"
import ImportPreviewTable from "@/packages/import/components/importPreviewTable"

const LeadImport = () => {
  const { currentStep, fileUploadSteps, files, importData } = useImport()
  // Array of steps with components and optional buttons

  return (
    <div className="py-2 overflow-x-hidden w-full max-w-full">
      <ImportHeader currentStep={currentStep} />
      <Separator />
      {fileUploadSteps[currentStep]}
      {files.length > 0 && <ImportPreviewTable data={importData} />}
    </div>
  )
}

export default LeadImport
