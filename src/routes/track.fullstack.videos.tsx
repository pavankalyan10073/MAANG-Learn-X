import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon, ExternalLinkIcon, PlayIcon, YoutubeIcon,
  SparklesIcon, ClockIcon, FilmIcon, ListVideoIcon, BookmarkPlusIcon, BookmarkFilledIcon,
  GraduationCapIcon,
} from "@/components/icons";
import { useWishlist } from "@/hooks/use-wishlist";

export const Route = createFileRoute("/track/fullstack/videos")({
  head: () => ({
    meta: [
      { title: "Full Stack Video Full Course — MAANG Learn X" },
      { name: "description", content: "Complete full stack video courses — HTML/CSS, JavaScript, React, Node.js, MongoDB and more." },
    ],
  }),
  component: FullstackVideosPage,
});

type VideoItem = { title: string; url: string; desc?: string; isPlaylist?: boolean; course?: boolean; thumb?: string };
type VideoGroup = { label: string; icon: string; color: string; items: VideoItem[] };

function getYoutubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|shorts\/))([^?&\s]+)/);
  return m ? m[1] : null;
}
function isPlaylist(url: string) {
  return url.includes("playlist?list=") || url.includes("&list=");
}
function getYoutubeThumb(url: string) {
  const id = getYoutubeId(url);
  if (!id) return null;
  return "https://img.youtube.com/vi/" + id + "/mqdefault.jpg";
}

const videoGroups: VideoGroup[] = [
  {
    label: "Step 1 — HTML",
    icon: "🌐",
    color: "from-orange-500 to-red-600",
    items: [
      { title: "HTML Tutorial for Beginners | Complete HTML with Notes & Code", url: "https://youtu.be/k2DSi1zGEc8?si=7SLBDyfODGjKJwfm", desc: "Complete HTML course for beginners — semantic HTML, forms, tables, media, SEO basics and accessibility with notes and code", isPlaylist: false },
    ],
  },
  {
    label: "Step 2 — CSS",
    icon: "🎨",
    color: "from-teal-500 to-green-600",
    items: [
      { title: "CSS Tutorial for Beginners | Complete CSS with Project, Notes & Code", url: "https://youtu.be/ESnrn1kAD4E?si=M7la4qT484uAzEjb", desc: "Complete CSS course for beginners — selectors, box model, flexbox, grid, responsive design, animations and modern layouts with a project, notes and code", isPlaylist: false },
    ],
  },
  {
    label: "Step 3 — JavaScript",
    icon: "⚡",
    color: "from-yellow-500 to-amber-600",
    items: [
      { title: "JavaScript — Playlist", url: "https://youtube.com/playlist?list=PLGjplNEQ1it_oTvuLRNqXfz_v_0pq6unW&si=_swNn114OR8g2v0Z", desc: "Comprehensive JavaScript playlist from basics to advanced — closures, prototypes, promises, async/await and design patterns", isPlaylist: true, thumb: "https://i.ytimg.com/vi/ajdRvxDWH4w/maxresdefault.jpg" },
    ],
  },
  {
    label: "Step 4 — React.js",
    icon: "⚛️",
    color: "from-cyan-500 to-blue-600",
    items: [
      { title: "ReactJS Full Course — Sheryians Coding School", url: "https://youtu.be/3LRZRSIh_KE?si=kV4wBc19cnWHUXhn", desc: "Learn ReactJS from scratch — components, hooks, routing, APIs, state management, TypeScript and projects", isPlaylist: false },
    ],
  },
  {
    label: "Step 5 — Backend: Node.js & Express",
    icon: "🖧",
    color: "from-green-500 to-emerald-600",
    items: [
      { title: "Master Backend Development Series — NodeJS, Express & MongoDB", url: "https://youtube.com/playlist?list=PLbtI3_MArDOkXRLxdMt1NOMtCS-84ibHH&si=tzjbce4l8qY9ENXY", desc: "Backend roadmap covering Node.js, Express.js, MongoDB, authentication, REST APIs and deployment", isPlaylist: true, thumb: "https://i.ytimg.com/vi/T55Kb8rrH1g/maxresdefault.jpg" },
    ],
  },
  {
    label: "Step 6 — Databases: SQL & MongoDB",
    icon: "🗄️",
    color: "from-indigo-500 to-blue-600",
    items: [
      { title: "MongoDB — The Net Ninja", url: "https://youtube.com/playlist?list=PL4cUxeGkcC9h77dJ-QJlwGlZlTd4ecZOA&si=eDjwQllJX1aZbRPj", desc: "Complete MongoDB playlist — CRUD operations, aggregation, indexing, Mongoose ODM and schema design patterns", isPlaylist: true, thumb: "https://i.ytimg.com/vi/ExcRbA7fy_A/maxresdefault.jpg" },
      { title: "SQL Full Course — Programming with Mosh", url: "https://youtu.be/yE6tIle64tU?si=m2ZQCrRaG_f8Im-I", desc: "SQL tutorial for beginners — SELECT, WHERE, JOINs, GROUP BY, indexes and database design basics", isPlaylist: false, thumb: "https://i.ytimg.com/vi/yE6tIle64tU/maxresdefault.jpg" },
    ],
  },
  {
    label: "Step 7 — Git, Docker & CI/CD Pipelines",
    icon: "🔀",
    color: "from-slate-500 to-zinc-700",
    items: [
      { title: "Git & GitHub Full Course", url: "https://youtu.be/AB3J8ufDYHQ?si=Bf5Q965Zp_qTD2pE", desc: "Complete Git & GitHub course — version control, branching, collaboration and workflows", isPlaylist: false, thumb: "https://i.ytimg.com/vi/AB3J8ufDYHQ/maxresdefault.jpg" },
      { title: "Master Full-Stack Docker & CI/CD — Build a Production-Ready Pipeline", url: "https://youtu.be/lEcULR30-GM?si=cA3RT1iGFRlcou1c", desc: "Master Docker and CI/CD for full-stack apps — containers, Docker Compose, automated pipelines, GitHub Actions and production-ready deployments", isPlaylist: false, thumb: "https://i.ytimg.com/vi/lEcULR30-GM/maxresdefault.jpg" },
    ],
  },
  {
    label: "Step 8 — Full Stack Certification",
    icon: "🚀",
    color: "from-blue-500 to-cyan-600",
    items: [
      { title: "MERN Stack Certification Course — TuteDude", url: "https://tutedude.in/category/mernstack", desc: "Structured MERN Stack course with projects, certification and a guided job-ready learning path", course: true },
    ],
  },
];

const stats = [
  { icon: FilmIcon, value: "10", label: "Videos" },
  { icon: ClockIcon, value: "100+", label: "Hours" },
  { icon: SparklesIcon, value: "8", label: "Steps" },
];

function PlaylistThumb({ group }: { group: VideoGroup }) {
  return (
    <div className={"relative w-full h-44 sm:h-48 bg-gradient-to-br " + group.color + " flex items-center justify-center overflow-hidden"}>
      <div className="absolute inset-0 opacity-[0.08]">
        <div className="absolute top-3 left-3 w-20 h-20 border-2 border-white rounded-xl rotate-12" />
        <div className="absolute bottom-3 right-3 w-24 h-24 border-2 border-white rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white rounded-lg -rotate-6" />
        <div className="absolute bottom-1/4 right-1/3 w-12 h-12 border border-white rounded-md rotate-45" />
        <div className="absolute top-1/4 right-1/4 w-28 h-28 border border-white/50 rounded-2xl rotate-12" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-28 h-20 sm:w-36 sm:h-24">
          <div className="absolute top-1 left-1 w-full h-full rounded-lg bg-white/10 border border-white/10 -rotate-6 scale-95" />
          <div className="absolute top-0.5 left-0.5 w-full h-full rounded-lg bg-white/15 border border-white/15 -rotate-3 scale-[0.97]" />
          <div className="relative w-full h-full rounded-lg bg-white/20 border border-white/25 flex flex-col items-center justify-center backdrop-blur-sm shadow-lg">
            <ListVideoIcon className="h-7 w-7 sm:h-8 sm:w-8 text-white mb-1" />
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.15em] text-white/80">Playlist</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/30 to-transparent" />
    </div>
  );
}

function VideoThumb({ thumb, group, video }: { thumb: string | null; group: VideoGroup; video: VideoItem }) {
  if (thumb) {
    return (
      <img src={thumb} alt={video.title} width={320} height={180} loading="lazy" decoding="async" className="w-full h-44 sm:h-48 object-cover transition-transform duration-500 group-hover/vid:scale-105" />
    );
  }
  return <PlaylistThumb group={group} />;
}

function FullstackVideosPage() {
  const { wishlistIds, addToWishlist, removeFromWishlist } = useWishlist();
  return (
    <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-12 md:py-10 max-w-7xl mx-auto">
      <Button asChild variant="ghost" size="sm" className="mb-6">
        <Link to="/track/$slug" params={{ slug: "fullstack" }}>
          <ArrowLeftIcon className="h-4 w-4 mr-1" /> Back to Full Stack Track
        </Link>
      </Button>

      <section className="mb-10">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent" />
          <div className="absolute inset-0 bg-[url('/tracks/fullstack-sections/video-courses.png')] bg-cover bg-center opacity-[0.07]" />
          <div className="relative z-10 p-6 sm:p-8 md:p-10">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-[10px] font-semibold tracking-wider">VIDEO COURSES</Badge>
              <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-[10px] font-semibold tracking-wider">YOUTUBE</Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3">Full Stack <span className="text-gradient">Video Full Course</span></h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mb-6">Complete job-ready video roadmap in 11 steps — HTML, CSS & Tailwind, JavaScript, React.js, Next.js, Node.js & Express, other backend frameworks, SQL & MongoDB, Git & CI/CD, full stack courses and industry-level projects.</p>
            <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-sm">
              {stats.map((s) => {
                const SI = s.icon;
                return (
                  <div key={s.label} className="rounded-xl border border-border bg-background/40 px-3 py-2.5 text-center">
                    <SI className="h-4 w-4 text-blue-400 mx-auto mb-1" />
                    <div className="text-lg font-bold">{s.value}</div>
                    <div className="text-[10px] text-muted-foreground">{s.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {videoGroups.map((group, gIdx) => (
        <section key={gIdx} className="mb-10 last:mb-0">
          <div className="flex items-center gap-3 mb-5">
            <div className="text-2xl">{group.icon}</div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">{group.label}</h2>
              <p className="text-xs text-muted-foreground">{group.items.length} {group.items.length === 1 ? "course" : "courses"}</p>
            </div>
          </div>
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((video) => {
              const thumb = video.thumb || getYoutubeThumb(video.url);
              return (
                <a key={video.url} href={video.url} target="_blank" rel="noopener noreferrer" className="group/vid">
                  <Card className="overflow-hidden bg-card/60 backdrop-blur border-border hover:border-blue-500/40 transition-all duration-300 hover:shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.3)] h-full">
                    <div className="relative overflow-hidden">
                      <VideoThumb thumb={thumb} group={group} video={video} />
                      <div className="absolute inset-0 bg-black/0 group-hover/vid:bg-black/40 transition-all duration-300 flex items-center justify-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 shadow-lg opacity-0 group-hover/vid:opacity-100 transition-all duration-300 scale-50 group-hover/vid:scale-100">
                          <PlayIcon className="h-6 w-6 text-white ml-0.5" />
                        </div>
                      </div>
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-black/70 backdrop-blur-sm text-white border-0 text-[10px] font-medium">{video.course ? "Course" : "YouTube"}</Badge>
                      </div>
                      <div className="absolute top-2 right-2">
                        {video.course ? (
                          <Badge className="bg-emerald-600/80 backdrop-blur-sm text-white border-0 text-[10px] font-medium flex items-center gap-1">
                            <GraduationCapIcon className="h-2.5 w-2.5" /> Certification
                          </Badge>
                        ) : video.isPlaylist ? (
                          <Badge className="bg-blue-600/80 backdrop-blur-sm text-white border-0 text-[10px] font-medium flex items-center gap-1">
                            <ListVideoIcon className="h-2.5 w-2.5" /> Playlist
                          </Badge>
                        ) : (
                          <Badge className="bg-red-600/80 backdrop-blur-sm text-white border-0 text-[10px] font-medium">Video</Badge>
                        )}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-1.5"><h3 className="font-semibold text-sm leading-snug line-clamp-2 group-hover/vid:text-primary transition-colors flex-1">{video.title}</h3>{wishlistIds.has(video.url) ? (
                            <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); removeFromWishlist(video.url); }} className="shrink-0 p-1 rounded-md hover:bg-amber-500/10 transition-colors mt-0.5" title="Remove from Wishlist">
                              <BookmarkFilledIcon className="h-3.5 w-3.5 text-amber-400" />
                            </button>
                          ) : (
                            <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToWishlist(video.url, video.title); }} className="shrink-0 p-1 rounded-md hover:bg-muted/60 transition-colors mt-0.5" title="Add to Wishlist">
                              <BookmarkPlusIcon className="h-3.5 w-3.5 text-muted-foreground hover:text-amber-400" />
                            </button>
                          )}</div>
                      {video.desc && (<p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2 mb-3">{video.desc}</p>)}
                      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        {video.course ? <GraduationCapIcon className="h-3 w-3 text-emerald-400" /> : <YoutubeIcon className="h-3 w-3 text-red-400" />}
                        <span>{video.course ? "Open Course" : video.isPlaylist ? "Open Playlist" : "Watch Video"}</span>
                        <ExternalLinkIcon className="h-3 w-3 ml-auto opacity-0 group-hover/vid:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </Card>
                </a>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
