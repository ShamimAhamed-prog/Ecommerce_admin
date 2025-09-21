"use client"
// pages/index.js
import { useEffect } from "react";
import { redirect } from "next/navigation";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function Home() {
  redirect("./login"); // always redirect to /login
}

