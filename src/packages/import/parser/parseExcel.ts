/**
 * Parses a file (CSV, Excel) and returns the data as an array of objects using SheetJS.
 *
 * @param {File} file - The file to parse (supports CSV and Excel files).
 * @returns {Promise<any[]>} - A promise that resolves to an array of objects representing the file data.
 */
import * as XLSX from "xlsx"

export function parseFile(file: File): Promise<any[]> {
  return new Promise((resolve, reject) => {
    // Check if the file is valid
    if (!file) {
      return reject(
        new Error("Invalid file. Please provide a valid CSV or Excel file.")
      )
    }

    const reader = new FileReader()

    reader.onload = function (event) {
      try {
        const data = new Uint8Array(event.target?.result as ArrayBuffer)
        const workbook = XLSX.read(data, { type: "array" })

        // Assume the first sheet is the one to parse
        const sheetName = workbook.SheetNames[0]
        const sheet = workbook.Sheets[sheetName]

        // Convert sheet data to JSON
        const jsonData = XLSX.utils.sheet_to_json(sheet, { defval: "" })

        resolve(jsonData)
      } catch (error) {
        reject(error)
      }
    }

    reader.onerror = function (error) {
      reject(error)
    }

    reader.readAsArrayBuffer(file)
  })
}
