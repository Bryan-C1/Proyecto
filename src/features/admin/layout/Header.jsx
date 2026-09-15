import { Bell, Moon, Sun, LogOut, CalendarCheck, AlertTriangle, Wrench, User, Settings, X, Mail, Phone, Lock, CheckCircle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, getUserInitials } from "../../../shared/utils/currentUser";

const sampleNotifications = [
  {
    id: 1,
    title: "Nueva cita agendada",
    message: "Carlos Ramírez agendó una cita para hoy a las 10:00.",
    time: "Hace 10 min",
    icon: CalendarCheck,
  },
  {
    id: 2,
    title: "Repuesto con stock bajo",
    message: "Las pastillas de freno tienen pocas unidades disponibles.",
    time: "Hace 1 hora",
    icon: AlertTriangle,
  },
  {
    id: 3,
    title: "Orden actualizada",
    message: "La orden de servicio #102 pasó a estado completada.",
    time: "Ayer",
    icon: Wrench,
  },
];

const sampleProfile = {
  nombreCompleto: "Carlos Ramírez",
  telefono: "+57 300 123 4567",
  email: "carlos.ramirez@tallerpro.com",
  password: "serypart2026",
  confirmPassword: "serypart2026",
  aceptaTerminos: true,
};

export function Header() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profilePreviewOpen, setProfilePreviewOpen] = useState(false);
  const [currentUser] = useState(getCurrentUser);
  const notificationsRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);
  }, []);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!notificationsRef.current?.contains(event.target)) {
        setNotificationsOpen(false);
      }
      if (!profileRef.current?.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    if (newIsDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };
  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
      <div className="flex items-center gap-4 ml-auto">
        <button
          onClick={toggleTheme}
          className="p-2 hover:bg-accent rounded-lg transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <div ref={notificationsRef} className="relative">
          <button
            onClick={() => setNotificationsOpen((current) => !current)}
            className="relative p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Ver notificaciones"
            aria-expanded={notificationsOpen}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
          </button>
          {notificationsOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-80 overflow-hidden rounded-xl border border-border bg-card shadow-xl">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h2 className="font-semibold">Notificaciones</h2>
                <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                  {sampleNotifications.length} nuevas
                </span>
              </div>
              <div className="divide-y divide-border">
                {sampleNotifications.map((notification) => {
                  const NotificationIcon = notification.icon;
                  return (
                    <button
                      key={notification.id}
                      type="button"
                      className="flex w-full gap-3 px-4 py-3 text-left hover:bg-accent transition-colors"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <NotificationIcon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">{notification.title}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">{notification.message}</span>
                        <span className="mt-1 block text-[11px] text-muted-foreground">{notification.time}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                className="w-full border-t border-border px-4 py-3 text-sm font-medium text-primary hover:bg-accent"
              >
                Ver todas las notificaciones
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((current) => !current)}
              className="w-8 h-8 bg-primary rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
              aria-label="Abrir perfil"
              aria-expanded={profileOpen}
            >
              <span className="text-sm font-medium text-primary-foreground">{getUserInitials(currentUser)}</span>
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-border bg-card shadow-xl">
                <div className="flex items-center gap-3 border-b border-border px-4 py-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <span className="font-semibold">{getUserInitials(currentUser)}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{currentUser?.name || "Usuario actual"}</p>
                    <p className="text-xs text-muted-foreground truncate">{currentUser?.email || "admin@serypart.com"}</p>
                  </div>
                </div>
                <div className="p-2">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      setProfilePreviewOpen(true);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-accent"
                  >
                    <User className="h-4 w-4 text-muted-foreground" />
                    Mi perfil
                  </button>
                  <button type="button" className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-accent">
                    <Settings className="h-4 w-4 text-muted-foreground" />
                    Configuración
                  </button>
                </div>
                <div className="border-t border-border p-2">
                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="h-4 w-4" />
                    Cerrar sesión
                  </button>
                </div>
              </div>
            )}
          </div>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-accent transition-colors"
            title="Cerrar sesión"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Salir</span>
          </button>
        </div>
      </div>
      {profilePreviewOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-preview-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-border bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div>
                <h2 id="profile-preview-title" className="text-xl font-semibold">Vista previa del perfil</h2>
                <p className="mt-1 text-sm text-muted-foreground">Información utilizada para crear la cuenta</p>
              </div>
              <button
                type="button"
                onClick={() => setProfilePreviewOpen(false)}
                className="rounded-lg p-2 hover:bg-accent"
                aria-label="Cerrar vista previa del perfil"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-6 p-6">
              <section>
                <div className="mb-4 flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Información Personal</h3>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-border bg-accent/20 p-3">
                    <p className="text-xs text-muted-foreground">Nombre Completo</p>
                    <p className="mt-1 font-medium">{sampleProfile.nombreCompleto}</p>
                  </div>
                  <div className="rounded-lg border border-border bg-accent/20 p-3">
                    <p className="text-xs text-muted-foreground">Teléfono</p>
                    <p className="mt-1 flex items-center gap-2 font-medium"><Phone className="h-4 w-4 text-primary" />{sampleProfile.telefono}</p>
                  </div>
                  <div className="rounded-lg border border-border bg-accent/20 p-3 md:col-span-2">
                    <p className="text-xs text-muted-foreground">Correo Electrónico</p>
                    <p className="mt-1 flex items-center gap-2 font-medium"><Mail className="h-4 w-4 text-primary" />{sampleProfile.email}</p>
                  </div>
                </div>
              </section>
              <section>
                <div className="mb-4 flex items-center gap-2">
                  <Lock className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Seguridad</h3>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-border bg-accent/20 p-3">
                    <p className="text-xs text-muted-foreground">Contraseña</p>
                    <p className="mt-1 font-medium tracking-widest">••••••••••</p>
                  </div>
                  <div className="rounded-lg border border-border bg-accent/20 p-3">
                    <p className="text-xs text-muted-foreground">Confirmar Contraseña</p>
                    <p className="mt-1 font-medium tracking-widest">••••••••••</p>
                  </div>
                </div>
              </section>
              <div className="flex items-center gap-2 rounded-lg bg-success/10 px-4 py-3 text-sm text-success">
                <CheckCircle className="h-5 w-5 shrink-0" />
                <span>Se aceptaron los términos y condiciones y la política de privacidad.</span>
              </div>
            </div>
            <div className="flex justify-end border-t border-border px-6 py-4">
              <button
                type="button"
                onClick={() => setProfilePreviewOpen(false)}
                className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:bg-secondary"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}