import React from "react";
import { ArrowRight, Quote, Star, ChartNoAxesCombined } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import aboutImg from "@assets/generated_images/about-construction.jpg";
import FinalCTA from "./components/FinalCTA";

const rankingCategories = [
  {
    category: "Jewelry",
    rows: [
      ["engagement rings chicago", "52", "2"],
      ["wedding rings chicago", "78", "1"],
      ["side stone ring chicago", "96", "2"],
      ["english vintage rings", "94", "3"],
      ["sell ring chicago", "Not in 100", "4"],
      ["man made diamonds rings chicago", "92", "2"],
      ["man made diamonds cvd chicago", "97", "1"],
      ["lab grown diamonds chicago", "89", "1"],
      ["lab created oval diamond", "94", "2"],
      ["extravagant engagement rings chicago", "91", "1"],
    ],
  },
  {
    category: "Classes & Writing",
    rows: [
      ["what is shorthand", "75", "2"],
      ["shorthand classes", "85", "2"],
      ["shorthand writing", "65", "5"],
    ],
  },
  {
    category: "IT & Software",
    rows: [
      ["3dcart custom development", "Not in 100", "6"],
      ["3dcart custom theme development", "Not in 100", "6"],
      ["nopcommerce development company india", "Not in 100", "8"],
      ["volusion development india", "Not in 100", "5"],
      ["web and enterprise portal development company", "Not in 100", "6"],
    ],
  },
  {
    category: "Proofing",
    rows: [
      ["online design review", "58", "6"],
      ["proofing online", "64", "3"],
      ["online proofing", "94", "3"],
      ["proofing software", "83", "4"],
    ],
  },
  {
    category: "Wedding",
    rows: [
      ["wedding venue in roslyn", "86", "2"],
      ["roslyn wedding halls", "79", "3"],
      ["wedding services roslyn", "77", "2"],
      ["waterfront wedding venues roslyn", "94", "4"],
    ],
  },
  {
    category: "Online Shopping",
    rows: [
      ["patanjali products online", "57", "2"],
      ["patanjali spices product", "63", "3"],
      ["buy patanjali refined oil online", "59", "2"],
      ["buy patanjali atta online", "55", "2"],
    ],
  },
  {
    category: "Packers & Movers",
    rows: [
      ["packers and movers gwalior", "Not in 100", "5"],
      ["packers and movers bhopal", "Not in 100", "4"],
      ["packers and movers indore", "Not in 100", "6"],
    ],
  },
  {
    category: "Photo Editing",
    rows: [
      ["photo masking process", "Not in 100", "3"],
      ["outsource photo masking process", "Not in 100", "6"],
      ["image masking services", "Not in 100", "3"],
      ["photo masking process services", "Not in 100", "2"],
    ],
  },
  {
    category: "Health & Pharmacy",
    rows: [
      ["buy menopur online", "84", "3"],
      ["buy gonal f online", "67", "5"],
      ["buy follistim online", "79", "3"],
      ["buy bravelle online", "54", "3"],
      ["buy ganirelix online", "61", "2"],
      ["buy cetrotide", "74", "2"],
      ["fertility drugs online pharmacy", "63", "8"],
    ],
  },
];
function RankingTable({ rows }) {
  return (
    <div className="seo-ranking-table-wrapper">
      <table className="seo-ranking-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Keywords</th>
            <th>Initial Ranking</th>
            <th>Current Ranking</th>
          </tr>
        </thead>

        <tbody>
          {rows.map(([keyword, initial, current], index) => (
            <tr key={keyword}>
              <td>{index + 1}</td>
              <td className="seo-ranking-keyword">{keyword}</td>
              <td className="seo-ranking-initial">{initial}</td>
              <td>
                <span className="seo-ranking-badge">{current}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const SeoResults = () => {
  return (
    <>
      <div> 
        <div className="flex flex-col w-full pb-20">
          {/* Hero Banner */}
          <div className="bg-primary pt-24 pb-32 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80')] opacity-5 bg-cover bg-center" />
            <div className="container relative z-10 mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
                SEO Results
              </h1>
              <p className="text-white/80 max-w-2xl mx-auto text-lg">
                Building trust, delivering excellence, and creating spaces that
                inspire for over a decade.
              </p>
            </div>
          </div>
          {/* new seo-results here  */}
          <section className="seo-ranking-section">
            <div className="seo-ranking-container">
              <div className="seo-ranking-heading">
                <span className="seo-ranking-eyebrow">
                  <ChartNoAxesCombined size={18} />
                  SEO Performance
                </span>

                <h2>SEO Ranking Results</h2>

                <p>
                  Real keyword ranking improvements across multiple industries
                  &amp; Google search categories.
                </p>
              </div>

              <div className="seo-ranking-categories">
                {rankingCategories.map((item) => (
                  <div className="seo-ranking-category" key={item.category}>
                    <div className="seo-ranking-category-header">
                      <ChartNoAxesCombined size={19} />
                      <span>
                        Category: <strong>{item.category}</strong> - Google.com
                      </span>
                    </div>

                    <RankingTable rows={item.rows} />
                  </div>
                ))}
              </div>
            </div>
          </section>
           {/* CTA */}
          <FinalCTA />

        </div>
      </div>
    </>
  );
};
