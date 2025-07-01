import React, { useMemo, useState, useEffect } from "react";
import {
    useReactTable,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    flexRender
} from "@tanstack/react-table";
import { useAxios } from "../../config/hooks";
import * as XLSX from "xlsx"; // Import SheetJS
import { Printer } from "@phosphor-icons/react";


export default function LaporanTestDrive() {
    const [data, setData] = useState([]);
    const beaxios = useAxios();
    const [filterInput, setFilterInput] = useState("");

    const fetchData = () => {
        beaxios.get("/testdrives")
            .then(res => {
                setData(res.data.data);
                console.log(res.data.data);
            })
            .catch(err => console.error(err.response));
    };

    useEffect(() => {
        fetchData();
    }, []);

    const columns = useMemo(() => [
        { 
            header: "No", 
            accessorKey: "id", 
            cell: ({ row }) => (<span>{parseInt(row.id) + 1}</span>) 
        },
        { header: "Customer", accessorKey: "name" },
        { 
            header: "Car Merk", 
            accessorKey: "car.merk", 
            cell: ({ row }) => row.original.car?.merk || "-" 
        },
        { 
            header: "Type", 
            accessorKey: "car.type", 
            cell: ({ row }) => row.original.car?.type || "-" 
        },
        { 
            header: "Duration (Minutes)", 
            cell: ({ row }) => {
                const { start_in, finished_in } = row.original;
    
                if (!start_in || !finished_in) return "-";
    
                // Konversi waktu "HH:MM:SS" ke menit
                const toMinutes = (time) => {
                    const [hh, mm, ss] = time.split(":").map(Number);
                    return hh * 60 + mm + ss / 60; // Konversi jam dan detik ke menit
                };
    
                const duration = toMinutes(finished_in) - toMinutes(start_in);
                return duration > 0 ? `${duration.toFixed(0)} min` : "-";
            }
        },
        { 
            header: "Status", 
            accessorKey: "is_finished", 
            cell: ({ row }) => row.original.is_finished === 1 ? "Completed" : "Pending" 
        }
    ], []);
    

    const table = useReactTable({
        columns,
        data,
        initialState: { pagination: { pageSize: 5 } },
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
    });

    // Function untuk export ke Excel
    const exportToExcel = () => {
        // Format data untuk Excel
        const excelData = data.map((row, index) => ({
            No: index + 1,
            Nama: row.name,
            "Merk": row.car?.merk || "-",
            "Type": row.car?.type || "-",
            "Time Start": row.start_in,
            "Time Finish": row.finished_in,
            "Status": row.is_finished === 1 ? "Completed" : "Pending",
        }));
    
        // Buat worksheet dari data JSON (hindari header duplikat)
        const worksheet = XLSX.utils.json_to_sheet(excelData);
    
        // Styling header secara manual
        const headers = ["No", "Nama", "Merk", "Type", "Time Start", "Time Finish", "Status"];
        XLSX.utils.sheet_add_aoa(worksheet, [headers], { origin: "A1" });
    
        // Ambil range data untuk memberi border
        const range = XLSX.utils.decode_range(worksheet["!ref"]);
        
        // Terapkan border ke seluruh sel
        for (let row = range.s.r; row <= range.e.r; row++) {
            for (let col = range.s.c; col <= range.e.c; col++) {
                const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
    
                if (!worksheet[cellAddress]) continue;
    
                // Terapkan bold untuk header (baris pertama)
                if (row === 0) {
                    worksheet[cellAddress].s = { font: { bold: true } };
                }
    
                // Terapkan border ke semua sel
                worksheet[cellAddress].s = {
                    border: {
                        top: { style: "thin", color: { rgb: "000000" } },
                        bottom: { style: "thin", color: { rgb: "000000" } },
                        left: { style: "thin", color: { rgb: "000000" } },
                        right: { style: "thin", color: { rgb: "000000" } }
                    }
                };
            }
        }
    
        // Buat workbook dan export file
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Laporan Test Drive");
        XLSX.writeFile(workbook, "Laporan_test_drive_.xlsx");
    };
    

    return (
        <>
            <div className="d-flex w-100 justify-content-between mb-5">
                <h3 className="text-mute fw-normal">Report</h3>
                <button className="btn btn-primary" onClick={exportToExcel}><Printer size={20}/> Print report</button>
            </div>

            <div className="bg-white d-flex flex-column shadow rounded p-4">
                <input
                    type="text"
                    className="border rounded align-self-end p-1 mb-3"
                    placeholder="Search..."
                    value={filterInput}
                    onChange={(e) => {
                        setFilterInput(e.target.value);
                        table.setGlobalFilter(e.target.value);
                    }}
                />
                <table className="border-collapse border w-full">
                    <thead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((column) => (
                                    <th
                                        key={column.id}
                                        onClick={column.column.getToggleSortingHandler()}
                                        className="border p-2 cursor-pointer"
                                    >
                                        {column.column.columnDef.header}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map((row) => (
                                <tr key={row.id}>
                                    {row.getVisibleCells().map((cell) => (
                                        <td key={cell.id} className="border p-2">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="text-center p-3 text-gray-500">
                                    There's no data yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
                <div className="mt-2 align-self-end">
                    <button
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                        className="mr-2 border px-2 py-1"
                    >
                        Previous
                    </button>
                    <button
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                        className="border px-2 py-1"
                    >
                        Next
                    </button>
                </div>
            </div>
        </>
    );
}
