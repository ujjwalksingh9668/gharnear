import { useState, useEffect } from "react";

const HERO_MESSAGES = [
  { main: "Find  Verified Student", highlight: "Rooms  Near  You" },
  { main: "Discover  Affordable", highlight: "Housing  for  Students" },
  { main: "Connect  with Trusted", highlight: "Room  Owners" },
  { main: "Your  Perfect  Room  is", highlight: "Just  a  Click Away" },
  { main: "Safe  &  Verified", highlight: "Student  Accommodation" },
];

function AnimatedWord({ word, delay }) {
  return (
    <span
      style={{
        animation: `fadeInUp 0.5s ease-out ${delay}s backwards`,
        display: "inline-block",
        marginRight: "0.25em",
      }}
    >
      {word}
    </span>
  );
}

export default function Hero({ query, setQuery, locations, onSearch }) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % HERO_MESSAGES.length);
    }, 4000); // Change message every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const currentMessage = HERO_MESSAGES[messageIndex];
  const mainWords = currentMessage.main.trim().split(/\s+/);
  const highlightWords = currentMessage.highlight.trim().split(/\s+/);

  const filtered =
    query.length === 0
      ? []
      : locations.filter((item) =>
          item.toLowerCase().includes(query.toLowerCase())
        );

  return (
    <section className="relative w-full pt-32 pb-40 page-enter">
      <div className="max-w-3xl mx-auto px-4 text-center">

        <h1 className="hero-heading text-4xl md:text-6xl font-extrabold mb-6 min-h-[180px] flex items-center justify-center">
          <div className="transition-opacity duration-300">
            <div className="leading-tight">
              {mainWords.map((word, idx) => (
                <AnimatedWord key={`main-${messageIndex}-${idx}`} word={word} delay={idx * 0.08} />
              ))}
              <br />
              <span className="text-[#6C63FF] block">
                {highlightWords.map((word, idx) => (
                  <AnimatedWord 
                    key={`highlight-${messageIndex}-${idx}`} 
                    word={word} 
                    delay={(mainWords.length + idx) * 0.08} 
                  />
                ))}
              </span>
            </div>
          </div>
        </h1>

        {/* SEARCH BOX */}
        <div className="relative bg-white rounded-2xl shadow flex animate-fade-in-up">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            placeholder="Search colleges or areas in Bhubaneswar"
            className="input-focus flex-1 px-6 py-4 outline-none rounded-l-2xl"
          />

          <button
            type="button"
            onClick={() => onSearch()}
            className="btn-primary bg-[#6C63FF] hover:bg-[#5a52d5] text-white px-6 rounded-r-2xl font-semibold transition-all duration-300"
          >
            Search
          </button>

          {/* SUGGESTIONS */}
          {showSuggestions && filtered.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-white border rounded-xl mt-1 shadow z-10 max-h-64 overflow-auto animate-scaleIn">
              {filtered.map((item, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setQuery(item);
                    setShowSuggestions(false);
                    onSearch(item);
                  }}
                  className="px-5 py-3 hover:bg-gray-100 hover:text-[#6C63FF] cursor-pointer text-left transition-all duration-200"
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="text-sm text-gray-500 mt-4 animate-fade-in">
          Try: KIIT University, Patia, Utkal University, Jaydev Vihar
        </p>

      </div>
    </section>
  );
}
