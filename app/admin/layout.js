import AdminProviders from "./providers";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false, nocache: true },
};


export default function AdminLayout({ children }) {
  return (
    <div className="admin-root">
      <AdminProviders>
        {children}
      </AdminProviders>
    </div>
  );
}
