'use client'

import React, { useState, useEffect } from "react";
import "./Navbar.css";
import Image from "next/image";
import Link from "next/link";

function Navbar() {
  return (
    <nav className={`navbar` }>
        <Image src={'/optislogo.png'}className="logo" alt="logo" width={80} height={80} />
        <button className="button relative overflow-hidden font-poppins font-normal  border border-customGreen text-customGreen hover:bg-customGreen hover:text-white py-2 px-4 rounded-full transition duration-300"><Link href={'/Login'} prefetch={false}>Log In!</Link></button>
    </nav>
  );
}

export default Navbar;
