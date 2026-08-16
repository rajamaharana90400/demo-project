import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div style={{padding:20,fontFamily:'sans-serif'}}>
    <h1>Welcome1</h1>
    <p>Choose an action:</p>
    <ul>
      <li><Link to="/login">Login</Link></li>
      <li><Link to="/register">Register</Link></li>
    </ul>
  </div>
);

export default Home;
