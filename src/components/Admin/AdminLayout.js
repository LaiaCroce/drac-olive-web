import AdminHeader from "./AdminHeader";
import "./AdminLayout.css";
import usePageTitle from "../../hooks/usePageTitle";

export default function AdminLayout({
  title,
  subtitle,
  children,
  showBackButton = true,
}) {
  usePageTitle(`${title} · Admin`);

  return (
    <main className="admin-layout">
      <AdminHeader showBackButton={showBackButton} />

      <section className="admin-layout-header">
        <p>Gestió admin</p>
        <h1>{title}</h1>
        {subtitle && <span>{subtitle}</span>}
      </section>

      {children}
    </main>
  );
}