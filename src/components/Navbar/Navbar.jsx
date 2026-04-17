import React from "react";
import { MdMenu, MdOutlineShoppingCart } from "react-icons/md";
import { FaLeaf } from "react-icons/fa6";
import { motion } from "framer-motion";
import ResponsiveMenu from "./ResponsiveMenu";

export const NavbarMenu = [
  {
    id: 1,
    title: "Home",
    link: "#",
  },
  {
    id: 2,
    title: "Products",
    link: "#",
  },
  {
    id: 3,
    title: "About",
    link: "#",
  },
  {
    id: 4,
    title: "Shop",
    link: "#",
  },
  {
    id: 5,
    title: "Contacts",
    link: "#",
  },
];
const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <nav className="md:pt-4 relative z-30 bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="container py-4 flex justify-between items-center"
        >
          {/* ______ Logo section ______ */}
          <div className="text-2xl flex items-center gap-2 font-bold">
            <p className=" text-primary">FRUIT</p>
            <p className=" text-secondary">STORE</p>
            <FaLeaf className="text-green-500" />
          </div>
          {/* ______ Menu section ______ */}
          <div className="hidden md:block">
            <ul className="flex items-center gap-6 text-gray-600">
              {NavbarMenu.map((item) => (
                <li key={item.id} className="">
                  <a
                    href={item.link}
                    className="inline-block py-1 px-3 hover:text-red-500 hover:shadow-[0_3px_0_-1px_#ef4444] font-semibold"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
              <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2">
                <MdOutlineShoppingCart />
              </button>
            </ul>
          </div>

          {/* ______ Mobile Hamburger icon ______ */}
          <div onClick={() => setOpen(!open)} className="md:hidden">
            {/* https://react-icons.github.io/react-icons/ */}
            <MdMenu className="text-4xl" />
          </div>
        </motion.div>

        {/* ______ Mobile Menu Content ______ */}
      </nav>
      <ResponsiveMenu open={open} />
    </>
  );
};

export default Navbar;
