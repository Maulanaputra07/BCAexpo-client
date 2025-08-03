import React, { useEffect, useState } from "react";
import profile from "../assets/admin-user.png"
import { User } from "@phosphor-icons/react";
import { useAuth } from "../config/provider";
import { GiHamburgerMenu } from "react-icons/gi";

export default function Navbar({toggleSidebar}) {
    const auth = useAuth();
    const [isOpen, setIsOpen] = useState(true);
    function toggleSidebare(){
        toggleSidebar();
        setIsOpen(!isOpen);
    }

    return (
        <div className={`${isOpen ? "w-100" : "min-vw-100"} border border-2 shadow bg-white px-2 d-flex justify-content-between align-items-center`}
             style={{ height: "4rem", flexShrink: 0 }}>
                <button onClick={toggleSidebare} className="btn ms-5"><GiHamburgerMenu /></button>
                <span className="d-flex justify-content-center align-items-center gap-2" style={{}}>
                    <p className="pt-3" style={{ fontSize: "15px" }}>{auth?.user?.username}</p>
                    <img src={profile} className="object-fit-contain" alt="" width={40} />
                </span>
        </div>
    );
}
