import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WhyChoose from "../components/WhyChoose";
import OwnerCTA from "../components/OwnerCTA";
import Footer from "../components/Footer";

const BHUBANESWAR_LOCATIONS = [
  "Bhubaneswar",
  "KIIT University",
  "KIIT Square",
  "Utkal University",
  "Ravenshaw University",
  "ITER College",
  "SOA University",
  "Khandagiri",
  "Patia",
  "Jaydev Vihar",
  "Chandrasekharpur",
  "Vani Vihar",
  "BJB College",
  "Ramadevi Women's University",
  "Silicon Institute of Technology",
  "CET Bhubaneswar",
  "OUAT",
  "Acharya Vihar",
  "Mancheswar",
  "Old Town",
];

export default function Landing() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (value) => {
    const finalQuery = value || query;
    if (!finalQuery.trim()) return;

    navigate(`/search?q=${encodeURIComponent(finalQuery)}`);
  };

  return (
    <div className="hero-bg">
      <Navbar />

      <Hero
        query={query}
        setQuery={setQuery}
        locations={BHUBANESWAR_LOCATIONS}
        onSearch={handleSearch}
      />

      {/* 👇 NOW THESE WILL SHOW */}
      <WhyChoose />
      <OwnerCTA />
      <Footer />
    </div>
  );
}
