"use client";

import { useState } from "react";

import EncyclopediaArticle from "@/components/encyclopedia/EncyclopediaArticle";
import SpaceFactsWidget from "@/components/SpaceFactsWidget";
import { RelatedContent } from "@/components/SpaceSearch";
import type { EncyclopediaEntry } from "@/lib/encyclopedia";

export default function ClientPage({ article }: { article: EncyclopediaEntry }) {
  const [lang] = useState<"en" | "ar">("en");

  return (
    <div className="min-h-screen pt-20 px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Article - Takes 3 columns */}
          <div className="lg:col-span-3">
            <EncyclopediaArticle article={article} lang={lang} />
            <RelatedContent
              id={article.id}
              type="article"
              title={lang === "ar" ? "محتوى مرتبط" : "Related content"}
            />
          </div>

          {/* Sidebar - Takes 1 column */}
          <div className="space-y-6">
            <SpaceFactsWidget lang={lang} />
          </div>
        </div>
      </div>
    </div>
  );
}
