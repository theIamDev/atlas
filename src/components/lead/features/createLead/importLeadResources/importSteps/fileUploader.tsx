"use client";

import React, { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { CheckCircle, MoveLeft } from "@/components/ui/icons";
import LeadImportNavButtons from "../../../../ui/leadImport/leadImportNavButtons";
import { useImport } from "../importContext";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/lead/urls";
import { XCircle } from "lucide-react";

const FileUploader = () => {
  const { files, handleRemoveFile, setFiles, finalData } = useImport();
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [isError, setisError] = useState<boolean>(false);
  const { toast } = useToast();
  const { callApi } = useApiContext();

  if (!finalData) {
    toast({
      title: "No Data to Upload",
      description: "Please ensure data is loaded before uploading.",
      variant: "destructive",
    });
    return null;
  }

  const handleCancelUpload = () => {
    if (isUploading) {
      toast({
        title: "Upload Canceled",
        description:
          "The upload process has been stopped. Progress has been reset.",
        variant: "default",
      });
    }
    handleRemoveFile();
    setIsUploading(false);
    setUploadProgress(0);
  };

  async function sendData(
    chunk: { [key: string]: string }[] | null,
    session_id: number | null,
    current_chunk: number | null,
    total_chunks: number | null,
  ) {
    try {
      const result = await callApi({
        method: "POST",
        server: "BACKEND",
        endpoint: apiPaths.LEAD_V1,
        body: {
          leadlist: chunk,
          metadata: {
            sourcename: files[0]?.name || "bulk upload",
            loadtype: "bulk entry",
            ...(session_id != null && { session_id }),
            current_chunk: current_chunk,
            total_chunks: total_chunks,
          },
        },
      });
      return result;
    } catch (error) {
      console.error(
        `Error sending chunk ${current_chunk}/${total_chunks}:`,
        error,
      );
      return {
        body: {
          success: false,
          errors: "Unknown error during API call",
        },
      };
    }
  }

  const handleUpload = async () => {
    try {
      // part 1 state set initial
      setIsUploading(true);
      setUploadProgress(0);
      setisError(false);

      // part 2 chunk size
      const chunkSize = 50;
      const totalsize = finalData.length;
      console.log("Total data size pushing:", totalsize);
      const totalChunks = Math.ceil(totalsize / chunkSize);

      let allChunksUploaded = true;
      let session_id = null;

      for (let i = 0; i < totalChunks; i++) {
        const chunk = finalData.slice(i * chunkSize, (i + 1) * chunkSize);
        console.log(
          `Uploading chunk ${i + 1}/${totalChunks}, size: ${chunk.length}`,
        );
        const result = await sendData(chunk, session_id, i + 1, totalChunks);
        console.log("result - ", result);
        console.log("chunk - ", i + 1);
        if (result?.meta) {
          session_id = result?.meta?.session_id;
          const progress = Math.round(((i + 1) / totalChunks) * 100);
          console.log(
            `Chunk ${result?.data} uploaded successfully. Progress: ${progress}%`,
          );
          setUploadProgress(progress);
        } else {
          const errorDetails = result?.message || "Unknown error";
          allChunksUploaded = false;
          console.error(
            `Chunk ${i + 1} failed to upload. Error: ${errorDetails}`,
          );
          toast({
            title: "Leads Upload Failed while sending",
            description: `Chunk ${
              i + 1
            } failed to upload. Error - ${errorDetails}`,
            variant: "destructive",
          });
          setisError(true);
          break;
        }
      }

      if (allChunksUploaded) {
        toast({
          title: "Leads Imported Successfully",
          description: `${finalData.length} Leads have been successfully uploaded.`,
          variant: "success",
        });
      } else {
        setisError(true);
      }
    } catch (error: any) {
      console.error("Unexpected error during upload process:", error);
      setisError(true);
      toast({
        title: "Validation or Upload Failed",
        description:
          error.message || "An unknown error occurred. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      if (!isError) {
        setUploadProgress(100);
        console.log("Upload process completed.");
      }
    }
  };

  return (
    <div>
      <LeadImportNavButtons
        buttons={[
          {
            btnText: "Cancel",
            btnIcon: <MoveLeft size={16} />,
            btnFn: handleCancelUpload,
            disabled: false,
          },
        ]}
      />
      <div className="min-h-40 w-full rounded-md border border-dashed border-sky-600 mt-4 p-4 flex flex-col items-center justify-center">
        {uploadProgress !== 100 ? (
          <>
            <div className="flex flex-col gap-2 p-4 bg-gray-100 rounded-md shadow-md">
              <p className="text-gray-700 font-medium text-sm">
                Selected File:{" "}
                <span className="text-gray-900">
                  {files[0]?.name || "No file selected yet."}
                </span>
              </p>
              {!files[0] && (
                <p className="text-gray-500 text-sm">
                  Please select a file to upload. Supported formats: JPG, PNG,
                  PDF, etc.
                </p>
              )}
            </div>

            <div className="text-center mt-6">
              <p className="text-gray-600 text-sm">
                Click the button below to upload your file. Ensure the file is
                correctly selected before proceeding.
              </p>
              <button
                type="button"
                className={`block mx-auto mt-4 px-6 py-2 text-white font-semibold rounded-md transition-all ${
                  isUploading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
                onClick={handleUpload}
                disabled={isUploading}
              >
                {isUploading ? "Uploading..." : "Upload File"}
              </button>
            </div>
          </>
        ) : isError ? (
          <>
            <XCircle color="red" />
            <p className="mt-4 text-red-600 text-center">
              CSV data upload failed!
            </p>
          </>
        ) : (
          <>
            <CheckCircle color="green" />
            <p className="mt-4 text-green-600 text-center">
              CSV data uploaded successfully!
            </p>
          </>
        )}

        {isUploading && (
          <div className="relative w-full bg-gray-200 mt-4 h-4 rounded">
            <div
              className="absolute top-0 left-0 h-4 bg-sky-500 rounded"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUploader;
