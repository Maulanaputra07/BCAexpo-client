import {React, useState} from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { CaretLeft } from "@phosphor-icons/react";

import "../App.css"

export default function Sidebar({ children }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="position-relative z-3 d-md-block">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={`btn btn-outline-dark mt-3 mx-3 d-md-none ${isExpanded ? "d-none" : ""}`}
            >
                ☰
            </button>

            <aside className={`side flex-grow-1 border-end ${isExpanded ? "d-block" : "d-none"} d-md-block`} style={{width: "230px", backgroundImage:"linear-gradient(180deg, #022046 10%, #042f77 100%)", height:"210vh"}}>
                <nav className="d-flex flex-column align-items-end align-items-md-center p-3">
                    <div className="mb-3 w-100 d-flex justify-content-end">
                        <button
                            onClick={() => setIsExpanded(false)}
                            className="btn-close d-md-none"
                        ></button>
                    </div>

                    <div className="border-bottom border-secondary border-1 w-100 px-3 py-2 d-none d-md-flex flex-column align-items-center">
                        <div className="d-flex align-items-end">
                            <img src={logo} width={150} alt="BCA"/>
                            {/* <h4 className="fw-bold fs-4 ms-2">thena</h4> */}
                        </div>
                        {/* <h5 className="fs-6 text-muted">SMK TUNAS HARAPAN PATI</h5> */}
                    </div>

                    <ul className="nav flex-column w-100 text-left">
                        {children}
                    </ul>

                </nav>
            </aside>
        </div>
    );
}

export function SidebarItem({ Icon, text, active, alert, to, fs }) {
    return (
        <li className="nav-item">
            <NavLink
                to={to}
                className={`side nav-link d-flex align-items-center px-1 py-2 rounded ${
                    active ? "text-white" : "text-white"
                }`}
                style={{fontSize:`${fs}px`}}
            >
                {Icon && <Icon size={20} weight="fill"/>}
                <span className="ms-2">{text}</span>
                {alert && <span className="badge bg-danger ms-auto">!</span>}
            </NavLink>
        </li>
    );
}

export function SidebarHeading({ text }) {
    return (
        <li className="nav-item mt-3">
            <span className="sideHead text-uppercase text-white opacity-50 fw-semibold pt-2 d-block border-top border-secondary">
                <p>
                    {text}
                </p>
            </span>
        </li>
    );
}