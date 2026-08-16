import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../auth.form.scss";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
    const { loading, handleLogin } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const data = await handleLogin({ email, password });
            // on success navigate to home
            navigate("/");
        } catch (err) {
            setError(err?.response?.data?.message || err.message || "Login failed");
        }
    };

    if (loading) {
        return (
            <main>
                <h1>Loading......</h1>
            </main>
        );
    }

    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>
                <form onSubmit={handleSubmit}>
                    <div className="input">
                        <label htmlFor="email">email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="input">
                        <label htmlFor="password">password</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    {error && <div style={{ color: "#f88", marginTop: "8px" }}>{error}</div>}
                    <button type="submit" className="button primary-button">
                        Login
                    </button>
                </form>
                <p>
                    Don't have an account? <Link to={'/register'}>Register</Link>
                </p>
            </div>
        </main>
    );
};

export default Login;