import { ApiConsole } from "./ApiConsole";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { request } from "./api";
import * as domain from "./domain";
import "./style.css";

const endpoint = "/api/projects";
function App() {
  const [items, setItems] = useState<domain.Summary[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  async function refresh() {
    setBusy(true);
    setError("");
    try {
      setItems(await request(endpoint));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void refresh();
  }, []);
  async function save(id: number, data?: object) {
    setBusy(true);
    setError("");
    try {
      await request(endpoint + "/" + id + "/pin", "PATCH", data);
      await refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header>
        <small>Foundry</small>
        <h1>Delivery overview</h1>
        <p>Review milestone progress and pin priority projects.</p>
      </header>

      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Updating…</p>}
      {!busy && !error && !items.length && <p>No results.</p>}
      {items.map((item) => (
        <article key={item.id}>
          <div>
            <strong>{item.name}</strong>
            <p>
              {item.lead} · {item.progress.completed} of {item.progress.total}{" "}
              complete
            </p>
            <progress
              aria-label={item.name}
              value={domain.percent(item.progress)}
              max="100"
            />{" "}
            {domain.percent(item.progress)}%
          </div>
          <button disabled={busy} onClick={() => save(item.id)}>
            {item.pinned ? "Unpin" : "Pin"}
          </button>
        </article>
      ))}
      <ApiConsole endpoint={endpoint} />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
