import { useState } from "react";
import { useNews } from "../../context/NewsContext";
import { useUnreadNotifications } from "../../hooks/useNews";
import "./NotificationBell.css";

export default function NotificationBell({ onOpenNews }) {
  const [open, setOpen] = useState(false);
  const { dispatch, state } = useNews();
  const { count, all } = useUnreadNotifications();

  const handleRead = (notif) => {
    dispatch({ type: "READ_NOTIFICATION", id: notif.id });
    const article = state.news.find((n) => n.id === notif.newsId);
    if (article) onOpenNews?.(article);
    setOpen(false);
  };

  const handleReadAll = () => dispatch({ type: "READ_ALL_NOTIFICATIONS" });

  return (
    <div className="notif-bell">
      <button
        className={`notif-bell__btn ${count > 0 ? "has-unread" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Notifikasi"
      >
        🔔
        {count > 0 && <span className="notif-bell__badge">{count}</span>}
      </button>

      {open && (
        <>
          <div className="notif-bell__backdrop" onClick={() => setOpen(false)} />
          <div className="notif-bell__panel">
            <div className="notif-bell__panel-header">
              <h4>Notifikasi</h4>
              {count > 0 && (
                <button onClick={handleReadAll} className="notif-bell__read-all">
                  Tandai semua dibaca
                </button>
              )}
            </div>

            <div className="notif-bell__list">
              {all.length === 0 && (
                <p className="notif-bell__empty">Tidak ada notifikasi</p>
              )}
              {all.map((notif) => (
                <div
                  key={notif.id}
                  className={`notif-item ${!notif.read ? "notif-item--unread" : ""}`}
                  onClick={() => handleRead(notif)}
                >
                  <div className="notif-item__icon">📰</div>
                  <div className="notif-item__body">
                    <p className="notif-item__text">{notif.text}</p>
                    <span className="notif-item__time">{notif.time}</span>
                  </div>
                  {!notif.read && <span className="notif-item__dot" />}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
