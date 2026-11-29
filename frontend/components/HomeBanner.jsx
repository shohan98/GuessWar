"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { scenarios } from "./scenarios.mjs";

export default function HomeBanner({ user }) {
  const [current, setCurrent] = useState(0);
  const scene = scenarios[current];
  const target = "/create?mode=live&scene=" + scene.id;
  return (
    <section
      className="hero story-hero"
      aria-label="Everyday challenges"
      aria-roledescription="carousel"
    >
      <div className="herocopy">
        <h1>
          {scene.lead}
          <br />
          <em>{scene.accent}</em>
        </h1>
        <p>{scene.copy}</p>
        <div className="actions">
          <Link
            className="btn primary"
            href={user ? target : "/signup?next=" + encodeURIComponent(target)}
          >
            {scene.action}
            <ArrowUpRight size={17} />
          </Link>
          <Link className="textlink" href="/practice">
            Try a round →
          </Link>
        </div>
      </div>
      <div className="story-photo">
        <img
          src={"/scenes/" + scene.id + ".webp"}
          alt={scene.alt}
          fetchPriority="high"
          width="1080"
          height="720"
        />
        <div className="scene-controls" role="group" aria-label="Banner scenes">
          {scenarios.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
