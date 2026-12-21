
import Logo from "./Logo";
import NavItems from "./NavItems";
import AppointmentBtn from "./AppointmentBtn";

const Navbar = () => {
  return (
    <div className="absolute top-0 left-50 flex items-center gap-10   px-50  justify-center">
      <Logo />
      <NavItems />
      <AppointmentBtn />
    </div>
  );
};

export default Navbar;
