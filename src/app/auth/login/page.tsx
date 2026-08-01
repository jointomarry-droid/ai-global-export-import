"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Globe2 } from "lucide-react";
import { AuthCard } from "@/components/auth-card";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");

  const submit = (values: Record<string, string>) => {
    setError("");
    if (mode === "register" && values.password !== values.confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (!values.email?.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }
    localStorage.setItem(
      "agi-user",
      JSON.stringify({ name: values.name || "Trade User", email: values.email, role: "buyer", company: values.company || "" }),
    );
    router.push("/dashboard");
  };

  return (
    <div className="container-x flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center justify-center gap-2">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-trade-500 text-white shadow-lg">
              <Globe2 className="h-6 w-6" />
            </span>
          </Link>
        </div>

        <AuthCard mode={mode} onSwitch={setMode} onSubmit={submit} error={error} />

        <p className="mt-6 text-center text-xs text-slate-400">
          Demo credentials: any valid email works. This is a demo authentication flow.
        </p>
      </div>
    </div>
  );
}
