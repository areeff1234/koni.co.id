import { useState } from "react";
import { useEvent } from "../../context/EventContext";
import { eventStatusConfig } from "../../data/eventData";
import "./AdminEventPanel.css";

const EMPTY_FORM = {
  name: "", category: "nasional", sport: "", sportIcon: "🏅", color: "#E63946",
  startDate: "", endDate: "", registrationDeadline: "",
  venue: "", city: "", province: "", capacity: 1000,
  description: "", organizer: "", prize: "", level: "",
  disciplines: "",
};

export default function AdminEventPanel({ onClose }) {
  const { state, dispatch } = useEvent();
  const [view, setView]       = useState("list"); // list | create | edit
  const [form, setForm]       = useState(EMPTY_FORM);
  const [editId, setEditId]   = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [searchQ, setSearchQ] = useState("");

  const filtered = state.events.filter(e =>
    e.name.toLowerCase().includes(searchQ.toLowerCase())
  );

  const handleField = e => {
    const { name, value, type } = e.target;
    setForm(f => ({ ...f, [name]: type === "number" ? Number(value) : value }));
  };

  const openCreate = () => { setForm(EMPTY_FORM); setEditId(null); setView("create"); };
  const openEdit   = ev  => {
    setForm({ ...ev, disciplines: ev.disciplines?.join(", ") || "" });
    setEditId(ev.id); setView("edit");
  };

  const handleSubmit = () => {
    if (!form.name || !form.sport || !form.startDate) return alert("Nama, cabor, dan tanggal mulai wajib diisi!");
    const payload = { ...form, disciplines: form.disciplines.split(",").map(d => d.trim()).filter(Boolean) };
    if (view === "create") dispatch({ type: "ADD_EVENT", event: payload });
    else dispatch({ type: "UPDATE_EVENT", id: editId, updates: payload });
    setView("list");
  };

  const handleDelete = id => {
    dispatch({ type: "DELETE_EVENT", id });
    setDeleteId(null);
  };

  const handleStatus = (id, status) => dispatch({ type: "SET_EVENT_STATUS", id, status });

  return (
    <div className="aep-overlay" onClick={onClose}>
      <div className="aep" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="aep__header">
          <div className="aep__header-left">
            {view !== "list" && (
              <button className="admin-back-btn" onClick={() => setView("list")}>← Kembali</button>
            )}
            <h2 className="aep__title">
              {view === "list" ? "⚙️ Admin – Kelola Event" : view === "create" ? "✏️ Buat Event Baru" : "✏️ Edit Event"}
            </h2>
          </div>
          <button className="admin-panel__close" onClick={onClose}>✕</button>
        </div>

        {/* LIST VIEW */}
        {view === "list" && (
          <div className="aep__list">
            <div className="aep__toolbar">
              <input className="admin-search" placeholder="🔍 Cari event..." value={searchQ} onChange={e => setSearchQ(e.target.value)} />
              <button className="btn-primary aep__create-btn" onClick={openCreate}>+ Buat Event</button>
            </div>

            <div className="aep__stats-row">
              {Object.entries(eventStatusConfig).map(([key, cfg]) => (
                <div className="aep__stat-chip" key={key} style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}30` }}>
                  <b>{state.events.filter(e => e.status === key).length}</b> {cfg.label}
                </div>
              ))}
            </div>

            <div className="aep__table-wrap">
              <table className="admin-table aep__table">
                <thead>
                  <tr>
                    <th>Event</th><th>Cabor</th><th>Tanggal</th><th>Status</th><th>Peserta</th><th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(ev => {
                    const cfg = eventStatusConfig[ev.status] || {};
                    return (
                      <tr key={ev.id}>
                        <td>
                          <div className="aep__td-event">
                            <img src={ev.thumbImage} alt="" />
                            <div>
                              <span className="aep__td-name">{ev.name.length > 40 ? ev.name.slice(0,40)+"…" : ev.name}</span>
                              <span className="aep__td-venue">📍 {ev.city}</span>
                            </div>
                          </div>
                        </td>
                        <td><span className="admin-table__cat">{ev.sportIcon} {ev.sport}</span></td>
                        <td className="admin-table__date">
                          <span>{new Date(ev.startDate).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</span>
                          <span style={{ color: "var(--gray)", fontSize: "0.7rem" }}>–{new Date(ev.endDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
                        </td>
                        <td>
                          <span className="aep__status-badge" style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}30` }}>
                            {cfg.label}
                          </span>
                        </td>
                        <td className="admin-table__views">{ev.stats.totalParticipants}</td>
                        <td>
                          <div className="aep__actions">
                            <select
                              className="aep__status-select"
                              value={ev.status}
                              onChange={e => handleStatus(ev.id, e.target.value)}
                              title="Ubah status"
                            >
                              {Object.keys(eventStatusConfig).map(k => (
                                <option key={k} value={k}>{eventStatusConfig[k].label}</option>
                              ))}
                            </select>
                            <button className="admin-btn admin-btn--edit" onClick={() => openEdit(ev)}>Edit</button>
                            <button className="admin-btn admin-btn--delete" onClick={() => setDeleteId(ev.id)}>Hapus</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* FORM VIEW */}
        {(view === "create" || view === "edit") && (
          <div className="aep__form">
            <div className="aep__form-grid">
              <div className="admin-form__group admin-form__group--full">
                <label>Nama Event *</label>
                <input name="name" value={form.name} onChange={handleField} placeholder="Nama lengkap event" />
              </div>
              <div className="admin-form__group">
                <label>Cabang Olahraga *</label>
                <input name="sport" value={form.sport} onChange={handleField} placeholder="Bulutangkis, Atletik, dll" />
              </div>
              <div className="admin-form__group">
                <label>Kategori</label>
                <select name="category" value={form.category} onChange={handleField}>
                  {["nasional","internasional","daerah","kejuaraan","pelatihan"].map(c => (
                    <option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>
                  ))}
                </select>
              </div>
              <div className="admin-form__group">
                <label>Tanggal Mulai *</label>
                <input name="startDate" type="date" value={form.startDate} onChange={handleField} />
              </div>
              <div className="admin-form__group">
                <label>Tanggal Selesai *</label>
                <input name="endDate" type="date" value={form.endDate} onChange={handleField} />
              </div>
              <div className="admin-form__group">
                <label>Deadline Registrasi</label>
                <input name="registrationDeadline" type="date" value={form.registrationDeadline} onChange={handleField} />
              </div>
              <div className="admin-form__group">
                <label>Venue / Stadion</label>
                <input name="venue" value={form.venue} onChange={handleField} placeholder="Nama venue" />
              </div>
              <div className="admin-form__group">
                <label>Kota</label>
                <input name="city" value={form.city} onChange={handleField} placeholder="Kota" />
              </div>
              <div className="admin-form__group">
                <label>Kapasitas</label>
                <input name="capacity" type="number" value={form.capacity} onChange={handleField} />
              </div>
              <div className="admin-form__group">
                <label>Penyelenggara</label>
                <input name="organizer" value={form.organizer} onChange={handleField} placeholder="PBSI, KONI, dll" />
              </div>
              <div className="admin-form__group">
                <label>Total Hadiah</label>
                <input name="prize" value={form.prize} onChange={handleField} placeholder="USD 440.000 / Rp 500 Juta" />
              </div>
              <div className="admin-form__group">
                <label>Level Event</label>
                <input name="level" value={form.level} onChange={handleField} placeholder="BWF Super 500, Nasional A, dll" />
              </div>
              <div className="admin-form__group">
                <label>Warna Tema (hex)</label>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input name="color" value={form.color} onChange={handleField} placeholder="#E63946" style={{ flex: 1 }} />
                  <input type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} style={{ width: 36, height: 36, border: "none", cursor: "pointer", background: "none" }} />
                </div>
              </div>
              <div className="admin-form__group admin-form__group--full">
                <label>Deskripsi</label>
                <textarea name="description" value={form.description} onChange={handleField} rows={3} placeholder="Deskripsi singkat event" />
              </div>
              <div className="admin-form__group admin-form__group--full">
                <label>Disiplin (pisah koma)</label>
                <input name="disciplines" value={form.disciplines} onChange={handleField} placeholder="MS, WS, MD, WD, XD" />
              </div>
            </div>
            <div className="aep__form-footer">
              <button className="btn-outline" onClick={() => setView("list")}>Batal</button>
              <button className="btn-primary" onClick={handleSubmit}>
                {view === "create" ? "🚀 Publikasikan Event" : "💾 Simpan Perubahan"}
              </button>
            </div>
          </div>
        )}

        {/* Delete confirm */}
        {deleteId && (
          <div className="admin-confirm">
            <div className="admin-confirm__box">
              <p>⚠️ Yakin ingin menghapus event ini? Semua data jadwal, peserta, dan tiket akan hilang.</p>
              <div className="admin-confirm__btns">
                <button className="btn-outline" onClick={() => setDeleteId(null)}>Batal</button>
                <button className="btn-primary admin-confirm__delete" onClick={() => handleDelete(deleteId)}>Ya, Hapus</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
