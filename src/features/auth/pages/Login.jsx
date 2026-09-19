// src/features/Auth/pages/Login.jsx
import { Link, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import { AuthLayout } from "../components/AuthLayout";
import { AuthHeading } from "../components/AuthHeading";
import { BackToHomeLink } from "../components/BackToHomeLink";
import { ImageAside } from "../components/ImageAside";
import { TextField } from "../components/TextField";
import { PasswordField } from "../components/PasswordField";
import { SubmitButton } from "../components/SubmitButton";
import { Checkbox } from "../components/Checkbox";
import { useForm } from "../hooks/useForm";
import { CURRENT_USER_STORAGE_KEY } from "../../../shared/utils/currentUser";

export default function Login() {
  const navigate = useNavigate();
  const { values, handleChange } = useForm({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify({ email: values.email, password: values.password }));
    navigate("/dashboard");
  };

  return (
    <AuthLayout aside={<ImageAside />}>
      <AuthHeading title="Iniciar Sesión" subtitle="Ingresa a tu cuenta para continuar" />

      <form onSubmit={handleSubmit} className="space-y-6">
        <TextField
          id="email"
          name="email"
          type="email"
          label="Correo Electrónico"
          icon={Mail}
          value={values.email}
          onChange={handleChange}
          placeholder="correo@ejemplo.com"
          hint='Incluye un signo "@"'
          required
        />

        <PasswordField
          id="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          placeholder="••••••••"
          required
        />

        <div className="flex items-center justify-between">
          <Checkbox id="remember">Recordar sesión</Checkbox>
          <Link to="/recuperar-password" className="text-sm text-auth-primary hover:underline">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <SubmitButton>Iniciar Sesión</SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        ¿No tienes cuenta?{" "}
        <Link to="/registro" className="text-auth-primary hover:underline font-medium">
          Regístrate aquí
        </Link>
      </p>

      <BackToHomeLink />
    </AuthLayout>
  );
}