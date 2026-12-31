import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";

const listNotes = createServerFn({ method: "GET" }).handler(async () => {
  const { readNotes } = await import("~/features/notes/notes.server");
  return readNotes();
});

const feed = queryOptions({
  queryKey: ["notes", "published"],
  queryFn: () => listNotes(),
  staleTime: 30000,
});
export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(feed),
  component: Home,
});

function Home() {
  const entries = useSuspenseQuery(feed).data;
  return (
    <>
      <h1 className="text-6xl tracking-tight mb-12">Field notes</h1>
      {entries.length === 0 && <p>No published notes yet.</p>}
      {entries.map((note) => (
        <article
          className="border-t py-7 grid grid-cols-[3rem_1fr]"
          key={note.id}
        >
          <span className="font-mono text-sm pt-2 text-teal-800">
            {String(note.id).padStart(2, "0")}
          </span>
          <div>
            <h2 className="text-3xl">{note.title}</h2>
            <p className="mt-3 leading-relaxed">{note.body}</p>
          </div>
        </article>
      ))}
    </>
  );
}
