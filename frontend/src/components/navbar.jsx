function Navbar() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="navbar" >
      <h2>Task Manager</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;
