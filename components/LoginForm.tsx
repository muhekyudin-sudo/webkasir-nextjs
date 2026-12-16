"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { Icon } from "./Icon";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const { error } = await createClient().auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMessage("Email atau kata sandi tidak valid. Silakan coba lagi.");
      setIsSubmitting(false);
      return;
    }

    router.replace("/dashboard");
    router.refresh();
  };

  return (
    <form className="auth-form" onSubmit={submit}>
      <label className="form-label" htmlFor="login-email">Email</label>
      <input
        className="form-input"
        id="login-email"
        name="email"
        type="email"
        autoComplete="username"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="nama@contoh.com"
      />
      <label className="form-label" htmlFor="login-password">Kata sandi</label>
      <input
        className="form-input"
        id="login-password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Masukkan kata sandi"
      />
      {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
      <button className="primary-button auth-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Memverifikasi..." : "Masuk"}
        {!isSubmitting && <Icon name="arrow" size={16} />}
      </button>
    </form>
  );
}
