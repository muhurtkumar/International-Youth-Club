import { useLocation } from "react-router-dom";

const pretty = (s) => s.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

export default function Page() {
  const { pathname } = useLocation();
  const title = pathname.split("/").filter(Boolean).map(pretty).join(" / ");
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold sm:text-5xl">{title}</h1>
      <p className="mt-4 text-neutral-600">This page is under construction.</p>
    </main>
  );
}