import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import heroImg from "@/assets/hero-jain.jpg";

export const Route = createFileRoute("/")({
  component: Landing,
});

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "Explain Anekantavada in simple terms",
  "Who was Acharya Kundkund?",
  "Digambar vs Shwetambar view on moksha",
  "What is celebrated during Paryushan?",
];

type ExploreContent = {
  title: string;
  intro: string;
  sections: { heading: string; items: { name: string; note?: string }[] }[];
};

const EXPLORE: Record<string, ExploreContent> = {
  "24 Tirthankaras": {
    title: "24 Tirthankaras",
    intro: "The 24 Jinas of the current time-cycle, each with their symbol (lanchan) and place of nirvana.",
    sections: [
      {
        heading: "The Tirthankaras",
        items: [
          { name: "1. Rishabhanatha (Adinath)", note: "Bull · Ashtapada" },
          { name: "2. Ajitanatha", note: "Elephant · Sammed Shikhar" },
          { name: "3. Sambhavanatha", note: "Horse · Sammed Shikhar" },
          { name: "4. Abhinandananatha", note: "Monkey · Sammed Shikhar" },
          { name: "5. Sumatinatha", note: "Curlew · Sammed Shikhar" },
          { name: "6. Padmaprabha", note: "Red lotus · Sammed Shikhar" },
          { name: "7. Suparshvanatha", note: "Swastika · Sammed Shikhar" },
          { name: "8. Chandraprabha", note: "Crescent moon · Sammed Shikhar" },
          { name: "9. Pushpadanta (Suvidhinatha)", note: "Crocodile · Sammed Shikhar" },
          { name: "10. Sheetalanatha", note: "Kalpavriksha · Sammed Shikhar" },
          { name: "11. Shreyansanatha", note: "Rhinoceros · Sammed Shikhar" },
          { name: "12. Vasupujya", note: "Buffalo · Champapuri" },
          { name: "13. Vimalanatha", note: "Boar · Sammed Shikhar" },
          { name: "14. Anantanatha", note: "Falcon · Sammed Shikhar" },
          { name: "15. Dharmanatha", note: "Vajra · Sammed Shikhar" },
          { name: "16. Shantinatha", note: "Deer · Sammed Shikhar" },
          { name: "17. Kunthunatha", note: "Goat · Sammed Shikhar" },
          { name: "18. Aranatha", note: "Fish · Sammed Shikhar" },
          { name: "19. Mallinatha", note: "Kalash · Sammed Shikhar" },
          { name: "20. Munisuvrata", note: "Tortoise · Sammed Shikhar" },
          { name: "21. Naminatha", note: "Blue lotus · Sammed Shikhar" },
          { name: "22. Neminatha", note: "Conch · Girnar" },
          { name: "23. Parshvanatha", note: "Serpent · Sammed Shikhar" },
          { name: "24. Mahavira (Vardhamana)", note: "Lion · Pavapuri" },
        ],
      },
    ],
  },
  "Scriptures": {
    title: "Jain Scriptures",
    intro: "A brief map of the canonical and post-canonical literature revered across Jain traditions.",
    sections: [
      {
        heading: "Digambar tradition",
        items: [
          { name: "Shatkhandagama", note: "By Acharya Pushpadanta & Bhutabali" },
          { name: "Kasayapahuda", note: "By Acharya Gunadhara" },
          { name: "Samayasara", note: "Acharya Kundkund — supreme text on the Self" },
          { name: "Pravachanasara · Niyamasara · Panchastikaya", note: "Acharya Kundkund" },
          { name: "Ratnakaranda Shravakachara", note: "Acharya Samantabhadra" },
        ],
      },
      {
        heading: "Shwetambar tradition",
        items: [
          { name: "11 Angas + 12 Upangas", note: "Agama canon" },
          { name: "Kalpasutra", note: "Bhadrabahu" },
          { name: "Uttaradhyayana Sutra" },
          { name: "Acaranga Sutra" },
        ],
      },
      {
        heading: "Common to all",
        items: [
          { name: "Tattvartha Sutra", note: "Acharya Umaswami — accepted by every sect" },
          { name: "Bhaktamar Stotra", note: "Acharya Manatunga" },
          { name: "Kalyan Mandir Stotra", note: "Acharya Siddhasena Divakara" },
        ],
      },
    ],
  },
  "Philosophy": {
    title: "Jain Philosophy",
    intro: "Core metaphysical framework — the same across traditions with minor doctrinal shades.",
    sections: [
      {
        heading: "Six Dravyas (Substances)",
        items: [
          { name: "Jiva", note: "Soul / consciousness" },
          { name: "Ajiva", note: "Non-soul" },
          { name: "Dharma", note: "Medium of motion" },
          { name: "Adharma", note: "Medium of rest" },
          { name: "Akasha", note: "Space" },
          { name: "Kala", note: "Time" },
        ],
      },
      {
        heading: "Seven Tattvas",
        items: [
          { name: "Jiva · Ajiva · Asrava · Bandha · Samvara · Nirjara · Moksha" },
        ],
      },
      {
        heading: "Ratnatraya (Three Jewels)",
        items: [
          { name: "Samyak Darshana", note: "Right faith" },
          { name: "Samyak Jnana", note: "Right knowledge" },
          { name: "Samyak Charitra", note: "Right conduct" },
        ],
      },
      {
        heading: "Anekantavada & Syadvada",
        items: [
          { name: "Anekantavada", note: "Reality is many-sided" },
          { name: "Syadvada", note: "Sevenfold conditional predication" },
        ],
      },
    ],
  },
  "Acharyas & Sadhus": {
    title: "Acharyas & Sadhus",
    intro: "Selected great teachers across eras. Every sect has produced revered acharyas — this is a starting map.",
    sections: [
      {
        heading: "Ancient",
        items: [
          { name: "Acharya Bhadrabahu" },
          { name: "Acharya Kundkund" },
          { name: "Acharya Umaswami" },
          { name: "Acharya Samantabhadra" },
          { name: "Acharya Siddhasena Divakara" },
          { name: "Acharya Haribhadra Suri" },
        ],
      },
      {
        heading: "Medieval & Modern",
        items: [
          { name: "Acharya Hemchandra" },
          { name: "Acharya Hiravijaya Suri" },
          { name: "Shrimad Rajchandra" },
          { name: "Acharya Vidyasagar" },
          { name: "Acharya Mahapragya" },
          { name: "Acharya Tulsi" },
        ],
      },
    ],
  },
  "Temples & Tirths": {
    title: "Temples & Tirths",
    intro: "Major Jain pilgrimage centres in India. Facilities such as dharamshala and bhojanshala are generally available.",
    sections: [
      {
        heading: "Sacred Kshetras",
        items: [
          { name: "Shri Sammed Shikharji", note: "Jharkhand — where 20 Tirthankaras attained nirvana" },
          { name: "Shri Shatrunjaya (Palitana)", note: "Gujarat — thousands of temples on a sacred hill" },
          { name: "Shri Girnarji", note: "Gujarat — nirvana kshetra of Neminatha" },
          { name: "Shri Pavapuri", note: "Bihar — nirvana kshetra of Mahavir" },
          { name: "Shri Champapuri", note: "Bihar — Vasupujya nirvana" },
          { name: "Shravanabelagola", note: "Karnataka — Bahubali monolith" },
          { name: "Ranakpur", note: "Rajasthan — Chaumukha temple" },
          { name: "Dilwara Temples, Mt. Abu", note: "Rajasthan — marble craftsmanship" },
        ],
      },
    ],
  },
  "Festivals & Panchang": {
    title: "Festivals & Panchang",
    intro: "Key observances in the Jain calendar. Dates follow the lunar Panchang and vary annually.",
    sections: [
      {
        heading: "Major festivals",
        items: [
          { name: "Paryushan Parva", note: "8 days (Shwetambar) — introspection, fasting, Kalpasutra" },
          { name: "Das Lakshan Parva", note: "10 days (Digambar) — ten supreme virtues of dharma" },
          { name: "Mahavir Jayanti", note: "Chaitra Shukla 13 — birth of Bhagwan Mahavir" },
          { name: "Kshamavani (Samvatsari)", note: "Universal forgiveness — Micchāmi Dukkaḍaṃ" },
          { name: "Diwali", note: "Nirvana of Bhagwan Mahavir at Pavapuri" },
          { name: "Ayambil Oli", note: "9-day austerity twice a year" },
          { name: "Akshaya Tritiya", note: "Rishabhdev's first parana" },
        ],
      },
    ],
  },
  "Daily Bhakti": {
    title: "Daily Bhakti — Stavan & Mantra",
    intro: "A short daily practice honoured across every Jain tradition. Recite with a calm mind and gentle voice.",
    sections: [
      {
        heading: "🙏 Namokar Mahamantra",
        items: [
          { name: "णमो अरिहंताणं", note: "Salutations to the Arihants" },
          { name: "णमो सिद्धाणं", note: "Salutations to the Siddhas" },
          { name: "णमो आयरियाणं", note: "Salutations to the Acharyas" },
          { name: "णमो उवज्झायाणं", note: "Salutations to the Upadhyayas" },
          { name: "णमो लोए सव्व साहूणं", note: "Salutations to all Sadhus" },
          { name: "एसो पंच णमोक्कारो, सव्व पावप्पणासणो", note: "This fivefold salutation destroys all sins" },
          { name: "मंगलाणं च सव्वेसिं, पढमं हवइ मंगलं", note: "And of all auspicious things, it is the foremost" },
        ],
      },
      {
        heading: "🕉 Chattari Mangalam",
        items: [
          { name: "चत्तारि मंगलं — अरिहंता मंगलं, सिद्धा मंगलं, साहू मंगलं, केवलिपण्णत्तो धम्मो मंगलं" },
          { name: "चत्तारि लोगुत्तमा — अरिहंता लोगुत्तमा, सिद्धा लोगुत्तमा, साहू लोगुत्तमा, केवलिपण्णत्तो धम्मो लोगुत्तमो" },
          { name: "चत्तारि सरणं पवज्जामि — अरिहंते सरणं पवज्जामि, सिद्धे सरणं पवज्जामि, साहू सरणं पवज्जामि, केवलिपण्णत्तं धम्मं सरणं पवज्जामि" },
        ],
      },
      {
        heading: "🌸 Bhaktamar Stotra — Opening verse",
        items: [
          { name: "भक्तामर-प्रणत-मौलि-मणि-प्रभाणा-मुद्योतकं दलित-पाप-तमो-वितानम् ।" },
          { name: "सम्यक् प्रणम्य जिन-पाद-युगं युगादा-वालम्बनं भव-जले पततां जनानाम् ॥" },
          { name: "— Acharya Manatunga" },
        ],
      },
      {
        heading: "🎶 Popular stavans to explore",
        items: [
          { name: "Meri Bhavna", note: "Pt. Jugal Kishore Mukhtar" },
          { name: "Chalo Chalo Sammed Shikhar" },
          { name: "Adinath Tera Naam" },
          { name: "Mahavir Vandana" },
        ],
      },
    ],
  },
  "Kids Learning": {
    title: "Kids Learning",
    intro: "Simple stories, values and quiz ideas for young Jains.",
    sections: [
      {
        heading: "📖 Story ideas",
        items: [
          { name: "Bhagwan Mahavir and the snake Chandkaushik", note: "Ahimsa — love conquers anger" },
          { name: "Bahubali & Bharat", note: "Ego is the last barrier to moksha" },
          { name: "Chandanbala", note: "Patience and purity" },
          { name: "Shalibhadra", note: "Detachment from wealth" },
        ],
      },
      {
        heading: "🌱 5 Mahavratas (kid-friendly)",
        items: [
          { name: "Ahimsa", note: "Do not hurt any living being" },
          { name: "Satya", note: "Always speak the truth" },
          { name: "Asteya", note: "Do not take what is not given" },
          { name: "Brahmacharya", note: "Live a pure life" },
          { name: "Aparigraha", note: "Do not be greedy" },
        ],
      },
      {
        heading: "🧠 Quick quiz",
        items: [
          { name: "Q. How many Tirthankaras are there?", note: "A. 24" },
          { name: "Q. Symbol of Mahavir Swami?", note: "A. Lion" },
          { name: "Q. Which festival is for forgiveness?", note: "A. Kshamavani" },
        ],
      },
    ],
  },
  "Dictionary & Library": {
    title: "Dictionary & Library",
    intro: "A quick glossary of essential Jain terms. A full library is being curated.",
    sections: [
      {
        heading: "Key terms",
        items: [
          { name: "Jina", note: "Conqueror — one who has won over inner passions" },
          { name: "Tirthankara", note: "A Jina who re-establishes the fourfold sangha" },
          { name: "Kevala Jnana", note: "Omniscience — infinite knowledge" },
          { name: "Moksha", note: "Liberation of the soul" },
          { name: "Karma", note: "Subtle matter that binds the soul" },
          { name: "Samyak Darshana", note: "Right faith / right worldview" },
          { name: "Gunasthana", note: "14 stages of spiritual progress" },
          { name: "Leshya", note: "Colour / mood of the soul" },
          { name: "Sallekhana", note: "Voluntary, peaceful spiritual death" },
          { name: "Sangha", note: "Fourfold community: sadhu, sadhvi, shravak, shravika" },
        ],
      },
    ],
  },
};

const FEATURES = Object.keys(EXPLORE).map((title) => ({
  title,
  body:
    {
      "24 Tirthankaras": "Life, symbols and iconography — from Adinath to Mahavir.",
      "Scriptures": "Agamas, Shatkhandagama, Samayasara, Tattvartha Sutra, Bhaktamar & more.",
      "Philosophy": "Six Dravyas, Seven Tattvas, Ratnatraya, Karma, Anekantavada, Syadvada.",
      "Acharyas & Sadhus": "Great teachers — ancient, medieval and modern — across every sect.",
      "Temples & Tirths": "Sammed Shikharji, Palitana, Girnar, Shravanabelagola and more.",
      "Festivals & Panchang": "Paryushan, Das Lakshan, Mahavir Jayanti, Kshamavani, Diwali.",
      "Daily Bhakti": "Namokar Mahamantra, Bhaktamar Stotra, stavans — with meaning.",
      "Kids Learning": "Stories, values and quizzes for young Jains.",
      "Dictionary & Library": "Every Jain term explained simply — a growing library.",
    }[title] ?? "",
}));

const SECTS = ["Digambar", "Shwetambar Murtipujak", "Sthanakvasi", "Terapanth", "Yapaniya"];
const TRADITIONS = ["Digambar", "Shwetambar Murtipujak", "Sthanakvasi", "Terapanth", "Other / Not sure"];
const INTERESTS = ["Philosophy", "Scriptures", "Bhakti / Stavans", "Temples & Tirths", "Festivals", "Kids Learning", "Volunteering"];

function Landing() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [openFeature, setOpenFeature] = useState<string | null>(null);

  // Registration
  const [reg, setReg] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    tradition: "",
    interests: [] as string[],
    consent: false,
  });
  const [regSubmitting, setRegSubmitting] = useState(false);

  function toggleInterest(i: string) {
    setReg((r) => ({
      ...r,
      interests: r.interests.includes(i) ? r.interests.filter((x) => x !== i) : [...r.interests, i],
    }));
  }

  async function submitRegistration(e: FormEvent) {
    e.preventDefault();
    if (!reg.name.trim() || !reg.email.trim()) {
      toast.error("Please enter your name and email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reg.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!reg.consent) {
      toast.error("Please accept the privacy consent to register.");
      return;
    }
    setRegSubmitting(true);
    try {
      const existing = JSON.parse(localStorage.getItem("jainone_registrations") || "[]");
      existing.push({ ...reg, at: new Date().toISOString() });
      localStorage.setItem("jainone_registrations", JSON.stringify(existing));
      await new Promise((r) => setTimeout(r, 400));
      toast.success(`🙏 Welcome, ${reg.name.split(" ")[0]}! Your registration is received.`);
      setReg({ name: "", email: "", phone: "", city: "", tradition: "", interests: [], consent: false });
    } finally {
      setRegSubmitting(false);
    }
  }

  async function ask(text: string) {
    if (!text.trim() || loading) return;
    const next = [...messages, { role: "user" as const, content: text.trim() }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: text.trim(), history: messages }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages([...next, { role: "assistant", content: `⚠️ ${data.error ?? "Something went wrong."}` }]);
      } else {
        setMessages([...next, { role: "assistant", content: data.text }]);
      }
    } catch {
      setMessages([...next, { role: "assistant", content: "⚠️ Network error. Please try again." }]);
    } finally {
      setLoading(false);
      setTimeout(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }), 50);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  const openContent = openFeature ? EXPLORE[openFeature] : null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/60">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-warm text-primary-foreground font-serif text-lg shadow-soft">ॐ</span>
            <span className="font-serif text-xl font-semibold tracking-tight">Jain One <span className="text-gradient-warm">AI</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition">Explore</a>
            <a href="#traditions" className="hover:text-foreground transition">Traditions</a>
            <a href="#ask" className="hover:text-foreground transition">Ask</a>
            <a href="#register" className="hover:text-foreground transition">Register</a>
          </nav>
          <a href="#register" className="inline-flex items-center rounded-full bg-gradient-warm px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft hover:opacity-95 transition">
            Register
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-parchment px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Neutral · Respectful · Accurate
            </span>
            <h1 className="mt-6 font-serif text-5xl md:text-6xl leading-[1.05] font-semibold">
              The world's most comprehensive <span className="text-gradient-warm">AI for Jain Dharma</span>.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              From the teachings of the 24 Tirthankaras to daily bhakti — Jain One AI preserves, explains and organises authentic Jain knowledge for scholars, sadhus, students and devotees alike.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#ask" className="inline-flex items-center rounded-full bg-gradient-warm px-6 py-3 text-sm font-medium text-primary-foreground shadow-warm hover:opacity-95 transition">
                Ask Jain One AI
              </a>
              <a href="#features" className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3 text-sm font-medium hover:bg-secondary transition">
                Explore knowledge
              </a>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">Serving Digambar, Shwetambar Murtipujak, Sthanakvasi, Terapanth & all Jain traditions equally.</p>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 bg-gradient-warm opacity-10 blur-3xl rounded-full" />
            <img
              src={heroImg}
              alt="Jain temple with lotus at sunrise"
              width={1536}
              height={1024}
              className="relative rounded-3xl shadow-warm border border-border object-cover"
            />
          </div>
        </div>
      </section>

      {/* Ask */}
      <section id="ask" className="border-y border-border bg-gradient-parchment">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold">Ask anything about Jain Dharma</h2>
            <p className="mt-4 text-muted-foreground">Philosophy, scriptures, tirths, festivals, bhakti — with sect-wise views when traditions differ.</p>
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-card shadow-warm overflow-hidden">
            <div ref={scrollRef} className="max-h-[420px] overflow-y-auto p-6 space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-sm text-muted-foreground mb-4">Try a question:</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => ask(s)}
                        className="rounded-full border border-border bg-background px-4 py-2 text-sm hover:bg-secondary hover:border-primary/40 transition"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={
                      m.role === "user"
                        ? "max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-warm px-4 py-3 text-sm text-primary-foreground shadow-soft"
                        : "max-w-[85%] rounded-2xl rounded-bl-sm bg-parchment border border-border px-4 py-3 text-sm"
                    }
                  >
                    {m.role === "assistant" ? (
                      <div className="prose prose-sm max-w-none prose-headings:font-serif prose-headings:mt-3 prose-headings:mb-2 prose-p:my-2 prose-li:my-0.5">
                        <ReactMarkdown>{m.content}</ReactMarkdown>
                      </div>
                    ) : (
                      m.content
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm bg-parchment border border-border px-4 py-3 text-sm text-muted-foreground">
                    <span className="inline-flex gap-1">
                      <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                  </div>
                </div>
              )}
            </div>
            <form onSubmit={onSubmit} className="flex gap-2 border-t border-border bg-background/70 p-4">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. Explain the Seven Tattvas…"
                disabled={loading}
                className="flex-1 rounded-full border border-border bg-card px-5 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="rounded-full bg-gradient-warm px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft hover:opacity-95 transition disabled:opacity-50"
              >
                Ask
              </button>
            </form>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Jain One AI can make mistakes. Verify critical facts with a qualified guru or authentic scripture.
          </p>
        </div>
      </section>

      {/* Features (clickable) */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-primary">Explore</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold">One home for the entire Jain tradition.</h2>
          <p className="mt-4 text-muted-foreground">Tap any card to explore — from Tirthankaras and scriptures to daily bhakti and kids' learning.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <button
              key={f.title}
              onClick={() => setOpenFeature(f.title)}
              className="group relative text-left rounded-2xl border border-border bg-card p-7 shadow-soft hover:shadow-warm hover:-translate-y-1 hover:border-primary/40 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-warm text-primary-foreground font-serif shadow-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xs uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition">Open →</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.body}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Traditions */}
      <section id="traditions" className="bg-gradient-parchment border-y border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid md:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-sm uppercase tracking-widest text-primary">Every tradition, equally</p>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold">Neutral by design.</h2>
              <p className="mt-4 text-muted-foreground max-w-lg">
                When traditions differ, Jain One AI presents each view side-by-side — never promoting one sect over another.
              </p>
              <ul className="mt-8 space-y-3">
                {SECTS.map((s) => (
                  <li key={s} className="flex items-center gap-3 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span className="font-medium">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-border bg-card p-8 shadow-warm">
              <p className="font-serif text-lg leading-relaxed text-foreground/90">
                "अहिंसा परमो धर्मः — Ahimsa is the highest dharma."
              </p>
              <p className="mt-3 text-sm text-muted-foreground">A shared foundation across every Jain tradition — thought, word and action.</p>
              <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                {[
                  { k: "24", v: "Tirthankaras" },
                  { k: "7", v: "Tattvas" },
                  { k: "5", v: "Mahavratas" },
                ].map((s) => (
                  <div key={s.v} className="rounded-xl border border-border bg-parchment py-4">
                    <div className="font-serif text-3xl text-gradient-warm font-semibold">{s.k}</div>
                    <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration */}
      <section id="register" className="mx-auto max-w-4xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-primary">Join the sangha</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold">Register with Jain One AI</h2>
          <p className="mt-4 text-muted-foreground">
            Create your free profile to save your questions, receive festival reminders, and contribute to the growing Jain knowledge base.
          </p>
        </div>

        <form
          onSubmit={submitRegistration}
          className="mt-12 rounded-3xl border border-border bg-card shadow-warm p-6 md:p-10 space-y-6"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <Field label="Full name *">
              <input
                value={reg.name}
                onChange={(e) => setReg({ ...reg, name: e.target.value })}
                placeholder="e.g. Rahul Jain"
                className="input-base"
                required
                maxLength={80}
              />
            </Field>
            <Field label="Email *">
              <input
                type="email"
                value={reg.email}
                onChange={(e) => setReg({ ...reg, email: e.target.value })}
                placeholder="you@example.com"
                className="input-base"
                required
                maxLength={120}
              />
            </Field>
            <Field label="Phone (optional)">
              <input
                type="tel"
                value={reg.phone}
                onChange={(e) => setReg({ ...reg, phone: e.target.value })}
                placeholder="+91 90000 00000"
                className="input-base"
                maxLength={20}
              />
            </Field>
            <Field label="City">
              <input
                value={reg.city}
                onChange={(e) => setReg({ ...reg, city: e.target.value })}
                placeholder="e.g. Indore"
                className="input-base"
                maxLength={80}
              />
            </Field>
          </div>

          <Field label="Which tradition do you follow?">
            <div className="flex flex-wrap gap-2">
              {TRADITIONS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setReg({ ...reg, tradition: t })}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    reg.tradition === t
                      ? "border-primary bg-gradient-warm text-primary-foreground"
                      : "border-border bg-background hover:bg-secondary"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Your interests">
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((i) => {
                const on = reg.interests.includes(i);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggleInterest(i)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      on
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background hover:bg-secondary"
                    }`}
                  >
                    {on ? "✓ " : ""}{i}
                  </button>
                );
              })}
            </div>
          </Field>

          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={reg.consent}
              onChange={(e) => setReg({ ...reg, consent: e.target.checked })}
              className="mt-1 h-4 w-4 rounded border-border accent-[color:var(--primary)]"
            />
            <span>
              I consent to Jain One AI storing my details securely, and understand my personal information will never be shared without my permission.
            </span>
          </label>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">🙏 Micchāmi Dukkaḍaṃ — welcome to the family.</p>
            <button
              type="submit"
              disabled={regSubmitting}
              className="inline-flex items-center rounded-full bg-gradient-warm px-8 py-3 text-sm font-semibold text-primary-foreground shadow-warm hover:opacity-95 transition disabled:opacity-60"
            >
              {regSubmitting ? "Registering…" : "Register now"}
            </button>
          </div>
        </form>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Jain One AI — Preserving Jain Dharma with reverence.</p>
          <p className="font-serif italic">Micchāmi Dukkaḍaṃ</p>
        </div>
      </footer>

      {/* Explore dialog */}
      <Dialog open={!!openFeature} onOpenChange={(o) => !o && setOpenFeature(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {openContent && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-3xl">{openContent.title}</DialogTitle>
                <DialogDescription>{openContent.intro}</DialogDescription>
              </DialogHeader>
              <div className="mt-4 space-y-6">
                {openContent.sections.map((s) => (
                  <div key={s.heading}>
                    <h4 className="font-serif text-lg font-semibold text-foreground mb-3">{s.heading}</h4>
                    <ul className="space-y-2">
                      {s.items.map((it) => (
                        <li key={it.name} className="rounded-xl border border-border bg-parchment/60 px-4 py-3 text-sm">
                          <div className="font-medium text-foreground">{it.name}</div>
                          {it.note && <div className="mt-0.5 text-xs text-muted-foreground">{it.note}</div>}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="pt-2 border-t border-border">
                  <button
                    onClick={() => {
                      const q = `Tell me more about "${openContent.title}" in Jain Dharma.`;
                      setOpenFeature(null);
                      setTimeout(() => {
                        document.getElementById("ask")?.scrollIntoView({ behavior: "smooth" });
                        ask(q);
                      }, 200);
                    }}
                    className="inline-flex items-center rounded-full bg-gradient-warm px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft hover:opacity-95 transition"
                  >
                    Ask Jain One AI about this →
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <style>{`
        .input-base {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid var(--border);
          background: var(--background);
          padding: 0.65rem 0.9rem;
          font-size: 0.9rem;
          outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .input-base:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px color-mix(in oklab, var(--primary) 20%, transparent);
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}
