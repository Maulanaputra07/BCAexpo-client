// import React, { useState, useEffect } from "react";
// import { useAxios } from "../../config/hooks";
// import { AuthGuard } from "../../config/guard";
// import Swal from "sweetalert2";

// export default function ListCar() {
//     const beaxios = useAxios();

//     // Pastikan data diinisialisasi sebagai array untuk menghindari error
//     const [data, setData] = useState([]);
//     const [carsD`  ata, setCarsData] = useState({});
//     const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
//     const [popUp, setPopUp] = useState(false);
//     const [formErrors, setFormErrors] = useState();
//     const [isEdit, setIsEdit] = useState(false);

//     function showPopUp(car = null){
//         setPopUp(!popUp);
//         setFormErrors();
//         if(car){
//             setCarsData(car);
//             setIsEdit(true);
//         }else{
//             setCarsData({});
//             setIsEdit(false);
//         }
//     }

//     function handleChange(e){
//         setCarsData({...carsData, [e.target.name]: e.target.value});
//     }

//     function handleSubmit(e) {
//         e.preventDefault();
//         console.log(carsData);
//         const request = isEdit ? beaxios.put(`/cars/${carsData.id}`, carsData) : beaxios.post("/cars", carsData);

//         request
//             .then((res) => {
//                 Swal.fire({
//                     title: isEdit ? "Success update car" : "Success add car!",
//                     icon: "success",
//                 }).then(() => {
//                     window.location.reload();
//                     showPopUp();
//                 });
//             })
//             .catch((err) => {
//                 setFormErrors(err.response.data.errors);
//                 console.log(err.response.data.errors);
//             })
//     }

//     const sortedData = React.useMemo(() => {
//         if (!data || data.length === 0) return [];

//         let sortableItems = [...data];

//         if (sortConfig.key) {
//             sortableItems.sort((a, b) => {
//                 if (a[sortConfig.key] < b[sortConfig.key]) {
//                     return sortConfig.direction === "asc" ? -1 : 1;
//                 }
//                 if (a[sortConfig.key] > b[sortConfig.key]) {
//                     return sortConfig.direction === "asc" ? 1 : -1;
//                 }
//                 return 0;
//             });
//         }
//         return sortableItems;
//     }, [data, sortConfig]);

//     const requestSort = (key) => {
//         let direction = "asc";
//         if (sortConfig.key === key && sortConfig.direction === "asc") {
//             direction = "desc";
//         }
//         setSortConfig({ key, direction });
//     };

//     function handleDelete(e){
//         beaxios.delete(`/cars/${e.target.value}`).then((res) => {
//             Swal.fire({
//                 title: res.data.message,
//                 icon: "success",
//             }).then(() => {
//                 window.location.reload();
//             });
//         }).catch(err => {
//             Swal.fire({
//                 title: err.response.data.message,
//                 icon: "error",
//             })
//         })
//     }

//     function fetchData(){
//         beaxios
//         .get("/cars")
//         .then((res) => {
//             setData(res.data.data);
//         })
//         .catch((err) => {
//             console.error("Error fetching data:", err);
//         });

    
//     }

//     useEffect(() => {
//         fetchData()
//     }, []);

//     return (
//         <AuthGuard>
//             <div className="d-flex w-100 align-items-center justify-content-between ps-3">
//                 <p className="text-muted fs-3">List Cars</p>
//                 <button className="btn btn-danger py-1" onClick={()=> showPopUp()}>+ Add Car Details</button>
//             </div>

//             <div className="w-full">
//                 <div className="p-3">
//                     {/* Wrapper untuk mengatasi overflow tabel */}
//                     <div className="overflow-x-auto max-w-full bg-white border border-gray-300 shadow-lg rounded-lg p-3">
//                         <div className="d-flex">
//                             <p>Show</p>
//                         </div>

//                         <table className="w-100 border-collapse table table-bordered table-hover border rounded">
//                             <thead>
//                                 <tr className="bg-gray-200 border-bottom">
//                                     <th className="p-3" style={{cursor: "pointer", width: "5em"}} onClick={() => requestSort("id")}>
//                                         ID {sortConfig.key === "id" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
//                                     </th>
//                                     <th className="p-3" style={{cursor: "pointer"}} onClick={() => requestSort("merk")}>
//                                         Merk {sortConfig.key === "merk" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
//                                     </th>
//                                     <th className="p-3" style={{cursor: "pointer"}} onClick={() => requestSort("type")}>
//                                         Type {sortConfig.key === "type" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
//                                     </th>
//                                     <th className="p-3" style={{cursor: "pointer"}} onClick={() => requestSort("qty")}>
//                                         Qty {sortConfig.key === "qty" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
//                                     </th>
//                                     <th className="p-3" style={{cursor: "pointer"}} onClick={() => requestSort("dealer")}>
//                                         Dealer {sortConfig.key === "dealer" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
//                                     </th>
//                                     <th className="p-3" style={{cursor: "pointer"}} onClick={() => requestSort("pic_dealer")}>
//                                         PIC Dealer {sortConfig.key === "pic_dealer" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
//                                     </th>
//                                     <th className="p-3" style={{cursor: "pointer"}} onClick={() => requestSort("hp_dealer")}>
//                                         HP Dealer {sortConfig.key === "hp_deler" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
//                                     </th>
//                                     <th className="p-3" style={{cursor: "pointer"}} onClick={() => requestSort("status")}>
//                                         Status {sortConfig.key === "status" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
//                                     </th>
//                                     <th className="p-3">Action</th>
//                                 </tr>
//                             </thead>

//                             <tbody>
//                                 {sortedData.length > 0 ? (
//                                     sortedData.map((item) => (
//                                         <tr key={item.id} className="border-bottom">
//                                             <td className="">{item.id}</td>
//                                             <td className="">{item.merk}</td>
//                                             <td className="">{item.type}</td>
//                                             <td className="">{item.qty}</td>
//                                             <td className="">{item.dealer}</td>
//                                             <td className="">{item.pic_dealer}</td>
//                                             <td className="">{item.hp_dealer}</td>
//                                             <td className="">{item.status}</td>
//                                             <td className=" d-flex">
//                                                 <button className="btn btn-sm btn-primary" onClick={() => showPopUp(item)}>Edit</button>
//                                                 <button className="btn btn-sm btn-danger ms-2" value={item.id} onClick={handleDelete} >Delete</button>
//                                             </td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     <tr>
//                                         <td colSpan="9" className="text-center p-3 text-muted">
//                                             There's no cars yet.
//                                         </td>
//                                     </tr>
//                                 )}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>


//             </div>
//         </AuthGuard>
//     );
// }
// {popUp && (

//     <div className="position-absolute p-3 top-0 start-50 mx-5 mt-5 rounded translate-middle-x bg-light border shadow z-5" style={{height:"auto", width:"45rem"}}>
//         <p className="fs-3 border-bottom border-dark text-muted">{isEdit  ? "Update" : "Add New Car"}</p>
//         <div className="mt-4 w-100">
//             <form action="" method="post" className="px-2" onSubmit={handleSubmit}>
//                 <div class="mb-3 row ps-4">
//                     <label for="merk" class="col-sm-2 text-muted col-form-label">Merk</label>
//                     <div class="col-sm-10">
//                         <input type="text" onChange={handleChange} name="merk" value={carsData.merk || ""} class="form-control" id="merk"/>
//                         {formErrors?.merk && (<span className="text-danger">{formErrors.merk[0]}</span>)}
//                     </div>
//                 </div>
//                 <div class="mb-3 row ps-4">
//                     <label for="type" class="col-sm-2 text-muted col-form-label">Type</label>
//                     <div class="col-sm-10">
//                         <input type="text" onChange={handleChange} value={carsData.type || ""} name="type" class="form-control" id="type"/>
//                         {formErrors?.type && (<span className="text-danger">{formErrors.type[0]}</span>)}
//                     </div>
//                 </div>
//                 <div class="mb-3 row ps-4">
//                     <label for="kuantitas" class="col-sm-2 text-muted col-form-label">Kuantitas</label>
//                     <div class="col-sm-10">
//                         <input type="text" onChange={handleChange} name="qty" value={carsData.qty || ""} class="form-control" id="kuantitas"/>
//                         {formErrors?.qty && (<span className="text-danger">{formErrors.qty[0]}</span>)}
//                     </div>
//                 </div>
//                 <div class="mb-3 row ps-4">
//                     <label for="dealer" class="col-sm-2 text-muted col-form-label">Dealer</label>
//                     <div class="col-sm-10">
//                         <input type="text" onChange={handleChange} name="dealer" value={carsData.dealer || ""} class="form-control" id="dealer"/>
//                         {formErrors?.dealer && (<span className="text-danger">{formErrors.dealer[0]}</span>)}
//                     </div>
//                 </div>
//                 <div class="mb-3 row ps-4">
//                     <label for="pic_dealer" class="col-sm-2 text-muted col-form-label">PIC Dealer</label>
//                     <div class="col-sm-10">
//                         <input type="text" onChange={handleChange} name="pic_dealer" value={carsData.pic_dealer || ""} class="form-control" id="pic_dealer"/>
//                     </div>
//                 </div>
//                 <div class="mb-3 row ps-4">
//                     <label for="hp_dealer" class="col-sm-2 text-muted col-form-label">HP Dealer</label>
//                     <div class="col-sm-10">
//                         <input type="text" onChange={handleChange} name="hp_dealer" value={carsData.hp_dealer || ""} class="form-control" id="hp_dealer"/>
//                     </div>
//                 </div>
//                 <div class="mb-3 row ps-4">
//                     <label for="no_hp" class="col-sm-2 text-muted col-form-label">No HP</label>
//                     <div class="col-sm-10">
//                         <input type="text" onChange={handleChange} name="no_hp" class="form-control" id="no_hp"/>
//                     </div>
//                 </div>
//                 <div class="mb-3 row ps-4">
//                     <label for="status" class="col-sm-2 text-muted col-form-label">Car Status</label>
//                     <div class="col-sm-10">
//                         <select name="status" id="status" className="w-100 p-2 rounded" onChange={handleChange}>
//                             <option value={1} selected={carsData.status == 1} >Available</option>
//                             <option value={0} selected={carsData.status == 0} >Not Available</option>
//                         </select>
//                         {/* <input type="text" onChange={handleChange} name="status" class="form-control" id="inputPassword"/> */}
//                         {formErrors?.status && (<span className="text-danger">{formErrors.status[0]}</span>)}
//                     </div>
//                 </div>
//                 <div className="d-flex w-100 justify-content-end mt-2">
//                     <button className="border-0 rounded px-3 py-2" onClick={showPopUp}>Close</button>
//                     <button type="submit" className="rounded px-3 py-2 border-0 text-white" style={{backgroundColor:"#2c9faf"}}>{isEdit ? "Update" : "Save"}</button>
//                 </div>
//             </form>
//         </div>
//     </div>
// )}

import React, { useMemo, useState, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender
} from "@tanstack/react-table";
import Swal from "sweetalert2";
import { useAxios } from "../../config/hooks";
import { Pencil, TrashSimple } from "@phosphor-icons/react";


const ListCar = () => {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState();
  const [loading, setLoading] = useState(true);
  const [filterInput, setFilterInput] = useState("");
    const beaxios = useAxios();
    const [popUp, setPopUp] = useState(false);
    const [formErrors, setFormErrors] = useState();
    const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    fetchData()
  }, []);
  
  const fetchData = () => {
    beaxios.get("/cars")
    .then((response) => {
      setData(response.data.data);
      console.log(response.data.data);
      setLoading(false);
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
      setLoading(false);
    });
  };

      function showPopUp(car = null){
        setPopUp(!popUp);
        setFormErrors();
        if(car){
          console.log(car);
            setFormData(car);
            setIsEdit(true);
        }else{
            setFormData({status: 1});
            setIsEdit(false);
        }
      }

    function handleChange(e){
        setFormData({...formData, [e.target.name]: e.target.value});
    }

        function handleSubmit(e) {
        e.preventDefault();
        const request = isEdit ? beaxios.put(`/cars/${formData.id}`, formData) : beaxios.post("/cars", formData);

        request
            .then((res) => {
                Swal.fire({
                    title: isEdit ? "Success update car" : "Success add car!",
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


  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
          beaxios.delete(`/cars/${id}`)
          .then((res) => {
            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success",
              timer: 1000
            }).then(() => fetchData());
          })
          .catch((err) => {
            Swal.fire({ title: err.response.data.message, icon: "error" });
          });
      }
    });

  };

  const columns = useMemo(
    () => [
      { header: "No", accessorKey: "id", cell: ({row}) => (
        <span>{parseInt(row.id) + 1}</span>
  )},
      { header: "Merk", accessorKey: "merk" },
      { header: "Type", accessorKey: "type" },
      { header: "Qty", accessorKey: "qty" },
      { header: "Dealer", accessorKey: "dealer" },
      { header: "PIC Dealer", accessorKey: "pic_dealer" },
      { header: "HP Dealer", accessorKey: "hp_dealer" },
      { header: "Status", accessorKey: "status" },
      {
        header: "Action",
        accessorKey: "action",
        cell: ({ row }) => (
          <div className="flex gap-3">
            <button className="btn btn-warning" onClick={() => showPopUp(row.original)}><Pencil size={20} /></button>
            <button className="btn btn-danger" onClick={() => handleDelete(row.original.id)}><TrashSimple size={20} /></button>
          </div>
        ),
      },
    ],
    []
  );

  // const dataTable = useMemo;

  const table = useReactTable({
    columns,
    data,
    initialState: { pagination: { pageSize: 5 } },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  if (loading) {
    return <p className="p-4">Loading data...</p>;
  }

  return (
    <div className="px-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold">List Cars</h5>
        <button className="bg-red-500 text-white px-3 py-1 btn btn-danger" onClick={() => showPopUp()}>+ Add Car Details</button>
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
                  {/* {column.column.getIsSorted() === "desc" ? " 🔽" : column.column.getIsSorted() === "asc" ? " 🔼" : ""} */}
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
        There's no cars yet.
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
            <p className="fs-3 border-bottom border-dark text-muted">{isEdit  ? "Update" : "Add New Car"}</p>
            <div className="mt-4 w-100">
                <form action="" method="post" className="px-2" onSubmit={handleSubmit}>
                    <div class="mb-3 row ps-4">
                        <label for="merk" class="col-sm-2 text-muted col-form-label">Merk</label>
                        <div class="col-sm-10">
                            <input type="text" onChange={handleChange} name="merk" value={formData.merk || ""} class="form-control" id="merk"/>
                            {formErrors?.merk && (<span className="text-danger">{formErrors.merk[0]}</span>)}
                        </div>
                    </div>
                    <div class="mb-3 row ps-4">
                        <label for="type" class="col-sm-2 text-muted col-form-label">Type</label>
                        <div class="col-sm-10">
                            <input type="text" onChange={handleChange} value={formData.type || ""} name="type" class="form-control" id="type"/>
                            {formErrors?.type && (<span className="text-danger">{formErrors.type[0]}</span>)}
                        </div>
                    </div>
                    <div class="mb-3 row ps-4">
                        <label for="kuantitas" class="col-sm-2 text-muted col-form-label">Kuantitas</label>
                        <div class="col-sm-10">
                            <input type="text" onChange={handleChange} name="qty" value={formData.qty || ""} class="form-control" id="kuantitas"/>
                            {formErrors?.qty && (<span className="text-danger">{formErrors.qty[0]}</span>)}
                        </div>
                    </div>
                    <div class="mb-3 row ps-4">
                        <label for="dealer" class="col-sm-2 text-muted col-form-label">Dealer</label>
                        <div class="col-sm-10">
                            <input type="text" onChange={handleChange} name="dealer" value={formData.dealer || ""} class="form-control" id="dealer"/>
                            {formErrors?.dealer && (<span className="text-danger">{formErrors.dealer[0]}</span>)}
                        </div>
                    </div>
                    <div class="mb-3 row ps-4">
                        <label for="pic_dealer" class="col-sm-2 text-muted col-form-label">PIC Dealer</label>
                        <div class="col-sm-10">
                            <input type="text" onChange={handleChange} name="pic_dealer" value={formData.pic_dealer || ""} class="form-control" id="pic_dealer"/>
                        </div>
                    </div>
                    <div class="mb-3 row ps-4">
                        <label for="hp_dealer" class="col-sm-2 text-muted col-form-label">HP Dealer</label>
                        <div class="col-sm-10">
                            <input type="text" onChange={handleChange} name="hp_dealer" value={formData.hp_dealer || ""} class="form-control" id="hp_dealer"/>
                        </div>
                    </div>
                    
                    <div class="mb-3 row ps-4">
                        <label for="status" class="col-sm-2 text-muted col-form-label">Car Status</label>
                        <div class="col-sm-10">
                            <select name="status" id="status" className="w-100 p-2 rounded" onChange={handleChange}>
                                <option value={1} selected={formData.status == 1} >Available</option>
                                <option value={0} selected={formData.status == 0} >Not Available</option>
                            </select>
                            {/* <input type="text" onChange={handleChange} name="status" class="form-control" id="inputPassword"/> */}
                            {formErrors?.status && (<span className="text-danger">{formErrors.status[0]}</span>)}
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

    </div>

  );
};

export default ListCar;
