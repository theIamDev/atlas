import React, { useEffect } from "react"
import DragNdrop from "@/packages/import/components/importDragNDrop"
import { MoveRight, Trash2 } from "@/components/ui/icons"
import { useImport } from "../importContext"
import LeadImportNavButtons from "@/components/lead/ui/leadImport/leadImportNavButtons"

const FileSetter = () => {
  const {
    files,
    setFiles,
    importData,
    setImportData,
    handleRemoveFile,
    handleNextStep,
  } = useImport()

  return (
    <div className="overflow-x-hidden max-w-full w-full">
      {files.length === 0 ? (
        <DragNdrop
          importData={importData}
          setImportData={setImportData}
          files={files}
          setFiles={setFiles}
        />
      ) : (
        <>
          <LeadImportNavButtons
            buttons={[
              {
                btnText: "Remove File",
                btnIcon: <Trash2 size={16} />,
                btnFn: handleRemoveFile,
                disabled: false,
              },
              {
                btnText: "Next Step",
                btnIcon: <MoveRight size={16} />,
                btnFn: handleNextStep,
                disabled: files.length === 0,
                variant: "affirmative",
              },
            ]}
          />
        </>
      )}
    </div>
  )
}

export default FileSetter
