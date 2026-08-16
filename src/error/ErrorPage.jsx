import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = ({ error }) => {
  return (
    <div style={{padding:20,fontFamily:'sans-serif'}}>
      <h1>404 Not Found</h1>
      <p>Sorry — the page you requested couldn't be found.</p>
      <p>
        Try going to <Link to="/">home</Link> or <Link to="/login">login</Link>.
      </p>
      {error && <pre style={{whiteSpace:'pre-wrap'}}>{String(error)}</pre>}
    </div>
  );
};

export default ErrorPage;
