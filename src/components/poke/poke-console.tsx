"use client";

import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { AnimatePresence, motion } from "framer-motion";
import { DownloadIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { HandDrawnBox } from "./hand-drawn-box";
import { MenuOption, PokeMenu } from "./poke-menu";
import { Typewriter } from "./typewriter";
import { playBack } from "./use-sfx";

type View = keyof typeof DATA.viewTitles;

const MENU: readonly MenuOption[] = [
  { id: "whoami", label: "whoami" },
  { id: "work", label: "Work Experience" },
  { id: "resume", label: "Resume" },
  { id: "projects", label: "Past Projects" },
  { id: "hobbies", label: "Hobbies" },
  { id: "pokemon", label: "Favorite Pokémon" },
];

export function PokeConsole() {
  const [view, setView] = useState<View>("home");
  const title = DATA.viewTitles[view];

  return (
    <section id="hero" aria-label="Interactive intro">
      <div className="flex flex-col gap-5">
        {/* Dialogue box — header text retypes whenever the view changes */}
        <HandDrawnBox contentClassName="px-5 py-4 sm:px-7 sm:py-6">
          <p className="font-pixel text-[11px] leading-relaxed sm:text-sm sm:leading-relaxed">
            <Typewriter key={view} text={title} />
          </p>
        </HandDrawnBox>

        {/* Menu (home) or the selected view's content */}
        <AnimatePresence mode="wait">
          {view === "home" ? (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex justify-end"
            >
              <HandDrawnBox contentClassName="px-5 py-3">
                <PokeMenu options={MENU} onSelect={(id) => setView(id as View)} />
              </HandDrawnBox>
            </motion.div>
          ) : (
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              <div className="mb-4 flex justify-end">
                <BackButton
                  onClick={() => {
                    playBack();
                    setView("home");
                  }}
                />
              </div>
              <ViewContent view={view} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ borderRadius: "0.95rem 0.7rem 1rem 0.75rem" }}
      className="group inline-flex items-center gap-2.5 border-[2.5px] border-foreground bg-card px-4 py-2.5 font-pixel text-[10px] text-primary transition-transform hover:-translate-x-0.5"
    >
      <span aria-hidden>◄</span>
      <span>Back</span>
    </button>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 font-pixel text-[10px] uppercase tracking-wide text-foreground sm:text-xs">
      {children}
    </h2>
  );
}

function ViewContent({ view }: { view: View }) {
  switch (view) {
    case "whoami":
      return (
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <Avatar className="size-20 border-2 border-foreground">
              <AvatarImage
                src={DATA.avatarUrl}
                alt={DATA.name}
                className="object-cover object-center"
              />
              <AvatarFallback>{DATA.initials}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-pixel text-xs text-foreground sm:text-sm">
                {DATA.name}
              </p>
              <p className="text-sm text-muted-foreground">{DATA.location}</p>
            </div>
          </div>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            {DATA.summary}
          </p>
          <div>
            <SectionHeading>Skills</SectionHeading>
            <div className="flex flex-wrap gap-1">
              {DATA.skills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
          </div>
        </div>
      );

    case "work":
      return (
        <div className="flex flex-col gap-3">
          {DATA.work.map((work) => (
            <ResumeCard
              key={work.company}
              logoUrl={work.logoUrl}
              altText={work.company}
              title={work.company}
              subtitle={work.title}
              href={work.href}
              badges={work.badges}
              period={`${work.start} - ${work.end ?? "Present"}`}
              description={work.description}
            />
          ))}
        </div>
      );

    case "resume":
      return (
        <div className="space-y-5">
          <div>
            <SectionHeading>Work Experience</SectionHeading>
            <div className="flex flex-col gap-3">
              {DATA.work.map((work) => (
                <ResumeCard
                  key={work.company}
                  logoUrl={work.logoUrl}
                  altText={work.company}
                  title={work.company}
                  subtitle={work.title}
                  href={work.href}
                  badges={work.badges}
                  period={`${work.start} - ${work.end ?? "Present"}`}
                  description={work.description}
                />
              ))}
            </div>
          </div>
          <div>
            <SectionHeading>Education</SectionHeading>
            <div className="flex flex-col gap-3">
              {DATA.education.map((education) => (
                <ResumeCard
                  key={education.school}
                  href={education.href}
                  logoUrl={education.logoUrl}
                  altText={education.school}
                  title={education.school}
                  subtitle={education.degree}
                  period={`${education.start} - ${education.end}`}
                />
              ))}
            </div>
          </div>
          <div className="pt-1">
            <Button asChild>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <DownloadIcon className="mr-2 size-4" />
                Download Résumé (PDF)
              </a>
            </Button>
            <p className="mt-2 text-xs text-muted-foreground">
              Drop your résumé at <code>public/resume.pdf</code> to wire this up.
            </p>
          </div>
        </div>
      );

    case "projects":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DATA.projects.map((project) => (
            <ProjectCard
              key={project.title}
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              links={project.links}
            />
          ))}
        </div>
      );

    case "hobbies":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {DATA.hobbies.map((hobby) => (
            <HandDrawnBox key={hobby.name} contentClassName="px-4 py-4">
              <div className="space-y-2">
                <div className="text-3xl">{hobby.emoji}</div>
                <p className="font-pixel text-[10px] text-foreground">
                  {hobby.name}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {hobby.blurb}
                </p>
              </div>
            </HandDrawnBox>
          ))}
        </div>
      );

    case "pokemon":
      return (
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <div className="shrink-0">
            <Image
              src={DATA.favoritePokemon.sprite}
              alt={DATA.favoritePokemon.name}
              width={128}
              height={128}
              className="pixelated drop-shadow-[0_6px_0_hsl(291_69%_75%/0.35)]"
            />
          </div>
          <div className="space-y-3">
            <p className="font-pixel text-xs text-primary sm:text-sm">
              {DATA.favoritePokemon.name}!
            </p>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {DATA.favoritePokemon.entry}
            </p>
            <p className="text-pretty text-sm font-bold leading-relaxed">
              {DATA.favoritePokemon.note}
            </p>
          </div>
        </div>
      );

    default:
      return null;
  }
}
