import { motion } from "framer-motion";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";

const team = [
  { name: "Mira Chen", role: "Co-founder, Design", img: team1 },
  { name: "Daniel Ortiz", role: "Co-founder, Engineering", img: team2 },
  { name: "Amara Okoye", role: "Product Designer", img: team3 },
  { name: "Kenji Sato", role: "Staff Engineer", img: team4 },
];

export function Team() {
  return (
    <section id="team" className="container-narrow py-28 sm:py-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="eyebrow">The team</span>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Senior humans, not a reseller pool.
          </h2>
        </div>
        <p className="max-w-md text-muted-foreground">
          Every project is led by a co-founder from day one. No account layer,
          no hand-offs — you talk to the people building the thing.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m, i) => (
          <motion.figure
            key={m.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.55, delay: i * 0.06 }}
            className="group"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface">
              <img
                src={m.img}
                alt={m.name}
                width={640}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
            <figcaption className="mt-4">
              <div className="text-[15px] font-medium">{m.name}</div>
              <div className="text-sm text-muted-foreground">{m.role}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
