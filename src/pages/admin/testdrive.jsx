import React, { useEffect, useState } from "react";
import { AuthGuard } from "../../config/guard";
import { useAxios } from "../../config/hooks";
import Swal from "sweetalert2";

export default function TestDrive() {
    const beaxios = useAxios();
    const [queue, setQueue] = useState([]);
    const [drive, setDrive] = useState([]);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingDrive, setIsLoadingDrive] = useState(true);

    // Sorting function for queue
    const sortedData = React.useMemo(() => {
        if (!queue || queue.length === 0) return [];
        let sortableItems = [...queue];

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
    }, [queue, sortConfig]);

    // Sorting function for drive
    const sortedDrive = React.useMemo(() => {
        if (!drive || drive.length === 0) return [];
        let sortableItems = [...drive];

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
    }, [drive, sortConfig]);

    const requestSort = (key) => {
        let direction = "asc";
        if (sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key, direction });
    };

    function handleCall(e){
        beaxios.post(`/testdrives/${e.target.value}/call`).then(res => {
            fetchData()
        }).catch(err => {
            Swal.fire({
                position: "top-end",
                icon: "error",
                title: "Aduh ada yang salah nih:(",
                showConfirmButton: false,
                timer: 1500,
                width:300,
                height: 100,
              }).then(() => {
                window.location.reload()
              });
        })
    }

    function handleFinish(e){
        beaxios.post(`/testdrives/${e.target.value}/finish`).then(res => {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Test drive finished!",
                showConfirmButton: false,
                timer: 1000,
                width:600,
                height: 100,
              }).then(() => {
                fetchData()
            });
        }).catch(err => {
            Swal.fire({
                position: "top-end",
                icon: "error",
                title: "Aduh ada yang salah nih:(",
                showConfirmButton: false,
                timer: 1500,
                width:300,
                height: 100,
              }).then(() => {
                window.location.reload()
              });
        })
    }

    function fetchData(){
        // Fetch queue data
        beaxios.get('/testdrives?queue')
            .then(res => {
                setQueue(res.data.data);
            })
            .catch(err => {
                console.log(err);
            })
            .finally(() => {
                setIsLoading(false);
            });

        // Fetch drive data
        beaxios.get('/testdrives?drive')
            .then(res => {
                setDrive(res.data.data);
                console.log(res.data.data);
            })
            .catch(err => {
                console.log(err);
            })
            .finally(() => {
                setIsLoadingDrive(false);
            });
    }

    useEffect(() => {
        fetchData()

    }, []);

    return (
        <AuthGuard>
            <div className="row gap-3 h-100 w-100">
                <div className="col w-100 d-flex align-items-start justify-content-center">
                    <div className="card w-100 shadow p-3">
                        <h3>DAFTAR ANTRIAN</h3>
                        <div className="card-body w-100 overflow-x-scroll">
                            <table className="w-100 border-collapse table table-bordered table-hover border rounded">
                                <thead>
                                    <tr>
                                        <th onClick={() => requestSort("id")}>
                                            No Antrian {sortConfig.key === "id" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                                        </th>
                                        <th>Nama</th>
                                        <th>Handphone</th>
                                        <th>Mobil</th>
                                        <th>Tipe</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan="6">Loading...</td>
                                        </tr>
                                    ) : sortedData.length > 0 ? (
                                        sortedData.map((item) => (
                                            <tr key={item.id} className="border-bottom">
                                                <td>{item.id}</td>
                                                <td>{item.name}</td>
                                                <td>{item.wa}</td>
                                                <td>{item.car.merk}</td>
                                                <td>{item.car.type}</td>
                                                <td><button className="btn btn-primary" value={item.id} onClick={handleCall}>Panggil</button></td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6">Data empty</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col w-100">
                    <div className="card p-3 shadow w-100">
                        <h3>PROGRESS TEST DRIVE</h3>
                        <div className="card-body w-100 overflow-x-scroll">
                            <table className="w-100 border-collapse table table-bordered table-hover border rounded">
                                <thead>
                                    <tr>
                                        <th onClick={() => requestSort("id")}>
                                            No Antrian {sortConfig.key === "id" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                                        </th>
                                        <th>Nama</th>
                                        <th>Handphone</th>
                                        <th>Mobil</th>
                                        <th>Time start</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoadingDrive ? (
                                        <tr>
                                            <td colSpan="6">Loading...</td>
                                        </tr>
                                    ) : sortedDrive.length > 0 ? (
                                        sortedDrive.map((item) => (
                                            <tr key={item.id} className="border-bottom">
                                                <td>{item.id}</td>
                                                <td>{item.name}</td>
                                                <td>{item.wa}</td>
                                                <td>{item.car.merk}</td>
                                                <td>{item.start_in}</td>
                                                <td><button className="btn btn-danger" value={item.id} onClick={handleFinish}>Finish</button></td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6">Data empty</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthGuard>
    );
}
