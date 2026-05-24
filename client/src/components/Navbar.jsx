import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="flex justify-between items-center p-5 bg-slate-900">

      <h1 className="text-2xl font-bold text-pink-500">
        PONSER
      </h1>

      <div className="flex gap-5">

        <Link to="/">Home</Link>
        <Link to="/search">Explore</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>

      </div>
    </div>
  );
}

export default Navbar;