import { apiBase, dashboardBase } from "../../urls";

import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
    const [pending, setPending] = useState(false);
    const [inputValue, setInputValue] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setInputValue({
            ...inputValue,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (pending) return;
        setPending(true);
        toast.dismiss();

        try {
            const { data } = await axios.post(
                apiBase + "/login",
                inputValue,
                { withCredentials: true }
            );

            if (data.success) {
                window.location.href = dashboardBase + "/";
            }
        } catch (error) {
            setPending(false);
            toast.error(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit}>
                <h2>Log in to InvestEase</h2>
                <p className="text-muted small">Use your InvestEase demo account. Never enter brokerage credentials.</p>

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    value={inputValue.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                    required
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    name="password"
                    value={inputValue.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    required
                />

                <button type="submit" disabled={pending}>Login</button>

                <p>
                    Don't have an account?
                    <Link to="/signup"> Signup</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;
