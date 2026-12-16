import Link from "next/link";
import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link className="brand auth-brand" href="/">
          <span className="brand-mark">s<span>.</span></span>
          <span className="brand-name">saku<span>kasir</span></span>
        </Link>
        <div className="auth-heading">
          <div className="eyebrow">SELAMAT DATANG</div>
          <h1>Masuk ke Saku Kasir</h1>
          <p>Gunakan akun yang terdaftar untuk melanjutkan.</p>
        </div>
        <LoginForm />
      </section>
    </main>
  );
}
