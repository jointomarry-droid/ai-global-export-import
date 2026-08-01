"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Globe2 } from "lucide-react";
import { AuthCard } from "@/components/auth-card";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const submit = (values: Record<string, string>) => {
    setError("");
    if (values.password !== values.confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (!values.email?.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }
    localStorage.setItem(
      "agi-user",
      JSON.stringify({ name: values.name || "Trade User", email: values.email, role: values.role || "buyer", company: values.company || "" }),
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

        <AuthCard mode="register" onSwitch={(m) => router.push(m === "register" ? "/auth/register" : "/auth/login")} onSubmit={submit} error={error} />

        <p className="mt-6 text-center text-xs text-slate-400">
          By registering you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
