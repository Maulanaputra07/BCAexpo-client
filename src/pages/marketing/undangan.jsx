import React, { useMemo, useState, useEffect } from "react";
import { useAxios } from "../../config/hooks";
import {
    useReactTable,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    flexRender
} from "@tanstack/react-table";
import { Pencil } from "@phosphor-icons/react";
import Swal from "sweetalert2";



export default function Undangan(){
    const [undangan, setUndangan] = useState([]);
    const [formUndangan, setFormUndangan] = useState();
    const [formErrors, setFormErrors] = useState();
    const beaxios = useAxios();
    const [filterInput, setFilterInput] = useState("");
    const [popUp, setPopUp] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    

    const fetchData = () => {
        beaxios.get("/undangans")
            .then(res => {
                setUndangan(res.data.data);
                console.log(res.data.data);
            })
            .catch(err => console.error(err.response));
    }

    useEffect(() => {
        fetchData();
    }, []);

    function showPopUp(undangan = null){
        setPopUp(!popUp);
        setFormErrors();
        if(undangan){
          console.log(undangan);
            setFormUndangan(undangan);
            setIsEdit(true);
        }else{
            setFormUndangan({});
            setIsEdit(false);
        }
    }

    function handleSubmit(e) {
        e.preventDefault();
        const request = isEdit ? beaxios.put(`/undangans/${formUndangan.id}`, formData) : beaxios.post("/undangans", formUndangan);

        request
            .then((res) => {
                Swal.fire({
                    title: isEdit ? "Success update car" : "Success add nasabah",
                    icon: "success",
                }).then(() => {
                    window.location.reload();
                    showPopUp();
                });
            })
            .catch((err) => {
                setFormErrors(err.response.data.errors);
                console.log(err.response.data.errors);
            }).finally(() => fetchData())
    }

    function handleChange(e){
        setFormUndangan({...formUndangan, [e.target.name]: e.target.value});
    }

    const columns = useMemo(() => [
        { header: "No", cell: ({ row }) => <span>{row.index + 1}</span> },
        { header: "Code", accessorKey: "id" },
        { header: "Nama", accessorKey: "name" },
        { header: "Kantor cabang", accessorKey: "kc" },
        { header: "Status", accessorKey: "status", cell: ({ row }) => row.original.status === 1 ? "Checkin" : "-" },
        {
            header: "Action",
            accessorKey: "action",
            cell: ({ row }) => (
              <div className="flex gap-3">
                <button className="btn btn-warning" onClick={() => showPopUp(row.original)}><Pencil size={20} /></button>
              </div>
            ),
          },
    ], []);

    const table = useReactTable({
        columns,
        data: undangan,
        initialState: { pagination: { pageSize: 5 } },
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
    });

    return (
        <>
            <div className="d-flex justify-content-between w-100 mb-3">
                <h3 className="text-muted fw-normal">Daftar Undangan</h3>
                <button className="btn btn-danger" onClick={() => showPopUp()}>+ Add Nasabah</button>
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

            {popUp && (
                <div className="position-absolute p-3 top-0 start-50 mx-5 mt-5 rounded translate-middle-x bg-light border shadow z-5" style={{height:"auto", width:"45rem"}}>
                    <p className="fs-3 border-bottom border-dark text-muted">{isEdit  ? "Update" : "Add New Nasabah"}</p>
                    <div className="mt-4 w-100">
                        <form action="" method="post" className="px-2" onSubmit={handleSubmit}>
                            <div class="mb-3 row ps-4">
                                <label for="merk" class="col-sm-2 text-muted col-form-label">Nama</label>
                                <div class="col-sm-10">
                                    <input type="text" onChange={handleChange} name="name" value={formUndangan.name || ""} class="form-control" id="merk"/>
                                    {formErrors?.name && (<span className="text-danger">{formErrors.name[0]}</span>)}
                                </div>
                            </div>
                            <div class="mb-3 row ps-4">
                                <label for="merk" class="col-sm-2 text-muted col-form-label">Kantor Cabang</label>
                                <div class="col-sm-10">
                                    <input type="text" onChange={handleChange} name="kc" value={formUndangan.kc || ""} class="form-control" id="merk"/>
                                    {formErrors?.kc && (<span className="text-danger">{formErrors.kc[0]}</span>)}
                                </div>
                            </div>
                            {/* <div class="mb-3 row ps-4">
                                <label for="status" class="col-sm-2 text-muted col-form-label">KC</label>
                                <div class="col-sm-10">
                                    <select name="status" id="status" className="w-100 p-2 rounded" onChange={handleChange}>
                                        <option value={"KCU Pemuda"} selected={formUndangan.status == 1} >KCU Pemuda</option>
                                        <option value={"KCU Gang Tengah"} selected={formUndangan.status == 0} >KCU Gang Tengah</option>
                                        <option value={"umum"} selected={formUndangan.status == 0} >Umum</option>
                                    </select>
                                    {formErrors?.status && (<span className="text-danger">{formErrors.status[0]}</span>)}
                                </div>
                            </div> */}
                            <div class="mb-3 row ps-4">
                                <label for="type" class="col-sm-2 text-muted col-form-label">HP</label>
                                <div class="col-sm-10">
                                    <input type="text" onChange={handleChange} value={formUndangan.hp || ""} name="hp" class="form-control" id="type"/>
                                    {formErrors?.hp && (<span className="text-danger">{formErrors.hp[0]}</span>)}
                                </div>
                            </div>
                            
                            <div className="d-flex w-100 justify-content-end mt-2">
                                <button className="border-0 rounded px-3 py-2" onClick={showPopUp}>Close</button>
                                <button type="submit" className="rounded px-3 py-2 border-0 text-white" style={{backgroundColor:"#2c9faf"}}>{isEdit ? "Update" : "Save"}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}