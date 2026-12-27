import React from "react";
import Socials from "../socials/Socials";

const Footer = () => (
  <footer>
    <Socials className="socials" />
    <small>&copy; {new Date().getFullYear()} Daniel Levi. All rights reserved.</small>
  </footer>
);

export default Footer;
