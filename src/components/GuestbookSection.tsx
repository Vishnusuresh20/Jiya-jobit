import React, { useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Heart, WandSparkles } from "lucide-react";
import { weddingData } from "../data/weddingData";

interface GuestWish {
  id: string;
  name: string;
  wishes: string;
  createdAt: string;
}

const GUESTBOOK_STORAGE_KEY = "jiya-jobit-guestbook-v1";

const SUGGESTED_WISHES = [
  `Wishing ${weddingData.couple.brideShort} & ${weddingData.couple.groomShort} a lifetime of love, joy, and God's abundant blessings together!`,
  `Congratulations ${weddingData.couple.groomShort} & ${weddingData.couple.brideShort}! May Christ always be the center of your home and marriage.`,
  `So happy to celebrate your special day! Wishing you endless happiness and grace as you begin forever together.`,
  `May your love grow deeper with every passing year. Heartfelt prayers and blessings to ${weddingData.couple.brideShort} & ${weddingData.couple.groomShort}!`,
];

export const GuestbookCard: React.FC = () => {
  const headingId = useId();
  const nameId = useId();
  const wishesId = useId();
  const nameErrorId = useId();
  const wishesErrorId = useId();

  const nameInputRef = useRef<HTMLInputElement>(null);
  const wishesInputRef = useRef<HTMLTextAreaElement>(null);

  const [name, setName] = useState("");
  const [wishes, setWishes] = useState("");
  const [suggestionIdx, setSuggestionIdx] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");
  const [errors, setErrors] = useState<{ name?: string; wishes?: string }>({});

  const [entries, setEntries] = useState<GuestWish[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = window.localStorage.getItem(GUESTBOOK_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as GuestWish[]) : [];
    } catch {
      return [];
    }
  });

  const handleInsertWishSuggestion = () => {
    const nextWish = SUGGESTED_WISHES[suggestionIdx % SUGGESTED_WISHES.length];
    setWishes(nextWish);
    setSuggestionIdx((prev) => prev + 1);
    setErrors((prev) => ({ ...prev, wishes: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedWishes = wishes.trim();

    const nextErrors: { name?: string; wishes?: string } = {};
    if (!trimmedName) {
      nextErrors.name = "Please enter your name.";
    }
    if (!trimmedWishes) {
      nextErrors.wishes = "Please enter your wishes for the couple.";
    }

    if (nextErrors.name || nextErrors.wishes) {
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else {
        wishesInputRef.current?.focus();
      }
      return;
    }

    const newEntry: GuestWish = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      wishes: trimmedWishes,
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    try {
      window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(updatedEntries));
    } catch {
      // Ignore storage quota errors
    }

    const whatsappText = [
      `*Wedding Wishes for ${weddingData.couple.brideShort} & ${weddingData.couple.groomShort}* \u{1F90D}`,
      "",
      `*From:* ${trimmedName}`,
      "",
      `\u{1F48C} *Wishes:* ${trimmedWishes} \u{1F90D}\u{1F389}`,
    ].join("\n");
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${weddingData.whatsappNumber}&text=${encodeURIComponent(whatsappText)}`;

    setName("");
    setWishes("");
    setErrors({});
    setLastWhatsappUrl(whatsappUrl);
    setStatusMessage(`Thank you, ${trimmedName}! Opening WhatsApp to send your wishes.`);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.1 }}
      aria-labelledby={headingId}
      className="paper-card rounded-2xl border border-[#C5A059]/40 p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col justify-between text-left h-full"
    >
      <div className="absolute inset-3 border border-[#C5A059]/25 rounded-xl pointer-events-none" />

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <div className="text-center mb-6">
            <p className="text-xs tracking-[0.3em] text-[#C5A059] font-medium uppercase mb-2">
              Blessings &amp; Notes
            </p>
            <h2
              id={headingId}
              className="font-serif text-2xl sm:text-3xl text-[#3A2E2B] font-semibold tracking-wide uppercase"
            >
              GUESTBOOK
            </h2>
            <div className="w-14 h-[1px] bg-[#C5A059] mx-auto mt-3" />
          </div>

          <form aria-labelledby={headingId} onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor={nameId} className="visually-hidden">
                Your Name
              </label>
              <input
                ref={nameInputRef}
                id={nameId}
                name="guestName"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  if (statusMessage) {
                    setStatusMessage("");
                    setLastWhatsappUrl("");
                  }
                }}
                onBlur={(e) => {
                  if (e.target.value !== "" && !e.target.value.trim()) {
                    setErrors((prev) => ({ ...prev, name: "Please enter your name." }));
                  }
                }}
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby={errors.name ? nameErrorId : undefined}
                placeholder="Enter your name*"
                className={`wedding-input w-full rounded-xl border px-4 py-3 text-base bg-white text-[#3A2E2B] placeholder:text-[#5C534E]/70 min-h-[48px] ${
                  errors.name ? "user-invalid-fallback border-[#b42318]" : "border-[#3A2E2B]/30"
                }`}
              />
              {errors.name && (
                <p id={nameErrorId} className="mt-1 text-xs text-[#b42318]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={wishesId} className="visually-hidden">
                Your Wishes
              </label>
              <textarea
                ref={wishesInputRef}
                id={wishesId}
                name="guestWishes"
                required
                rows={4}
                value={wishes}
                onChange={(e) => {
                  setWishes(e.target.value);
                  if (errors.wishes) setErrors((prev) => ({ ...prev, wishes: undefined }));
                  if (statusMessage) {
                    setStatusMessage("");
                    setLastWhatsappUrl("");
                  }
                }}
                onBlur={(e) => {
                  if (e.target.value !== "" && !e.target.value.trim()) {
                    setErrors((prev) => ({
                      ...prev,
                      wishes: "Please enter your wishes for the couple.",
                    }));
                  }
                }}
                aria-invalid={errors.wishes ? "true" : "false"}
                aria-describedby={errors.wishes ? wishesErrorId : undefined}
                placeholder="Enter your wishes*"
                className={`wedding-input w-full rounded-xl border px-4 py-3 text-base bg-white text-[#3A2E2B] placeholder:text-[#5C534E]/70 min-h-[120px] resize-y ${
                  errors.wishes ? "user-invalid-fallback border-[#b42318]" : "border-[#3A2E2B]/30"
                }`}
              />
              {errors.wishes && (
                <p id={wishesErrorId} className="mt-1 text-xs text-[#b42318]">
                  {errors.wishes}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={handleInsertWishSuggestion}
                title="Insert a suggested wedding wish"
                aria-label="Insert a suggested wedding wish"
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#FAF7F2] border border-[#C5A059]/40 text-[#3A2E2B] hover:bg-[#C5A059] hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <WandSparkles className="w-5 h-5" />
              </button>

              <button
                type="submit"
                className="inline-flex items-center justify-center px-7 py-3 rounded-xl bg-[#3A2E2B] text-[#FAF7F2] font-medium text-xs sm:text-sm tracking-[0.18em] uppercase shadow-md hover:bg-[#C5A059] hover:text-white active:scale-[0.99] transition-all duration-300 cursor-pointer min-h-[48px]"
              >
                Send Wishes
              </button>
            </div>

            {statusMessage && (
              <div role="status" className="text-xs sm:text-sm text-[#5C534E] font-serif italic text-center pt-1 space-y-1">
                <p>{statusMessage}</p>
                {lastWhatsappUrl && (
                  <a
                    href={lastWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 not-italic font-sans text-xs font-medium text-[#3A2E2B] underline underline-offset-4 decoration-[#C5A059] hover:text-[#C5A059] transition-colors"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#C5A059]" />
                  </a>
                )}
              </div>
            )}
          </form>
        </div>

        {/* Wishes List */}
        <div className="mt-6 pt-5 border-t border-[#C5A059]/25">
          {entries.length === 0 ? (
            <p className="text-center font-serif italic text-base text-[#5C534E]">
              No wishes yet. Be the first!
            </p>
          ) : (
            <ul className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="rounded-xl bg-[#FAF7F2] border border-[#C5A059]/25 p-4 text-left"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 font-serif text-base font-semibold text-[#3A2E2B]">
                      <Heart className="w-3.5 h-3.5 text-[#C5A059] fill-[#C5A059]" />
                      {entry.name}
                    </span>
                    <span className="text-[11px] text-[#5C534E]/80">{entry.createdAt}</span>
                  </div>
                  <p className="text-sm text-[#5C534E] leading-relaxed">{entry.wishes}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
};
