import { useEffect } from "react";

export default function StudioTitle({label, title, intro}: {label: string; title: string; intro: string}) {
  useEffect(() => {
    document.title = title + " | D'auchy.Studio";
    document.querySelector('meta[name="description"]')?.setAttribute("content", intro);
  }, [title, intro]);

  return (
    <section className="studio-title studio-wrap">
      <p className="studio-label">{label}</p>
      <h1 data-testid="text-page-title">{title}</h1>
      <p>{intro}</p>
    </section>
  );
}
