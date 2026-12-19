import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/admin/AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    enquiries: 0,
    gallery: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = sessionStorage.getItem("adminToken");

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const [products, categories, enquiries, gallery] = await Promise.all([
          API.get("/products", config),
          API.get("/categories", config),
          API.get("/enquiries", config),
          API.get("/gallery", config),
        ]);

        setStats({
          products: products.data.data.length,
          categories: categories.data.data.length,
          enquiries: enquiries.data.data.length,
          gallery: gallery.data.data.length,
        });
      } catch (error) {
        console.log("Error fetching dashboard data:", error);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { label: "Total products", value: stats.products, note: "Products in your catalog", icon: "P", tone: "coral" },
    { label: "Total categories", value: stats.categories, note: "Ways to browse your store", icon: "C", tone: "violet" },
    { label: "Customer enquiries", value: stats.enquiries, note: "Messages received", icon: "E", tone: "blue" },
    { label: "Gallery images", value: stats.gallery, note: "Images in your gallery", icon: "G", tone: "green" },
  ];

  return (
    <main className="admin-main">
      <header className="admin-topbar">
        <p>FITSPHERE <span>/</span> ADMINISTRATION</p>

        <div className="admin-profile">
          <span className="admin-profile-avatar">A</span>
          <span>Administrator</span>
        </div>
      </header>

      <section className="admin-heading">
        <div>
          <p className="admin-eyebrow">STORE PERFORMANCE</p>
          <h1>Dashboard overview</h1>
          <p className="admin-heading-copy">
            A clear view of what's happening across your store.
          </p>
        </div>

        <p className="admin-date">
          {new Intl.DateTimeFormat("en", {
            weekday: "long",
            month: "long",
            day: "numeric",
          }).format(new Date())}
        </p>
      </section>

      <section className="admin-welcome">
        <div>
          <p>YOUR STORE AT A GLANCE</p>
          <h2>Welcome back, Admin</h2>
          <span>
            Keep your catalog organized and your customers inspired.
          </span>
        </div>
      </section>

      <section className="admin-stats" aria-label="Store statistics">
        {statCards.map((card) => (
          <article
            className={`admin-stat-card ${card.tone}`}
            key={card.label}
          >
            <div className="admin-stat-card-top">
              <span className="admin-stat-icon" aria-hidden="true">
                {card.icon}
              </span>

              <span className="admin-stat-indicator" aria-hidden="true">
                ↗
              </span>
            </div>

            <p>{card.label}</p>
            <h2>{card.value}</h2>
            <span className="admin-stat-note">{card.note}</span>
          </article>
        ))}
      </section>
    </main>
  );
}

export default AdminDashboard;
