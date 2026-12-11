"use client";

/* cms-native-links */
import { PageAnchor } from "@/components/cms/PageContent";
/* cms-page-fields */
import { PageText } from "@/components/cms/PageContent";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Globe } from "lucide-react";
import "./team-01.css";

function LinkedinIcon() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.633 13.633h-2.37V9.92c0-.885-.017-2.025-1.234-2.025-1.235 0-1.424.965-1.424 1.96v3.778h-2.37V5.998H8.51v1.043h.031a2.5 2.5 0 0 1 2.246-1.233c2.403 0 2.846 1.58 2.846 3.637zM3.56 4.954a1.376 1.376 0 1 1 0-2.751 1.376 1.376 0 0 1 0 2.751m1.185 8.679H2.372V5.998h2.373zM14.815.001H1.18A1.17 1.17 0 0 0 0 1.154v13.691A1.17 1.17 0 0 0 1.18 16h13.635A1.17 1.17 0 0 0 16 14.845V1.153A1.17 1.17 0 0 0 14.815 0" /></svg>;
}

export interface TeamMember {
  id?: number;
  name: string;
  role?: string;
  department?: string;
  image?: string;
  socials?: { website?: string; linkedin?: string };
}

export default function Team01({ members }: { members: TeamMember[] }) {
  const [teamList, setTeamList] = useState<TeamMember[]>(members);
  const gridRef = useRef<HTMLDivElement>(null);

  // Keep team roster in sync with updates saved from Admin Panel
  useEffect(() => {
    let controller: AbortController | undefined;
    function refreshTeam() {
      controller?.abort();
      const request = new AbortController();
      controller = request;
      fetch("/api/cms/team/", { cache: "no-store", signal: request.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((rows) => {
        if (request.signal.aborted || !Array.isArray(rows) || !rows.length) return;
        const mapped: TeamMember[] = rows
          .filter((m) => m.active !== false)
          .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || (a.id ?? 0) - (b.id ?? 0))
          .map((m) => ({
            id: m.id,
            name: m.name,
            role: m.role || undefined,
            department: m.department || undefined,
            image: m.image || undefined,
            socials:
              m.website || m.linkedin
                ? { website: m.website || undefined, linkedin: m.linkedin || undefined }
                : undefined,
          }));
        if (mapped.length) setTeamList(mapped);
      })
      .catch(() => {});
    }
    refreshTeam();
    window.addEventListener("focus", refreshTeam);
    return () => {
      controller?.abort();
      window.removeEventListener("focus", refreshTeam);
    };
  }, []);

  const [activeDept, setActiveDept] = useState<string>("All");
  const departments = ["All", "Leadership", "Digital Marketing", "Design & Video", "Development", "Production"];

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const portraits = gridRef.current?.querySelectorAll<HTMLElement>("[data-team-window]");
    if (!portraits?.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        const portrait = target as HTMLElement;
        if (isIntersecting) {
          portrait.dataset.windowState = "open";
          observer.unobserve(portrait);
        } else {
          portrait.dataset.windowState = "closed";
        }
      });
    }, { threshold: 0 });

    portraits.forEach(portrait => {
      if (portrait.dataset.windowState !== "open") observer.observe(portrait);
    });

    return () => observer.disconnect();
  }, [activeDept, teamList]);

  const matchesDept = (role = "", dept: string) => {
    const r = role.toLowerCase();
    if (dept === "All") return true;
    if (dept === "Leadership") return r.includes("ceo") || r === "gm" || r.includes("manager");
    if (dept === "Digital Marketing") return r.includes("digital") || r.includes("seo");
    if (dept === "Design & Video") return r.includes("graphic") || r.includes("video");
    if (dept === "Development") return r.includes("web") || r.includes("software development");
    if (dept === "Production") return r.includes("production");
    return true;
  };

  const filteredList = teamList.filter((m) => matchesDept(m.role, activeDept));
  const showLeadershipRow = activeDept === "All";
  const leadershipMembers = showLeadershipRow
    ? filteredList.filter((m) => {
        const r = (m.role || "").toLowerCase();
        return r.includes("ceo") || r === "gm";
      })
    : [];
  const gridMembers = showLeadershipRow
    ? filteredList.filter((m) => !leadershipMembers.includes(m))
    : filteredList;

  const renderMemberCard = (member: (typeof teamList)[number], index: number) => (
    <article
      key={member.id ?? `${member.name}-${index}`}
      className="creatox-team-member"
    >
      <div className="creatox-team-portrait" data-team-window={member.image ? "" : undefined}>
        {member.image && (
          <div className="creatox-team-window">
            <Image
              src={member.image}
              alt={member.name}
              fill
              sizes="(max-width: 850px) 45vw, (max-width: 1850px) 20vw, 22vw"
              quality={75}
              unoptimized={
                /^\/images\/team\/[^/?#]+-\d{13}\./i.test(member.image) ||
                !/^\/images\/[^?#]+\.(?:jpe?g|png|webp|avif)$/i.test(member.image)
              }
            />
          </div>
        )}
      </div>
      <div className="creatox-team-details">
        <div className="creatox-team-caption">
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <h3>{member.name}</h3>
        </div>
        {member.role && <p>{member.role}</p>}
        {member.socials && <div className="creatox-team-socials">
          {member.socials.website && <PageAnchor field="anchor_c74b6a04a_1" section="team-01" href={member.socials.website} target="_blank" rel="noopener noreferrer" aria-label={`${member.name}'s website`}><Globe size={16} aria-hidden="true" /></PageAnchor>}
          {member.socials.linkedin && <PageAnchor field="anchor_c74b6a04a_2" section="team-01" href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`}><LinkedinIcon /></PageAnchor>}
        </div>}
      </div>
    </article>
  );

  const displayedMembers = [...leadershipMembers, ...gridMembers];

  return <section className="ip-section creatox-team" aria-labelledby="creatox-team-heading">
    <header className="creatox-team-heading">
      <span className="creatox-team-eyebrow">Our team</span>
      <h2 id="creatox-team-heading"><PageText field="50f725774_1" section="team 01" label="Heading">{"Meet the creative minds"}</PageText>{" "}<PageText field="50f725774_2" section="team 01" label="Heading">{"behind "}</PageText><span><PageText field="50f725774_3" section="team 01" label="Text">{"our success."}</PageText></span></h2>
      <p><PageText field="50f725774_4" section="team 01" label="Text">{"Different talents. A shared passion for creating brands that connect."}</PageText></p>
      <div className="creatox-team-filters" role="group" aria-label="Filter team by department">
        {departments.map(dept => (
          <button key={dept} type="button" aria-pressed={activeDept === dept} onClick={() => setActiveDept(dept)}>
            {dept}
          </button>
        ))}
      </div>
    </header>

    <div className="creatox-team-grid" ref={gridRef}>
      {displayedMembers.map(renderMemberCard)}
      {!displayedMembers.length && <p className="creatox-team-empty">No team members in this department.</p>}
    </div>
  </section>;
}
