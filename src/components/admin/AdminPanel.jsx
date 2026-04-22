import { useState } from "react";
import { useNews } from "../../context/NewsContext";
import { newsCategories } from "../../data/newsData";
import "./AdminPanel.css";

const EMPTY_FORM = {
  title: "", excerpt: "", content: "", category: "nasional",
  image: "", tags: "", featured: false, hot: false, liveReport: false,
};

export default function AdminPanel({ onClose }) {
  const { state, dispatch } = useNews();
  const [view, setView] = useState("list"); // list | create | edit
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [searchQ, setSearchQ] = useState("");

  const filtered = state.news.filter(
    (n) => n.title.toLowerCase().includes(searchQ.toLowerCase())
  );

  const handleField = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const openCreate = () => { setForm(EMPTY_FORM); setEditId(null); setView("create"); };

  const openEdit = (article) => {
    setForm({
      ...article,
      tags: article.tags?.join(", ") || "",
    });
    setEditId(article.id);
    setView("edit");
  };

  const handleSubmit = () => {
    if (!form.title.trim() || !form.excerpt.trim()) return alert("Judul dan ringkasan wajib diisi!");
    const tagsArr = form.tags.split(",").map((t) => t.trim()).filter(Boolean);

    if (view === "create") {
      dispatch({
        type: "ADD_NEWS",
        news: {
          ...form,
          tags: tagsArr,
          slug: form.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
          imageMd: form.image,
        },
      });
    } else {
      dispatch({
        type: "UPDATE_NEWS",
        id: editId,
        updates: { ...form, tags: tagsArr, imageMd: form.image },
      });
    }
    setView("list");
  };

  const handleDelete = (id) => {
    dispatch({ type: "DELETE_NEWS", id });
    setDeleteConfirm(null);
  };

  const toggleFeatured = (id) => dispatch({ type: "TOGGLE_FEATURED", id });
  const toggleTrending = (id) => dispatch({ type: "TOGGLE_TRENDING", id });

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="admin-panel" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="admin-panel__header">
          <div className="admin-panel__title-row">
            {view !== "list" && (
              <button className="admin-back-btn" onClick={() => setView("list")}>← Kembali</button>
            )}
            <h2 className="admin-panel__title">
              {view === "list" ? "⚙️ Admin – Kelola Berita" : view === "create" ? "✏️ Tambah Berita Baru" : "✏️ Edit Berita"}
            </h2>
          </div>
          <button className="admin-panel__close" onClick={onClose}>✕</button>
        </div>

        {/* ── LIST VIEW ─────────────────────────────────────────── */}
        {view === "list" && (
          <div className="admin-list">
            <div className="admin-list__toolbar">
              <input
                className="admin-search"
                placeholder="🔍 Cari berita..."
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
              />
              <button className="btn-primary admin-add-btn" onClick={openCreate}>
                + Tambah Berita
              </button>
            </div>

            <div className="admin-list__stats">
              <span>Total: <b>{state.news.length}</b></span>
              <span>Featured: <b>{state.news.filter((n) => n.featured).length}</b></span>
              <span>Live: <b>{state.news.filter((n) => n.liveReport).length}</b></span>
              <span>Trending: <b>{state.news.filter((n) => n.trending).length}</b></span>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Judul</th>
                    <th>Kategori</th>
                    <th>Tanggal</th>
                    <th>Views</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((n) => (
                    <tr key={n.id}>
                      <td>
                        <div className="admin-table__title">
                          <img src={n.imageMd || n.image} alt="" />
                          <span>{n.title.length > 55 ? n.title.slice(0, 55) + "…" : n.title}</span>
                        </div>
                      </td>
                      <td>
                        <span className="admin-table__cat">{n.category}</span>
                      </td>
                      <td className="admin-table__date">{n.dateFormatted}</td>
                      <td className="admin-table__views">{n.views.toLocaleString()}</td>
                      <td>
                        <div className="admin-table__badges">
                          <button
                            className={`admin-toggle ${n.featured ? "on" : ""}`}
                            onClick={() => toggleFeatured(n.id)}
                            title="Featured"
                          >⭐</button>
                          <button
                            className={`admin-toggle ${n.trending ? "on" : ""}`}
                            onClick={() => toggleTrending(n.id)}
                            title="Trending"
                          >🔥</button>
                          {n.liveReport && <span className="admin-live-tag">LIVE</span>}
                        </div>
                      </td>
                      <td>
                        <div className="admin-table__actions">
                          <button className="admin-btn admin-btn--edit" onClick={() => openEdit(n)}>Edit</button>
                          <button className="admin-btn admin-btn--delete" onClick={() => setDeleteConfirm(n.id)}>Hapus</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── FORM VIEW (create / edit) ──────────────────────────── */}
        {(view === "create" || view === "edit") && (
          <div className="admin-form">
            <div className="admin-form__grid">
              <div className="admin-form__group admin-form__group--full">
                <label>Judul Berita *</label>
                <input name="title" value={form.title} onChange={handleField} placeholder="Masukkan judul berita..." />
              </div>

              <div className="admin-form__group">
                <label>Kategori *</label>
                <select name="category" value={form.category} onChange={handleField}>
                  {newsCategories.filter((c) => c.id !== "semua").map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
              </div>

              <div className="admin-form__group">
                <label>Tags (pisah dengan koma)</label>
                <input name="tags" value={form.tags} onChange={handleField} placeholder="bulutangkis, sea games, emas" />
              </div>

              <div className="admin-form__group admin-form__group--full">
                <label>Ringkasan *</label>
                <textarea name="excerpt" value={form.excerpt} onChange={handleField} rows={2} placeholder="Ringkasan singkat artikel..." />
              </div>

              <div className="admin-form__group admin-form__group--full">
                <label>Konten Lengkap *</label>
                <textarea name="content" value={form.content} onChange={handleField} rows={8} placeholder="Isi konten berita lengkap di sini...&#10;&#10;Gunakan baris kosong untuk memisahkan paragraf.&#10;Gunakan **teks** untuk highlight." />
              </div>

              <div className="admin-form__group admin-form__group--full">
                <label>URL Gambar</label>
                <input name="image" value={form.image} onChange={handleField} placeholder="https://images.unsplash.com/..." />
                {form.image && (
                  <img src={form.image} alt="preview" className="admin-form__img-preview" />
                )}
              </div>

              <div className="admin-form__group admin-form__group--full">
                <label>Pengaturan Status</label>
                <div className="admin-form__checkboxes">
                  {[
                    { name: "featured", label: "⭐ Featured" },
                    { name: "hot", label: "🔥 Hot" },
                    { name: "trending", label: "📈 Trending" },
                    { name: "liveReport", label: "🔴 Live Report" },
                  ].map(({ name, label }) => (
                    <label key={name} className="admin-checkbox">
                      <input type="checkbox" name={name} checked={!!form[name]} onChange={handleField} />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="admin-form__footer">
              <button className="btn-outline" onClick={() => setView("list")}>Batal</button>
              <button className="btn-primary" onClick={handleSubmit}>
                {view === "create" ? "Publikasikan Berita" : "Simpan Perubahan"}
              </button>
            </div>
          </div>
        )}

        {/* Delete Confirm Modal */}
        {deleteConfirm && (
          <div className="admin-confirm">
            <div className="admin-confirm__box">
              <p>⚠️ Yakin ingin menghapus berita ini? Aksi ini tidak dapat dibatalkan.</p>
              <div className="admin-confirm__btns">
                <button className="btn-outline" onClick={() => setDeleteConfirm(null)}>Batal</button>
                <button className="btn-primary admin-confirm__delete" onClick={() => handleDelete(deleteConfirm)}>Ya, Hapus</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
