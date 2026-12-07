import Image from "next/image";
import type { TeamMember } from "@/data/team";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** One person on the Team page. `size="lg"` for partners, `"sm"` for analysts. */
export function PersonCard({
  person,
  size = "lg",
}: {
  person: TeamMember;
  size?: "lg" | "sm";
}) {
  const lg = size === "lg";
  return (
    <article className="flex h-full flex-col">
      <div
        className={`relative mb-6 aspect-[4/5] w-full overflow-hidden bg-paper-2 ${
          lg ? "max-w-[16rem]" : "max-w-[11rem]"
        }`}
      >
        {person.photo ? (
          <Image
            src={person.photo}
            alt={person.name}
            fill
            sizes={lg ? "(min-width: 640px) 16rem, 100vw" : "11rem"}
            className="object-cover grayscale"
          />
        ) : (
          <span
            aria-hidden
            className="heading-serif absolute inset-0 flex items-center justify-center text-[2.5rem] font-light text-ink-faint"
          >
            {initials(person.name)}
          </span>
        )}
      </div>
      <h3 className={`heading-serif font-light ${lg ? "text-[1.5rem]" : "text-[1.125rem]"}`}>
        {person.name}
      </h3>
      <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
        {person.role}
      </p>
      {person.focus ? (
        <p className="mt-1.5 text-[12.5px] text-ink-soft">{person.focus}</p>
      ) : null}
      {person.bio ? (
        <p className="mt-4 max-w-[26rem] text-[14px] leading-[1.7] text-ink-soft">
          {person.bio}
        </p>
      ) : null}
      {person.linkedin ? (
        <a
          href={person.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-[13px] text-ink underline decoration-line underline-offset-4"
        >
          LinkedIn
        </a>
      ) : null}
    </article>
  );
}
