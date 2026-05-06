import { Link } from "react-router-dom";

const Footer = () => {
  const routes = [
    { name: "home", path: "" },
    { name: "About Us", path: "/about" },
    { name: "Our Quotients", path: "/faqs" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <div className="bg-[#003343] px-4 py-8 text-white flex flex-col justify-center items-center gap-6">
      <div className="text-center flex flex-wrap justify-center items-center gap-4 md:gap-10 capitalize">
        {routes.map((route, index) => (
          <Link key={index} to={route.path} className="hover:underline">
            {route.name}
          </Link>
        ))}
      </div>
      <h1 className="text-center text-sm md:text-base">
        All rights reserved by @VERBA LTD
      </h1>
    </div>
  );
};

export default Footer;
