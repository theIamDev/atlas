import {
  createContext,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import { HeaderMapping } from "@/components/lead/features/createLead/importLeadResources/importSteps/headerMapping";
import FileUploader from "@/components/lead/features/createLead/importLeadResources/importSteps/fileUploader";
import FileSetter from "./importSteps/fileSetter";

const ImportContext = createContext<{
  files: File[];
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;
  importData: any[];
  setImportData: React.Dispatch<React.SetStateAction<any[]>>;
  headers: string[];
  setHeaders: React.Dispatch<React.SetStateAction<string[]>>;
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  handleRemoveFile: () => void;
  handleNextStep: () => void;
  handlePrevStep: () => void;
  database_cols: string[];
  fileUploadSteps: React.ReactNode[];
  setFinalData: React.Dispatch<
    SetStateAction<{ [key: string]: string }[] | null>
  >;
  finalData: { [key: string]: string }[] | null;
} | null>(null);

export const ImportProvider = ({ children }: { children: React.ReactNode }) => {
  const database_cols = [
    "name",
    "email",
    "contact",
    "lead_type",
    "query",
    "interested_in",
    "assigned_to",
    "product_code",
    "product_type",
    "priority",
  ];
  const fileUploadSteps = [<FileSetter />, <HeaderMapping />, <FileUploader />];
  const [files, setFiles] = useState<File[]>([]);
  const [importData, setImportData] = useState<any[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);

  const [currentStep, setCurrentStep] = useState(0);
  const [finalData, setFinalData] = useState<
    { [key: string]: string }[] | null
  >(null);

  useEffect(() => {
    if (importData.length > 0) {
      setHeaders(Object.keys(importData[0]));
    }
  }, [importData]);

  const handleRemoveFile = () => {
    // Reset all states related to file selection and data
    setFiles([]);
    setImportData([]);
    setHeaders([]);
    setCurrentStep(0); // Reset the step to the initial state
  };

  const handleNextStep = () => {
    setCurrentStep((prevStep) =>
      Math.min(prevStep + 1, fileUploadSteps.length)
    );
  };

  const handlePrevStep = () => {
    setCurrentStep((prevStep) => Math.max(prevStep - 1, 0));
  };

  return (
    <ImportContext.Provider
      value={{
        files,
        setFiles,
        importData,
        setImportData,
        headers,
        setHeaders,
        currentStep,
        setCurrentStep,
        handleRemoveFile,
        handleNextStep,
        handlePrevStep,
        database_cols,
        fileUploadSteps,
        finalData,
        setFinalData,
      }}
    >
      {children}
    </ImportContext.Provider>
  );
};

export const useImport = () => {
  const context = useContext(ImportContext);
  if (!context) {
    throw new Error("useImport must be used within an ImportProvider");
  }

  return context;
};
