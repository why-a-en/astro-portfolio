import type { CollectionEntry } from "astro:content";

type Props = {
  entry: CollectionEntry<"blog"> | CollectionEntry<"projects">;
};

// Card thumbnail: the first of a project's images, hidden on small screens.
export default function ProjectCover({ entry }: Props) {
  if (entry.collection !== "projects" || !entry.data.images?.length) return null;
  return (
    <img
      src={entry.data.images[0]}
      alt=""
      loading="lazy"
      class="hidden sm:block w-40 aspect-video object-cover object-top shrink-0 rounded-md border border-black/10 dark:border-white/15"
    />
  );
}
