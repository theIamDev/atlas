import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";
import LeadImportNavButtons from "../../../../ui/leadImport/leadImportNavButtons";
import { useImport } from "../importContext";
import { MoveRight, MoveLeft, Check, AlertCircle } from "lucide-react"; // Assuming lucide-react is available, or use your existing icons
import { useToast } from "@/components/ui/use-toast";

export const HeaderMapping = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedMapping, setSelectedMapping] = useState<{
    [key: string]: string;
  }>({});
  const [invalidFields, setInvalidFields] = useState<{
    [key: string]: boolean;
  }>({});

  const {
    database_cols,
    headers,
    handlePrevStep,
    handleNextStep,
    importData,
    setFinalData,
  } = useImport();

  const handleHeaderChange = (header: string, column: string) => {
    setSelectedMapping((prev: { [key: string]: string }) => ({
      ...prev,
      [header]: column,
    }));
    setInvalidFields((prev) => ({
      ...prev,
      [header]: false,
    }));
  };

  const handleHeaderSubmit = (): void => {
    try {
      setIsLoading(true);

      const REQUIRED_FIELDS: string[] = ["name", "contact", "assigned_to"];

      interface ValidationResult {
        isValid: boolean;
        missingFields: string[];
      }

      interface Row {
        [key: string]: string;
      }

      const validateRow = (row: Row): ValidationResult => {
        const missingFields = REQUIRED_FIELDS.filter((field) => {
          const value = row[field];
          return !String(value)?.trim();
        });

        return {
          isValid: missingFields.length === 0,
          missingFields,
        };
      };

      const mapRowToDatabaseCols = (row: Row): Row => {
        return database_cols.reduce((newRow: Row, col: string) => {
          const mappedHeader = selectedMapping[col];
          newRow[col] = mappedHeader ? row[mappedHeader] || "" : "";
          return newRow;
        }, {} as Row);
      };

      const transformAndValidateData = (data: Row[]): Row[] | null => {
        const transformed = data
          .map((row: Row, index: number) => {
            try {
              const newRow = mapRowToDatabaseCols(row);

              const { isValid, missingFields } = validateRow(newRow);
              if (!isValid) {
                toast({
                  title: `Validation Error in Row ${index + 1}`,
                  description: `The following fields are missing: ${missingFields.join(
                    ", ",
                  )}`,
                });
                return null;
              }

              return newRow;
            } catch (rowError: any) {
              toast({
                title: `Row Processing Error in Row ${index + 1}`,
                description: `Error processing row: ${rowError.message}`,
              });
              return null;
            }
          })
          .filter((row): row is Row => row !== null);

        if (transformed.length !== data.length) {
          toast({
            title: "Transformation Error",
            description:
              "Some rows failed validation. Please review the errors provided for each row.",
          });
          return null;
        }

        return transformed;
      };

      const transformedData = transformAndValidateData(importData);
      if (!transformedData) {
        const missingMappings = REQUIRED_FIELDS.filter(
          (field) => !selectedMapping[field],
        );

        setInvalidFields(
          missingMappings.reduce(
            (acc, field) => ({
              ...acc,
              [field]: true,
            }),
            {},
          ),
        );

        toast({
          title: "Validation Failed",
          description:
            "One or more rows contain errors. Please review the highlighted fields and correct them.",
        });
        return; // Prevent moving to the next step
      }

      setFinalData(transformedData);
      handleNextStep(); // Proceed to the next step if no errors
    } catch (error: any) {
      toast({
        title: "Submission Error",
        description: `An error occurred during submission: ${error.message}`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to separate fields for UI only
  const priorityKeys = ["name", "contact", "assigned_to"];
  const priorityCols = database_cols.filter((col) =>
    priorityKeys.includes(col),
  );
  const otherCols = database_cols.filter((col) => !priorityKeys.includes(col));

  const renderMappingCard = (header: string, isPriority: boolean = false) => {
    const isInvalid = invalidFields[header];
    const isMapped = !!selectedMapping[header];

    return (
      <div
        key={header}
        className={`group relative flex flex-col justify-between rounded-xl p-5 transition-all duration-200 border ${
          isInvalid
            ? "border-red-500 bg-red-50/50 ring-1 ring-red-200"
            : isPriority
              ? "border-indigo-100 bg-white shadow-sm hover:shadow-md hover:border-indigo-200"
              : "border-gray-200 bg-gray-50/50 hover:bg-white hover:border-gray-300"
        }`}
      >
        <div className="flex justify-between items-start mb-3">
          <label
            htmlFor={`select-${header}`}
            className={`text-xs font-semibold uppercase tracking-wider ${
              isInvalid ? "text-red-600" : "text-gray-500"
            }`}
          >
            {header.replace(/_/g, " ")}
          </label>
          {isMapped && !isInvalid && (
            <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <Check size={12} strokeWidth={3} />
            </div>
          )}
          {isInvalid && (
            <div className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center text-red-600">
              <AlertCircle size={12} strokeWidth={3} />
            </div>
          )}
        </div>

        <div className="relative">
          <Select
            onValueChange={(value) => handleHeaderChange(header, value)}
            value={selectedMapping[header]} // Explicitly binding value
          >
            <SelectTrigger
              className={`w-full h-11 px-4 border shadow-sm transition-all focus:ring-2 ${
                isInvalid
                  ? "border-red-300 bg-white text-red-900 focus:ring-red-200"
                  : isPriority
                    ? "border-gray-200 bg-gray-50 focus:bg-white focus:border-indigo-500 focus:ring-indigo-100"
                    : "border-gray-200 bg-white focus:border-gray-400 focus:ring-gray-100"
              }`}
            >
              <SelectValue placeholder="Select column..." />
            </SelectTrigger>
            <SelectContent className="max-h-64">
              {headers.map((option) => (
                <SelectItem
                  key={option}
                  value={option}
                  className="cursor-pointer py-2.5"
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 space-y-8">
      {/* Navigation & Actions */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md py-4 border-b border-gray-100 -mx-4 px-4 mb-6">
        <LeadImportNavButtons
          buttons={[
            {
              btnText: "Previous",
              btnIcon: <MoveLeft size={16} />,
              btnFn: handlePrevStep,
              disabled: false,
            },
            {
              btnText: "Complete Mapping",
              btnIcon: <MoveRight size={16} />,
              btnFn: handleHeaderSubmit,
              variant: "affirmative",
              disabled: false,
            },
          ]}
        />
      </div>

      {isLoading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600"></div>
        </div>
      )}

      {/* Priority Fields Section */}
      <section>
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            Primary Identification
            <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
              Required
            </span>
          </h3>
          <p className="text-sm text-gray-500">
            Map these fields to create the core lead profile.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {priorityCols.map((header) => renderMappingCard(header, true))}
        </div>
      </section>

      {/* Divider */}
      {otherCols.length > 0 && (
        <div className="relative">
          <div
            className="absolute inset-0 flex items-center"
            aria-hidden="true"
          >
            <div className="w-full border-t border-gray-100"></div>
          </div>
          <div className="relative flex justify-start">
            <span className="pr-3 bg-white text-sm font-medium text-gray-400">
              Additional Fields
            </span>
          </div>
        </div>
      )}

      {/* Other Fields Section */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherCols.map((header) => renderMappingCard(header, false))}
        </div>
      </section>
    </div>
  );
};
