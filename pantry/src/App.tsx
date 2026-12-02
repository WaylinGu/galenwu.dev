import { useState } from "react";
import { AuthLoading, Authenticated, Unauthenticated, useConvex, useMutation, useQuery } from "convex/react";
import { useSignInWithGithub, useOauth } from "@convex-dev/auth/methods/github/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { api } from "../convex/_generated/api";
import type { Id } from "../convex/_generated/dataModel";
import { parseQuickAdd } from "./parseQuickAdd.ts";
import { buildPantryExport, pantryExportFileName } from "./pantryExport.ts";

const LOCATIONS = ["Pantry", "Fridge", "Freezer"];

export function App() {
  return (
    <main>
      <h1>pantry</h1>
      <AuthLoading><p className="muted">loading…</p></AuthLoading>
      <Unauthenticated><SignIn /></Unauthenticated>
      <Authenticated><Pantry /></Authenticated>
    </main>
  );
}

function SignIn() {
  const { signIn } = useSignInWithGithub(api.auth);
  const { flowError } = useOauth();
  const [startErrorMessage, setStartErrorMessage] = useState("");
  async function startSignIn() {
    setStartErrorMessage("");
    const result = await signIn();
    if (result.status !== "redirect") setStartErrorMessage("Couldn't start GitHub sign-in. Please try again.");
  }
  return (
    <>
      <button onClick={() => void startSignIn()}>Sign in with GitHub</button>
      {flowError !== null && <p role="alert" className="error">Sign-in failed ({flowError.error}). Only the site owner can sign in.</p>}
      {startErrorMessage && <p role="alert" className="error">{startErrorMessage}</p>}
    </>
  );
}

function daysUntil(expiryDate: string): number {
  const startOfToday = new Date(new Date().toDateString()).getTime();
  return Math.round((new Date(expiryDate + "T00:00:00").getTime() - startOfToday) / 86_400_000);
}

function Pantry() {
  const { signOut } = useAuthActions();
  const [searchText, setSearchText] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const items = useQuery(api.pantry.listItems, {
    searchText: searchText || undefined,
    location: locationFilter || undefined,
  });
  const removeItem = useMutation(api.pantry.removeItem);
  const updateItem = useMutation(api.pantry.updateItem);

  return (
    <>
      <AddItem />
      <div className="row">
        <input type="search" placeholder="search…" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
        <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
          <option value="">all places</option>
          {LOCATIONS.map((location) => <option key={location}>{location}</option>)}
        </select>
      </div>
      {items === undefined && <p className="muted">loading…</p>}
      {items?.length === 0 && <p className="muted">nothing here yet.</p>}
      <ul>
        {items?.slice().sort((a, b) => (a.expiryDate ?? "9999").localeCompare(b.expiryDate ?? "9999")).map((item) => {
          const days = item.expiryDate ? daysUntil(item.expiryDate) : null;
          const expiryClass = days === null ? "" : days < 0 ? "expired" : days <= 3 ? "soon" : "";
          return (
            <li key={item._id} className={expiryClass}>
              <div className="grow">
                <strong>{item.name}</strong>
                <span className="muted"> · {item.location}{item.expiryDate ? ` · ${days! < 0 ? "expired" : `${days}d left`}` : ""}</span>
                {item.notes && <div className="muted">{item.notes}</div>}
              </div>
              <button aria-label={`one less ${item.name}`} onClick={() => void updateItem({ ...withoutSystemFields(item), itemId: item._id, quantity: Math.max(0, item.quantity - 1) })}>−</button>
              <span className="quantity">{item.quantity} {item.unit}</span>
              <button aria-label={`one more ${item.name}`} onClick={() => void updateItem({ ...withoutSystemFields(item), itemId: item._id, quantity: item.quantity + 1 })}>+</button>
              <button aria-label={`delete ${item.name}`} onClick={() => void removeItem({ itemId: item._id as Id<"pantryItems"> })}>✕</button>
            </li>
          );
        })}
      </ul>
      <div className="row">
        <DownloadBackup />
        <button className="link" onClick={() => void signOut()}>sign out</button>
      </div>
    </>
  );
}

function withoutSystemFields<T extends { _id: unknown; _creationTime: unknown }>(item: T) {
  const { _id, _creationTime, ...fields } = item;
  return fields as Omit<T, "_id" | "_creationTime">;
}

function AddItem() {
  const addItem = useMutation(api.pantry.addItem);
  const [quickText, setQuickText] = useState("");
  const [location, setLocation] = useState(() => localStorage.getItem("pantryLastLocation") ?? LOCATIONS[0]);
  const [expiryDate, setExpiryDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    try {
      const { quantity, unit, name } = parseQuickAdd(quickText);
      await addItem({ name, quantity, unit, location, expiryDate: expiryDate || undefined, notes: notes || undefined });
      localStorage.setItem("pantryLastLocation", location);
      setQuickText(""); setExpiryDate(""); setNotes(""); setErrorMessage("");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not add item");
    }
  }

  return (
    <form onSubmit={(e) => void submit(e)}>
      <input autoFocus className="grow" placeholder='quick add: "2 cans tomatoes"' value={quickText} onChange={(e) => setQuickText(e.target.value)} />
      <div className="row">
        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          {LOCATIONS.map((place) => <option key={place}>{place}</option>)}
        </select>
        <input type="date" aria-label="expiry date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} />
        <input className="grow" placeholder="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
        <button type="submit">add</button>
      </div>
      {errorMessage && <p role="alert" className="error">{errorMessage}</p>}
    </form>
  );
}

function DownloadBackup() {
  const convex = useConvex();
  const [errorMessage, setErrorMessage] = useState("");

  async function download() {
    try {
      const exportedAt = new Date();
      const items = await convex.query(api.pantry.exportItems, {});
      const file = new Blob([JSON.stringify(buildPantryExport(items, exportedAt), null, 2)], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = pantryExportFileName(exportedAt);
      link.click();
      URL.revokeObjectURL(link.href);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not download the backup");
    }
  }

  return (
    <>
      <button className="link" onClick={() => void download()}>download backup</button>
      {errorMessage && <p role="alert" className="error">{errorMessage}</p>}
    </>
  );
}
