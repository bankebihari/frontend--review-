import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container mt-5 text-center">
      <h1>Auth System</h1>
      <Link className="btn btn-primary m-2" to="/login">Login</Link>
      <Link className="btn btn-success m-2" to="/register">Register</Link>
    </div>
  );
}
