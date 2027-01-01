import { apiBase, dashboardBase } from "../../urls";
import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Signup() {
    const [pending, setPending] = useState(false);
    const [inputValue, setInputValue] = useState({
        username: "",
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
                apiBase + "/signup",
                inputValue,
                { withCredentials: true }
            );

            if (data.success) {
                window.location.href = dashboardBase + "/";
            }
        } catch (error) {
            setPending(false);
            toast.error(
                error.response?.data?.message || "Signup failed"
            );
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit}>
                <h2>Create your InvestEase account</h2>
                <p className="text-muted small">This demo uses simulated trades. Choose a unique password and never enter brokerage credentials.</p>

                <label htmlFor="username">Username</label>
                <input
                    id="username"
                    type="text"
                    name="username"
                    value={inputValue.username}
                    onChange={handleChange}
                    placeholder="Enter username"
                    required
                />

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
                    minLength={8}
                    required
                />

                <button type="submit" disabled={pending}>Signup</button>

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>
            </form>
        </div>
    );
}

export default Signup;
