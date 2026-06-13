"use client"

import React, { useState } from "react"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface PreviewTableProps {
  data: any[];
}

const ImportPreviewTable: React.FC<PreviewTableProps> = ({ data }) => {
  const headers = data.length > 0 ? Object.keys(data[0]) : []

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Calculate the number of pages
  const totalPages = Math.ceil(data.length / itemsPerPage)

  // Get the current data slice based on pagination
  const getCurrentDataSlice = () => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return data.slice(startIndex, endIndex)
  }

  // Calculate the current range of entries being displayed
  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, data.length)

  return (
    <div className=" shadow-md m-4 p-4 max-w-[1080px] mx-auto overflow-x-auto px-2">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <p className="text-xl ml-4 text-neutral-900 font-medium mt-8 pb-4">
          Preview
        </p>
        <p className="text-neutral-700 text-sm font-semibold">
          Showing {startIndex}-{endIndex} of {data.length} entries
        </p>
      </div>

      {/* Table Section */}
      <div className="min-w-[100%] max-w-[100%]">
        <Table className="table-auto w-full border border-gray-300">
          <TableCaption>A preview of the imported leads data.</TableCaption>
          <TableHeader>
            <TableRow>
              {headers.map((header, index) => (
                <TableHead
                  key={index}
                  className="px-4 py-2 text-left border border-gray-200"
                >
                  {header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {getCurrentDataSlice().map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                {headers.map((header, cellIndex) => (
                  <TableCell
                    key={cellIndex}
                    className="px-4 py-2 border border-gray-200 truncate max-w-[200px]"
                  >
                    {row[header]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Section */}
      <div className="flex justify-between items-center mt-4">
        <button
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded disabled:opacity-50"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <p className="text-sm">
          Page {currentPage} of {totalPages}
        </p>
        <button
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded disabled:opacity-50"
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default ImportPreviewTable
