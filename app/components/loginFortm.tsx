"use client";
import React, { useState } from "react";
import Link from "next/link";

type FormState = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const [form, setForm] = useState<FormState>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.email.trim()) errs.email = "Ingresa tu correo";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Correo inválido";
    if (!form.password) errs.password = "Ingresa una contraseña";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    console.log("Datos formulario:", form);
    alert("Inicio de sesión simulado: datos validados (ver consola).");
  };

  return (
    <form className="register-form" onSubmit={handleSubmit} noValidate>
      <label>Correo Electrónico</label>
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        className="form-input"
      />
      {errors.email && <small className="error">{errors.email}</small>}

      <label>Contraseña</label>
      <input
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        className="form-input"
      />
      {errors.password && <small className="error">{errors.password}</small>}

      <div className="text-right">
        <Link href="/forgot-password" className="link">
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <button className="btn-gradient" type="submit">
        Iniciar Sesión
      </button>
      <div className="signin-link">
        ¿No tienes cuenta? <Link href="/register">Regístrate</Link>
      </div>
    </form>
  );
}
