import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon, ExternalLinkIcon, PlayIcon, YoutubeIcon,
  SparklesIcon, ClockIcon, FilmIcon, ListVideoIcon, BookmarkPlusIcon, BookmarkFilledIcon,
} from "@/components/icons";
import { useWishlist } from "@/hooks/use-wishlist";

export const Route = createFileRoute("/track/ai-ml/videos")({
  head: () => ({
    meta: [
      { title: "AI & ML Video Full Course — MAANG Learn X" },
      { name: "description", content: "Complete AI & ML video courses — Machine Learning, Deep Learning, NLP, LLMs, RAG, LangChain and more." },
    ],
  }),
  component: AiMlVideosPage,
});

function getYoutubeId(url) {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|shorts\/))([^?&\s]+)/);
  return m ? m[1] : null;
}
function isPlaylist(url) {
  return url.includes("playlist?list=") || url.includes("&list=");
}
function getYoutubeThumb(url) {
  const id = getYoutubeId(url);
  if (!id) return null;
  return "https://img.youtube.com/vi/" + id + "/mqdefault.jpg";
}

const videoGroups = [
  {
    label: "Python for AI/ML",
    icon: "🐍",
    color: "from-yellow-500 to-amber-600",
    items: [
      {
        title: "Python for AI/ML — Complete Playlist",
        url: "https://youtube.com/playlist?list=PLTV_nsuD2lf7JOwZdSWuup-YO0AUaDQti&si=5PWB_I1Od2lFXR_9",
        desc: "Complete Python course for AI/ML foundations — syntax, data structures and practical programming",
        isPlaylist: true,
        thumb: "https://i.ytimg.com/vi/s5MJpRBQLgo/hqdefault.jpg?sqp=-oaymwEXCNACELwBSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLD84FGBoOJhjdsqJSDdj2gkRAsfTg",
      },
    ],
  },
  {
    label: "Git, GitHub & Linux",
    icon: "🛠️",
    color: "from-emerald-500 to-teal-600",
    items: [
      {
        title: "Git & GitHub Full Course",
        url: "https://youtu.be/AB3J8ufDYHQ?si=Bf5Q965Zp_qTD2pE",
        desc: "Complete Git & GitHub course — version control, branching, collaboration and workflows",
        thumb: "https://i.ytimg.com/vi/AB3J8ufDYHQ/maxresdefault.jpg",
      },
      {
        title: "Linux Full Course",
        url: "https://youtu.be/ldgl9Bd3lLg?si=3elaJRFUnQrtR5wn",
        desc: "Complete Linux course — CLI, shell commands, permissions and system administration",
        thumb: "https://i.ytimg.com/vi/ldgl9Bd3lLg/maxresdefault.jpg",
      },
    ],
  },
  {
    label: "Artificial Intelligence",
    icon: "🤖",
    color: "from-purple-500 to-pink-600",
    items: [
      {
        title: "Artificial Intelligence — Complete Playlist (Gate Smashers)",
        url: "https://youtube.com/playlist?list=PLxCzCOWd7aiHGhOHV-nwb0HR5US5GFKFI&si=5APTJ9L8WypDc9sp",
        desc: "Complete Artificial Intelligence course covering intelligent agents, problem-solving, search algorithms, knowledge representation, reasoning, planning, expert systems, machine learning basics and AI applications",
        isPlaylist: true,
        thumb: "https://i.ytimg.com/vi/uB3i-qV6VdM/hqdefault.jpg?sqp=-oaymwEXCNACELwBSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLCLN8GPAO-Ks0snXt6jCmTAeuDcIg",
      },
    ],
  },
  
  {
    label: "Machine Learning — Fundamentals",
    icon: "🤖",
    color: "from-blue-500 to-cyan-600",
    items: [
      {
        title: "100 Days of Machine Learning — CampusX",
        url: "https://youtube.com/playlist?list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLcJgxHH&si=x7-ATIz0WRYIiDMs",
        desc: "Structured ML roadmap with daily lessons covering statistics, machine learning algorithms, feature engineering, model building, deployment and interview preparation",
        isPlaylist: true,
        thumb: "https://i.ytimg.com/vi/ZftI2fEz0Fw/hqdefault.jpg?sqp=-oaymwEXCNACELwBSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLBDpobQpV3MhuBNr68iMB1yaRrqIA",
      },
    ],
  },
  {
    label: "FastAPI for Machine Learning",
    icon: "🚀",
    color: "from-teal-500 to-cyan-600",
    items: [
      { title: "FastAPI for Machine Learning — CampusX", url: "https://youtube.com/playlist?list=PLKnIA16_RmvZ41tjbKB2ZnwchfniNsMuQ&si=bi-89L5jW7Phmzfp", desc: "Learn to deploy machine learning models with FastAPI — building REST APIs, request/response handling, model serving, containerization and production deployment", isPlaylist: true, thumb: "https://i.ytimg.com/vi/WJKsPchji0Q/maxresdefault.jpg" },
    ],
  },
  {
    label: "Deep Learning",
    icon: "🧠",
    color: "from-purple-500 to-violet-600",
    items: [
      { title: "100 Days of Deep Learning — CampusX", url: "https://youtube.com/playlist?list=PLKnIA16_RmvYuZauWaPlRTC54KxSNLtNn&si=ApPjNcilohpDOjMs", desc: "Complete deep learning course — perceptrons, neural networks, backpropagation, CNNs, RNNs, LSTM, GRU, transformers and modern deep learning architectures", isPlaylist: true, thumb: "https://i.ytimg.com/vi/2dH_qjc9mFg/maxresdefault.jpg" },
    ],
  },
  {
    label: "Neural Networks",
    icon: "🕸️",
    color: "from-indigo-500 to-purple-600",
    items: [
      { title: "Neural Networks Zero to Hero — Andrej Karpathy", url: "https://youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ&si=u1IwLANMpAIVs1KX", desc: "Complete neural networks course — backpropagation, transformers, GPT and building language models from scratch", isPlaylist: true, thumb: "https://i.ytimg.com/vi/VMj-3S1tku0/maxresdefault.jpg" },
      { title: "Neural Networks — 3Blue1Brown", url: "https://youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi&si=lMWTQIFPqaFuIH7g", desc: "Visual introduction to neural networks — gradient descent, backpropagation, transformers and attention explained step by step", isPlaylist: true, thumb: "https://i9.ytimg.com/s_p/PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi/landscape_sddefault.jpg?sqp=CJi-qtgGir7X7AMICNGyiNsFEAE=&rs=AOn4CLAC9SRjbesb7yHqoaK9FAE-04JlEA&v=1533155665" },
    ],
  },
  {
    label: "Transformers",
    icon: "⚡",
    color: "from-cyan-500 to-blue-600",
    items: [
      { title: "Transformers Explained — Simple Explanation (codebasics)", url: "https://youtu.be/ZhAz268Hdpw?si=o7WdRqJPTshqAMRh", desc: "Intuitive introduction to transformers — embeddings, attention, encoder-decoder, positional encoding and multi-head attention", isPlaylist: false, thumb: "https://i.ytimg.com/vi/ZhAz268Hdpw/maxresdefault.jpg" },
      { title: "Transformers — CampusX", url: "https://youtube.com/playlist?list=PLkBMe2eZMRQ2VKEtoL0GVUrNzEiXfgj07&si=CpZCf_FiNm919YQH", desc: "Complete transformers course — attention mechanism, self-attention, positional encoding, encoder-decoder architecture and building transformers from scratch", isPlaylist: true, thumb: "https://i.ytimg.com/vi/BjRVS2wTtcA/maxresdefault.jpg" },
    ],
  },
  {
    label: "Natural Language Processing (NLP)",
    icon: "💬",
    color: "from-green-500 to-emerald-600",
    items: [
      { title: "NLP Tutorial Python — codebasics", url: "https://youtube.com/playlist?list=PLeo1K3hjS3uuvuAXhYjV2lMEShq2UYSwX&si=vmHd0gJu6ARcI-CN", desc: "Complete NLP tutorial — tokenization, stemming, lemmatization, bag of words, TF-IDF, word2vec and text classification", isPlaylist: true, thumb: "https://i.ytimg.com/vi/R-AG4-qZs1A/maxresdefault.jpg" },
    ],
  },
  {
    label: "Prompt Engineering",
    icon: "🎯",
    color: "from-lime-500 to-green-600",
    items: [
      { title: "Prompt Engineering Full Course — From Beginner to Pro (The iScale)", url: "https://youtu.be/YhRfgYH_AoU?si=5TJJsNjkhghPfL4P", desc: "Complete prompt engineering course — LLM basics, tokens, context window, zero-shot and few-shot prompting, chain-of-thought, structured prompting and real-world use cases", isPlaylist: false, thumb: "https://i.ytimg.com/vi/YhRfgYH_AoU/maxresdefault.jpg" },
    ],
  },
  {
    label: "Retrieval-Augmented Generation (RAG)",
    icon: "📚",
    color: "from-teal-500 to-green-600",
    items: [
      { title: "RAG — CampusX", url: "https://youtube.com/playlist?list=PLKnIA16_Rmva0dRLWEHLznSHKbFD_RJfX&si=5Tsez8fzDKoGuq4g", desc: "Complete RAG course — document loading, chunking, embeddings, vector stores, retrieval and generation", isPlaylist: true, thumb: "https://i.ytimg.com/vi/X0btK9X0Xnk/maxresdefault.jpg" },
    ],
  },
  {
    label: "Langchain Course",
    icon: "✨",
    color: "from-orange-500 to-red-600",
    items: [
      { title: "LangChain Crash Course — Tutorial", url: "https://youtu.be/3ZApYgVgvRo?si=daGZozEKvfhhitDP", desc: "LangChain crash course — chains, agents, memory, document loaders, vector stores and building AI-powered applications", isPlaylist: false },
    ],
  },
  {
    label: "LangGraph",
    icon: "🕸️",
    color: "from-sky-500 to-indigo-600",
    items: [
      { title: "What is LangGraph? Foundations, Components & AI Agent Workflows — Analytics Vidhya", url: "https://youtu.be/9r_WaUEzbdY?si=Yy20y4jgwmzxVzHA", desc: "Introduction to LangGraph — nodes, edges, state and memory, multi-agent orchestration, branching and building stateful LLM workflows", isPlaylist: false, thumb: "https://i.ytimg.com/vi/9r_WaUEzbdY/maxresdefault.jpg" },
    ],
  },
  {
    label: "Generative AI (Gen AI)",
    icon: "🎨",
    color: "from-rose-500 to-orange-600",
    items: [
      { title: "Generative AI Roadmap & Guide", url: "https://d502jbuhuh9wk.cloudfront.net/digital_products/64c109e1e4b0926ba3a52d7d/6ab2eae70538ae7e0845b77a/asset/1790110439920/file.pdf", desc: "Comprehensive Generative AI guide — foundations, transformer models, pre-training, fine-tuning, prompt engineering, agents and LLM Ops", isPlaylist: false, thumb: "https://i.ytimg.com/vi/pSVk-5WemQ0/maxresdefault.jpg" },
    ],
  },
  {
    label: "Agentic AI",
    icon: "🛠️",
    color: "from-violet-500 to-fuchsia-600",
    items: [
      { title: "Agentic AI using LangGraph — CampusX", url: "https://youtube.com/playlist?list=PLKnIA16_RmvYsvB8qkUQuJmJNuiCUJFPL&si=8fS2vozBKNx2e79d", desc: "Complete Agentic AI course — building AI agents with LangGraph, tools, memory, multi-agent systems and orchestration", isPlaylist: true, thumb: "https://i.ytimg.com/vi/yC36gN-rqjo/maxresdefault.jpg" },
    ],
  },
  {
    label: "Model Context Protocol (MCP)",
    icon: "🔌",
    color: "from-amber-500 to-yellow-600",
    items: [
      { title: "Model Context Protocol (MCP) — CampusX", url: "https://youtube.com/playlist?list=PLKnIA16_Rmva_oZ9F4ayUu9qcWgF7Fyc0&si=mXYZQW188EVxNsFn", desc: "Complete Model Context Protocol course — MCP servers, tools, resources, clients and connecting AI models to external data and systems", isPlaylist: true, thumb: "https://i.ytimg.com/vi/3_TN1i3MTEU/maxresdefault.jpg" },
    ],
  },
  {
    label: "LLM Evaluation",
    icon: "📊",
    color: "from-emerald-500 to-teal-600",
    items: [
      { title: "LLM Evaluation — CampusX", url: "https://youtube.com/playlist?list=PLEneLIDJFpcA&si=YH23af3W0cBgzWgy", desc: "Complete LLM evaluation course — benchmarks, RAG and agent evaluation, golden datasets, custom rubrics, safety and operational metrics", isPlaylist: true, thumb: "https://i.ytimg.com/vi/6W92_t9FveA/maxresdefault.jpg" },
    ],
  },
  {
    label: "LLMOps",
    icon: "🚀",
    color: "from-blue-500 to-indigo-600",
    items: [
      { title: "LLMOps Course: Build, Deploy & Scale RAG AI Systems", url: "https://youtube.com/playlist?list=PLdKd-j64gDcD0sstrhf1bpHxzvWWQYU9I&si=iCAqCeOg803B9Nj3", desc: "Complete LLMOps course — building, deploying and scaling RAG and LLM systems, LLMOps pipelines, monitoring and production operations", isPlaylist: true, thumb: "https://i.ytimg.com/vi/NuWRAiYnjxw/maxresdefault.jpg" },
    ],
  },
];

const stats = [
  { icon: FilmIcon, value: "15+", label: "Courses" },
  { icon: ClockIcon, value: "100+", label: "Hours" },
  { icon: SparklesIcon, value: "5", label: "Topics" },
];

function PlaylistThumb({ group }) {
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

function VideoThumb({ thumb, group, video }) {
  if (thumb) {
    return (
      <img src={thumb} alt={video.title} width={320} height={180} loading="lazy" decoding="async" className="w-full h-44 sm:h-48 object-cover transition-transform duration-500 group-hover/vid:scale-105" />
    );
  }
  return <PlaylistThumb group={group} />;
}

function AiMlVideosPage() {
  const { wishlistIds, addToWishlist, removeFromWishlist } = useWishlist();
  return (
    <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-12 md:py-10 max-w-7xl mx-auto">
      <Button asChild variant="ghost" size="sm" className="mb-6">
        <Link to="/track/$slug" params={{ slug: "ai-ml" }}>
          <ArrowLeftIcon className="h-4 w-4 mr-1" /> Back to AI & ML Track
        </Link>
      </Button>

      <section className="mb-10">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent" />
          <div className="absolute inset-0 bg-[url('/tracks/ai-ml-sections/video-courses.png')] bg-cover bg-center opacity-[0.07]" />
          <div className="relative z-10 p-6 sm:p-8 md:p-10">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-[10px] font-semibold tracking-wider">VIDEO COURSES</Badge>
              <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-[10px] font-semibold tracking-wider">YOUTUBE</Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3">AI & ML <span className="text-gradient">Video Full Course</span></h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mb-6">Complete video lectures for AI & ML — Machine Learning, Deep Learning, NLP, LLMs, Generative AI, LangChain, RAG and MLOps with hands-on projects.</p>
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
                        <Badge className="bg-black/70 backdrop-blur-sm text-white border-0 text-[10px] font-medium">YouTube</Badge>
                      </div>
                      <div className="absolute top-2 right-2">
                        {video.isPlaylist ? (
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
                        <YoutubeIcon className="h-3 w-3 text-red-400" />
                        <span>{video.isPlaylist ? "Open Playlist" : "Watch Video"}</span>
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
