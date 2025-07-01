import React, { useState, useEffect } from "react";
import { AuthGuard } from "../../config/guard";
import { useAxios } from "../../config/hooks";
import { formatDate } from "../../config/Provider";

export default function Home() {
    const beaxios = useAxios();
    const [data, setData] = useState();
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
    const [isLoad, setLoad] = useState(true);

    const sortedData = React.useMemo(() => {
        if (!data || data.length === 0) return [];
    
        let sortableItems = [...data];
    
        if (sortConfig.key) {
            sortableItems.sort((a, b) => {
                let aValue = a[sortConfig.key];
                let bValue = b[sortConfig.key];
    
                // Jika sorting berdasarkan "car.merk", ambil dari nested object
                if (sortConfig.key === "car.merk") {
                    aValue = a.car?.merk || ""; // Jika car atau merk tidak ada, gunakan string kosong
                    bValue = b.car?.merk || "";
                }
    
                if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
                if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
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

    useEffect(()=>{
        beaxios.get("/testdrives?finished").then(res => {
            setData(res.data.data)
        }).catch(err => {
            console.log("Err :", err.response.data.message)
        }).finally(() => {
            setLoad(false)
        })
    },[])


    return (
        <AuthGuard>
            <div className="w-full">
                <div className="p-3">
                    {/* Wrapper untuk mengatasi overflow tabel */}
                    <div className="overflow-x-auto max-w-full bg-white rounded border border-gray-300 shadow-lg rounded-lg p-3">
                        <p className="broder-bottom fw-semibold" style={{color:"red"}}>Recent Transactions</p>
                        <table className="w-100 border table table-bordered table-hover border-collapse">
                            <thead>
                                <tr className="bg-gray-200 border-bottom">
                                    <th
                                        className="p-3 cursor-pointer"
                                        onClick={() => requestSort("name")}
                                    >
                                        Customer {sortConfig.key === "name" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                                    </th>
                                    <th
                                        className="p-3 cursor-pointer"
                                        onClick={() => requestSort("car.merk")}
                                    >
                                        Car {sortConfig.key === "car.merk" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                                    </th>
                                    <th
                                        className="p-3 cursor-pointer"
                                        onClick={() => requestSort("finished_in")}
                                    >
                                        Test Drive Date {sortConfig.key === "finished_in" && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                                    </th>
                                    <th 
                                        className="p-3 cursor-pointer"

                                    >
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedData ? sortedData.map((item, i) => (
                                    <tr key={item.id} className="border-bottom">
                                        <td className="px-3">{item.name}</td>
                                        <td className="px-3">{item.car.merk}</td>
                                        <td className="px-3">{formatDate(item.created_at)}</td>
                                        <td className="px-3">Completed</td>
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
                    </div>
                </div>
            </div>
        </AuthGuard>
    );
}
