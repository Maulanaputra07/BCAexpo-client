import { useState } from "react";
import { useAxios } from "../../config/hooks";
import Swal from "sweetalert2";
import { motion } from "framer-motion";

export const CheckIn = () => {
    const beaxios = useAxios();
    const [name, setName] = useState({ name: "SELAMAT DATANG SEMUA TAMU UNDANGAN", kc: " " });

    function handleDisplay(e) {
        if (e.target.value.length === 6) {
            beaxios.get(`/undangans/${e.target.value}`)
                .then(res => {
                    setName(res.data.data);
                    e.target.value = "";
                })
                .catch(err => {
                    console.log(err);
                    Swal.fire({
                        icon: "error",
                        title: "Undangan tidak terdaftar!",
                        timer: 1000,
                        showConfirmButton: false
                    }).then(() => {
                        window.location.reload();
                    });
                });
        }
    }

    return (
        <>
            <div className="vh-100 vw-100 px-5">
                <div className="text-center d-flex flex-column justify-content-center align-items-center" style={{ height: "100%" }}>
                    <motion.h1
                        key={name.name} // agar animasi berjalan setiap kali berubah
                        className="fw-bold"
                        style={{ fontSize: "5rem" }}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.5 }}
                    >
                        {name.name}
                    </motion.h1>
                    <motion.h1
                        key={name.kc}
                        className="fw-bold"
                        style={{ fontSize: "5rem" }}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.5 }}
                    >
                        {name.kc}
                    </motion.h1>
                </div>
                <div className="position-absolute top-0 left-0 d-flex justify-content-center align-items-center" style={{ width: '10px' }}>
                    <input
                        className="border-0 p-2 opacity-0"
                        placeholder="Enter code..."
                        autoFocus
                        type="text"
                        autoComplete="off"
                        name="code"
                        onChange={handleDisplay}
                    />
                </div>
            </div>
        </>
    );
};
