"use client";
import React from "react";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import Link from "next/link";

function Header() {
  const path = usePathname();

  return (
    <div className="flex p-4 items-center justify-between bg-secondary shadow-sm">
      <Image
        src={"/logo.svg"}
        width={50}
        height={50}
        alt="logo"
        className="ml-5"
        priority
      />
      <ul className="hidden md:flex gap-6">
        <Link href={"/dashboard"}>
          <li
            className={`hover:text-primary hover:font-bold transition-all cursor-pointer
        ${path == "/dashboard" && "text-primary font-bold"}`}
          >
            Dashboard
          </li>
        </Link>
        <li
          className={`hover:text-primary hover:font-bold transition-all cursor-pointer
        ${path == "/dashboard/upgrade" && "text-primary font-bold"}`}
        >
          Upgrade
        </li>
        <li
          className={`hover:text-primary hover:font-bold transition-all cursor-pointer
        ${path == "/dashboard/how" && "text-primary font-bold"}`}
        >
          How it Works?
        </li>
      </ul>
      <UserButton afterSignOutUrl="/" />
    </div>
  );
}

export default Header;
