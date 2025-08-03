import React, { useState } from "react";
import cars from '../assets/cars.png';
import "../custom_css/login.css";
import { useAxios } from "../config/hooks";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../config/provider";

function Login() {
    const beaxios = useAxios();
    const auth = useAuth();
    const navigate = useNavigate();
    const [alert, setAlert] = useState("");

    function handleLogin(e) {
        e.preventDefault();
        beaxios.post("/auth/login", {
            username: e.target.username.value,
            password: e.target.password.value
        }).then(res => {
            localStorage.setItem("token", res.data.data.token);
            auth.setUser(res.data.data);
            navigate("/home");
        }).catch(err => {
            setAlert(err.response?.data?.message || "Login failed. Please try again.");
            console.log(err.response?.data?.message || err)
        });
    }

    return (
        <div className="d-flex flex-column justify-content-center" style={{ width: "100vw", height: "100vh" }}>
            <form className="form-signin" method="post" onSubmit={handleLogin}>
                <div className="d-flex justify-content-center">
                    <img src={cars} alt="Car Logo" />
                </div>

                <h1 className="h3 mb-3 text-muted text-center">Car Test Drive System</h1>
                <div className={`alert text-left ${alert !== "" ? "alert-danger" : "alert-warning"}`} role="alert">
                    {alert !== "" ? alert : "Please login to continue"}
                </div>
                <input type="text" name="username" onChange={() => setAlert("")} id="Username" className="form-control" placeholder="Username" required />
                <input type="password" name="password" onChange={() => setAlert("")} id="Password" className="form-control" placeholder="Password" required />
                <button className="btn w-100 fs-5 py-2 btn-danger btn-block" type="submit">Login</button>
                <p className="mt-5 mb-3 text-center text-muted">&copy; 2025 Riki & Maulana</p>
            </form>
        </div>
    );
}

export default Login;
