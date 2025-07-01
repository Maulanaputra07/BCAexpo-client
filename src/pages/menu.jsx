import React from "react";
import logo from "../assets/logo.png"
import { NavLink } from "react-router-dom";
import "../App.css"

function Menu (){
    return (
        <div className="d-flex flex-column align-items-center justify-content-center" style={{backgroundImage: "linear-gradient(to top, #ffffff, #007bff)", width:"100vw", height:"100vh"}}>
            <img src={logo} width={300} alt="" />
            <div className="menu d-flex flex-md-row flex-column gap-3 mt-4 justify-content-evenly text-center w-50 p-2">
                <div className="marketing px-4 py-3 rounded" style={{backgroundColor: "#f5f5f5"}}>
                    <NavLink to={'/marketing'} style={{color: "#007bff"}} className="fs-4 text-decoration-none fs-semibold cursor-pointer">Marketing</NavLink>
                    <ul className="list d-flex flex-column list-unstyled text-center fs-5 pt-3 gap-3">
                        <li className="p-1 rounded">Input data</li>
                        <li className="p-1 rounded">Undangan</li>
                    </ul>
                </div>
                <div className="admin px-4 py-3 rounded" style={{backgroundColor: "#f5f5f5"}}>
                    <NavLink to={'/admin'} style={{color: "#007bff"}} className="fs-4 text-decoration-none fs-semibold cursor-pointer">Admin</NavLink>
                    <ul className="list d-flex flex-column list-unstyled text-center fs-5 pt-3 gap-3">
                        <li>Aplikasi test</li>
                        <li>Drive</li>
                    </ul>
                </div>
                <div className="Display p-3 rounded" style={{backgroundColor: "#f5f5f5"}}>
                    <NavLink style={{color: "#007bff"}} className="fs-4 text-decoration-none fs-semibold cursor-pointer">Display</NavLink>
                    <ul className="list d-flex flex-column list-unstyled text-center fs-5 pt-3 gap-3">
                        {/* <li><a href="" className="text-decoration-none p-1 px-4 rounded" >Display</a></li> */}
                        <li><a href="/display/checkin" className="text-decoration-none p-1 px-4 rounded" >Checkin</a></li>
                        <li><a href="" className="text-decoration-none p-1 px-4 rounded" >Dealer</a></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Menu