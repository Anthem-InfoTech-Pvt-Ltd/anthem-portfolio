"use client";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const Logo = ({ image }) => {
  // Start with the server's value and read localStorage after mount, so the first client
  // render matches the server HTML.
  const [appDarkMode, setAppDarkMode] = useState(false);

  useEffect(() => {
    setAppDarkMode(Boolean(localStorage.getItem("appDarkMode")));
  }, []);

  return (
    <div className="header-logo">
      <Link href="/" aria-label="Anthem Infotech Home">
        <Image
          className={appDarkMode? "dark-mode-logo" : "light-mode-logo"}
          src={image}
          alt="Anthem Infotech logo"
          width={140}   // adjust as per your design
          height={50}   // adjust as per your design
          priority      // eager load like before
        />
       

      </Link>
    </div>
  );
};

Logo.propTypes = {
  image: PropTypes.string.isRequired,
};

export default Logo;

