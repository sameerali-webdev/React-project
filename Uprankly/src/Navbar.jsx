const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-8">
      <div className="ml-10">
        <h1 className="text-[#38C7C3] font-semibold text-lg">
          Up<span className="text-black">rankly</span>
        </h1>
      </div>
      <div className="flex justify-between items-center gap-4">
        <nav className="flex font-semibold gap-4">
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Services</a>
          <a href="#">Success Stories</a>
          <a href="#">Blog</a>
        </nav>
        <button className="bg-[#38C7C3] font-semibold text-white px-4 py-1 rounded-lg">
          Contact
        </button>
      </div>
    </div>
  );
};

export default Navbar;
