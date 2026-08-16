import React from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate();
    const handleSubmit = (e) =>{
        e.preventDefault()
    }

    return (
        <main>
            <div className="form-container">
                <h1>Register</h1>
                <form onSubmit={handleSubmit}>
                <div className="input">
                    <label htmlFor="username">UserName</label>
                    <input type = "text" id="username" placeholder="Enter username"></input>
                </div>
                <div className="input">
                    <label htmlFor="email">email</label>
                    <input type = "email" id="email" placeholder="Enter email address"></input>
                </div>
                <div className="input">
                    <label htmlFor="password">password</label>
                    <input type = "password" id="password" placeholder="Enter password"></input>
                </div>
                <button type="submit" className="button primary-button">Resister</button>

                </form>
                <p>Already have an account? <Link to= {'/login'}>Login</Link> </p>
            </div>
        </main>
    )
}
export default Register