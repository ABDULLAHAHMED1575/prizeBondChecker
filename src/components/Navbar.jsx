function Navbar() {
    return (
      <nav className="bg-blue-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Prize Bond Checker</h1>
          <div>
            <Link to="/" className="px-4">Home</Link>
            <Link to="/admin" className="px-4">Admin</Link>
          </div>
        </div>
      </nav>
    );
  }
  