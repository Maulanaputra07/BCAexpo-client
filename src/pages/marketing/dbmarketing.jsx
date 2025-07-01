import React, { useState } from "react";
import Sidebar, { SidebarItem, SidebarHeading } from "../../components/sidebar";
import { Gear, House, UsersThree, Car } from "@phosphor-icons/react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/navbar";

function DashboardMarketing() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="d-flex" style={{ height: "100vh", width: "100vw", overflow: "hidden" }}>
            {/* Sidebar */}
            <div
                className="bg-dark text-white transition-all"
                style={{
                    height: "100vh", // Pastikan sidebar tidak terpotong
                    width: isSidebarOpen ? "230px" : "0",
                    overflow: "hidden",
                    transition: "width 0.3s ease",
                }}
            >
                <Sidebar>
                    <SidebarItem Icon={House} fs="14" text="Dashboard" to="/admin" onClick={() => setIsSidebarOpen(false)} />
                    <SidebarHeading text="TRANSACTION" />
                    <SidebarItem Icon={UsersThree} text="Undangan" fs="14" to="" onClick={() => setIsSidebarOpen(false)} />
                    <SidebarItem Icon={UsersThree} text="Checkin" fs="14" to="checkin" onClick={() => setIsSidebarOpen(false)} />
                    {/* <SidebarItem Icon={UsersThree} text="List Marketing" fs="14" to="mobil" onClick={() => setIsSidebarOpen(false)} /> */}
                    <SidebarHeading text="LAPORAN" />
                    <SidebarItem Icon={UsersThree} text="Daftar undangan" fs="14" to="reportundangan" onClick={() => setIsSidebarOpen(false)} />
                    <SidebarItem Icon={Gear} text="Data Checkin" fs="14" to="reportcheckin" onClick={() => setIsSidebarOpen(false)} />
                    {/* <SidebarItem Icon={Gear} text="Data Checkin Universal" fs="14" to="reporttestdrive" onClick={() => setIsSidebarOpen(false)} /> */}
                    <SidebarHeading text="" />
                    <SidebarItem Icon={Gear} text="Back To Home" fs="14" to="/home" onClick={() => setIsSidebarOpen(false)} />
                </Sidebar>
            </div>

            {/* Konten utama */}
            <div className="d-flex flex-column flex-grow-1">
                {/* Navbar */}
                <Navbar className="navbar-custom bg-white shadow" toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} style={{ height: "56px" }} />

                {/* Bagian Outlet */}
                <div className="p-4"
                    style={{
                        backgroundColor: "#f8f9fc",
                        flexGrow: 1,
                        width: "cals(100% - 230px)",
                        height: "calc(100% - 56px)", // Pastikan konten tidak menutupi Navbar
                        overflowY: "auto", // Scroll jika konten terlalu panjang
                    }}
                >
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

export default DashboardMarketing;
