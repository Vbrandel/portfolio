import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="flex h-full min-h-[70vh] flex-col items-center justify-center p-4 text-center">
      <div className="max-w-md rounded-xl border border-white bg-card/90 p-8 shadow-md shadow-black/20">
        <p className="mb-1 text-5xl font-extrabold text-title">404</p>
        <h1 className="mb-3 text-xl font-bold text-stone-800">
          Page introuvable
        </h1>
        <p className="mb-6 text-sm leading-relaxed text-stone-600">
          Oups, cette page n'existe pas ou a été déplacée.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-sidebarcolor px-5 py-2.5 text-sm font-semibold text-stone-100 transition hover:bg-sidebarcolor/90"
        >
          <i className="fa-solid fa-arrow-left" />
          Revenir à l'accueil
        </Link>
      </div>
    </main>
  );
}