import React, { useEffect, useState } from "react";
import { AuthGuard } from "../../config/guard";
import { useAxios } from "../../config/hooks";
import { formatDate } from "../../config/provider";
import Swal from "sweetalert2";
import { Pencil, TrashSimple } from "@phosphor-icons/react";


export default function Registration(){

    const beaxios = useAxios();
    const [registrator, setRegistrator] = useState();
    const [cars, setCars] = useState();
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
    const [data, setData] = useState([]);
    const [popUp, setPopUp] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [formErrors, setFormErrors] = useState();

    function showPopUp(data = null){
        setPopUp(!popUp);
        if(data?.car){
            setRegistrator(data);
            setIsEdit(true);
        }else{
            setIsEdit(false);
            setRegistrator({car: data, car_id: data.id});
            console.log(registrator);
        }
    }

    function handleSubmit(e){
        e.preventDefault();

        const request = isEdit ? beaxios.put(`/testdrives/${registrator?.id}`, registrator) : beaxios.post(`/testdrives`, registrator);

        request.then(res => {
            Swal.fire({
                icon: "success",
                text: res.data.message,
                timer: 1000
            }).then(() => {
                window.location.reload();
            })
        }).catch(err => {
            setFormErrors(err.response.data.errors)
            Swal.fire({
                icon: "error",
                text: err?.response?.data?.message,
                timer : 1000
            })
        })
    }

    function handleChange(e){
        setRegistrator({...registrator, [e.target.name]: e.target.value})
    }

    function handleDelete(e){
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
                beaxios.delete(`/testdrives/${e.target.value}`)
                .then((res) => {
                  Swal.fire({
                    title: "Deleted!",
                    text: res.data.message,
                    icon: "success",
                    timer: 1000
                  }).then(() => fetchRegistrator());
                })
                .catch((err) => {
                  Swal.fire({ title: err.response.data.message, icon: "error" });
                });
            }
          });
    }
    
    const sortedData = React.useMemo(() => {
        if (!data || data.length === 0) return [];

        let sortableItems = [...data];

        if (sortConfig.key) {
            sortableItems.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === "asc" ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === "asc" ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [data, sortConfig]);

    const requestSort = (key) => {
        let direction = "asc";
        if (sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key, direction });
    };

    function fetchRegistrator(){
        beaxios.get("/testdrives").then(res=> {
            setData(res.data.data)
        }).catch(err => console.error(err.response))
    }

    useEffect(() => {
        beaxios.get("/cars").then(res => {
            setCars(res.data.data)
            console.log(res.data.data)
        }).catch(err => {
            console.log("Err"+err.response)
        })

        fetchRegistrator()

    },[])
    
    return (
        <AuthGuard>
        <div className="">
            <div className="d-grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
        {cars && cars.map((car, i) => (
            <div key={i} className="card shadow-sm">
                <div className="card-body">
                    <span style={{ cursor: "pointer", textDecoration: 'underlined', color: "blue" }} onClick={() => showPopUp(car)}>    
                        <h5 className="card-title text-primary mb-1">{car.merk}</h5>
                    </span>
                    <p className="card-text mb-1 text-primary">{car.type}</p>
                    <p className="text-danger mb-2">Armada: {car.qty}</p>
                    <p className="text-danger mb-2">Antrian: {car.queue}</p>
                </div>
            </div>
        ))}
            </div>



            <table className="w-100 mt-3 border table table-bordered table-hover border-collapse">
                <thead>
                    <tr className="bg-gray-200 border-bottom">
                        <th
                            className="p-3 cursor-pointer"
                            onClick={() => requestSort("id")}
                        >
                            No. {sortConfig.key === "id" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                        </th>
                        <th
                            className="p-3 cursor-pointer"
                            onClick={() => requestSort("name")}
                        >
                            Nama {sortConfig.key === "name" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                        </th>
                        <th
                            className="p-3 cursor-pointer"
                            onClick={() => requestSort("wa")}
                        >
                            No HP {sortConfig.key === "wa" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                        </th>
                        <th
                            className="p-3 cursor-pointer"
                            onClick={() => requestSort("kc")}
                        >
                            Kantor Cabang {sortConfig.key === "kc" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                        </th>
                        <th 
                            className="p-3 cursor-pointer"
                            onClick={() => requestSort("car.merk")}
                        >
                            Merk {sortConfig.key === "car.merk" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                        </th>
                        <th 
                            className="p-3 cursor-pointer"
                            onClick={() => requestSort("car.type")}
                        >
                            Type {sortConfig.key === "car.type" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                        </th>
                        <th 
                            className="p-3 cursor-pointer"
                            onClick={() => requestSort("created_at")}
                        >
                            Tanggal {sortConfig.key === "created_at" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                        </th>
                        <th className="p-3 cursor-pointer">
                            Action
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {sortedData ? sortedData.map((item, i) => (
                        <tr key={item.id} className="border-bottom">
                            <td className="px-3">{item.id}</td>
                            <td className="px-3">{item.name}</td>
                            <td className="px-3">{item.wa}</td>
                            <td className="px-3">{item.kc}</td>
                            <td className="px-3">{item?.car?.merk}</td>
                            <td className="px-3">{item?.car?.type}</td>
                            <td className="px-3">{formatDate(item.created_at)}</td>
                            <td className="px-3 d-flex">
                                <button className="btn btn-sm btn-warning" onClick={() => {showPopUp(item)}}><Pencil size={20}/></button>
                                    <button className="btn btn-sm btn-danger ms-2" value={item.id} onClick={handleDelete} ><TrashSimple size={20}/></button>
                            </td>
                        </tr>
                    )) : isLoad ? (
                        <tr className="border-bottom">
                            <td className="px-3">Data Empty</td>
                        </tr>
                    ) : (
                        <div>Loading...</div>
                    )}
                </tbody>
            </table>

            {popUp && (
                <div className="position-absolute p-3 top-0 start-50 mx-5 mt-5 rounded translate-middle-x bg-light border shadow z-5" style={{height:"auto", width:"45rem"}}>
                <p className="fs-3 border-bottom border-dark text-muted">{isEdit  ? "Update Data" : "Add New Car"}</p>
                <div className="mt-4 w-100">
                    <form action="" method="post" className="px-2" onSubmit={handleSubmit}>
                        <div class="mb-3 row ps-4">
                            <label for="merk" class="col-sm-2 text-muted col-form-label">Nama</label>
                            <div class="col-sm-10">
                                <input type="text" onChange={handleChange} name="name" value={registrator?.name || ""} class="form-control" id="name"/>
                                {formErrors?.name && (<span className="text-danger">{formErrors.name[0]}</span>)}
                            </div>
                        </div>
                        <div class="mb-3 row ps-4">
                            <label for="type" class="col-sm-2 text-muted col-form-label">No Hp</label>
                            <div class="col-sm-10">
                                <input type="text" onChange={handleChange} value={registrator?.wa || ""} name="wa" class="form-control" id="wa"/>
                                {formErrors?.wa && (<span className="text-danger">{formErrors.wa[0]}</span>)}
                            </div>
                        </div>
                        <div class="mb-3 row ps-4">
                            <label for="kc" class="col-sm-2 text-muted col-form-label">Kantor Cabang</label>
                            <div class="col-sm-10">
                                <input type="text" onChange={handleChange} value={registrator?.kc || ""} name="kc" class="form-control" id="kc"/>
                                {formErrors?.kc && (<span className="text-danger">{formErrors.kc[0]}</span>)}
                            </div>
                        </div>
                        <div className="mb-3 row ps-4">
                            <label htmlFor="keterangan" className="col-sm-2 text-muted col-form-label">Keterangan</label>
                            <div className="col-sm-10">
                                <textarea 
                                    onChange={handleChange} 
                                    value={registrator?.keterangan || ""} 
                                    name="keterangan" 
                                    className="form-control" 
                                    id="keterangan" 
                                    rows="4" // Sesuaikan jumlah baris yang diinginkan
                                />
                                {/* {formErrors?.type && (<span className="text-danger">{formErrors.type[0]}</span>)} */}
                            </div>
                        </div>
                        <h4 className="text-muted">Test Drive</h4>
                        <div class="mb-3 row ps-4">
                            <label for="dealer" class="col-sm-2 text-muted col-form-label">Merk</label>
                            <div class="col-sm-10">
                                <input type="text" onChange={handleChange} name="dealer" value={registrator?.car?.merk || ""} class="form-control" id="dealer" disabled readonly/>
                            </div>
                        </div>
                        <div class="mb-3 row ps-4">
                            <label for="pic_dealer" class="col-sm-2 text-muted col-form-label">Type</label>
                            <div class="col-sm-10">
                                <input type="text" onChange={handleChange} name="pic_dealer" value={registrator?.car?.type || ""} class="form-control" id="pic_dealer" disabled readonly/>
                            </div>
                        </div>
                        <div class="mb-3 row ps-4">
                            <label for="hp_dealer" class="col-sm-2 text-muted col-form-label">Tanggal</label>
                            <div class="col-sm-10">
                                <input type="text" onChange={handleChange} name="hp_dealer" value={formatDate(registrator?.created_at ?? Date.now())} class="form-control" id="hp_dealer" disabled readonly/>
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
        </AuthGuard>
    )
}