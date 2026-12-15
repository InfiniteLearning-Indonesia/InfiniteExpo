"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/lib/context/AuthContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, isLoading, error } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) router.replace("/admin");
  }, [isAuthenticated, router]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void login(String(data.get("email")), String(data.get("password")));
  }

  return (
    <main className="expo-login">
      <Link href="/" className="expo-login-back"><ArrowLeft size={17} /> Kembali ke pameran</Link>
      <div className="expo-login-panel">
        <Image src="/image.png" alt="Infinite Learning" width={108} height={48} className="expo-login-logo" />
        <h1>Masuk admin.</h1>
        <p>Kelola proyek, hasil penilaian, dan akses pameran.</p>
        <form onSubmit={submit}>
          <label>Email<input autoComplete="username" type="email" name="email" required disabled={isLoading} /></label>
          <div className="expo-login-password-field">
            <label htmlFor="admin-password">Kata sandi</label>
            <span className="expo-password">
              <input id="admin-password" autoComplete="current-password" type={showPassword ? "text" : "password"} name="password" required disabled={isLoading} />
              <button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </span>
          </div>
          {error && <p role="alert" className="expo-login-error">{error}</p>}
          <button type="submit" className="expo-button expo-button-primary" disabled={isLoading}>{isLoading ? "Memeriksa…" : "Masuk"}</button>
        </form>
      </div>
    </main>
  );
}
