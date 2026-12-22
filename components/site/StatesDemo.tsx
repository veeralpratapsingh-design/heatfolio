"use client";

import { useState } from "react";
import { Toast } from "@/components/ui/toast";
import { buttonClass } from "./StateCard";

/** Buttons that trigger the states that are hard to reach by hand. Development only. */
export function StatesDemo() {
  const [toast, setToast] = useState("");
  const [crash, setCrash] = useState(false);
  if (crash) throw new Error("Test error from /states");

  return (
    <div className="flex flex-wrap gap-2">
      <button className={buttonClass} onClick={() => { setToast("Link copied"); setTimeout(() => setToast(""), 2500); }}>
        Show a toast
      </button>
      <button className={buttonClass} onClick={() => setCrash(true)}>Trigger the error page</button>
      <Toast message={toast} />
    </div>
  );
}
