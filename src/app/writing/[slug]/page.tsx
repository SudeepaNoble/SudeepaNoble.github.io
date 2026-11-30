import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { writing } from "@/data/writing";
import { xArticles } from "@/data/x-articles";
import { newsletterArticles } from "@/data/newsletter-articles";

export function generateStaticParams() {
  return [...Object.keys(xArticles), ...Object.keys(newsletterArticles)].map((slug) => ({ slug }));
}

export default async function WritingArticlePage({ params }: { params: { slug: string } }) {
  const entry = writing.find((item) => item.slug === params.slug && item.internalArticle);
  const article = entry
    ? xArticles[entry.slug as keyof typeof xArticles] ?? newsletterArticles[entry.slug as keyof typeof newsletterArticles]
    : null;
  if (!entry || !article) notFound();

  return (
    <article className="py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl">
          <p className="mb-5 font-mono text-sm text-accent dark:text-accent-dark">{entry.section}</p>
          <h1 className="font-display text-4xl font-medium leading-tight text-ink dark:text-bone sm:text-5xl">{entry.title}</h1>
          <p className="mt-5 text-sm text-ink-soft dark:text-bone-soft">{entry.shortDescription}</p>
          <div className="mt-12 flex flex-col gap-6 text-base leading-8 text-ink-soft dark:text-bone-soft">
            {article.blocks.map((block, index) => {
              if (block.type === "header-two") return <h2 key={index} className="pt-6 font-display text-2xl font-medium leading-tight text-ink dark:text-bone">{block.text}</h2>;
              if (block.type === "unordered-list-item") return <li key={index} className="ml-6 list-disc pl-2">{block.text}</li>;
              if (block.type === "blockquote") return <blockquote key={index} className="border-l-2 border-accent pl-5 italic dark:border-accent-dark">{block.text}</blockquote>;
              return <p key={index}>{block.text}</p>;
            })}
          </div>
        </div>
      </Container>
    </article>
  );
}
