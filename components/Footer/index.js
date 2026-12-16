import React from "react";
import Link from "next/link";
import data from "../../data/portfolio.json";
const Footer = () => {
  const { name } = data;
  return (
    <h1 className="text-sm text-center mt-10 p-2 laptop:p-0 opacity-70">
      Made With ❤ by {name}
    </h1>
  );
};
export default Footer;
