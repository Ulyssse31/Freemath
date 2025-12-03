import { getChapterData, getChapterSlugs } from '@/lib/content';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import LeanInterpreter from '@/components/LeanInterpreter';

export async function generateStaticParams() {
    const slugs = getChapterSlugs();
    return slugs.map((slug) => ({
        slug,
    }));
}

export default async function ChapterPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const chapterData = getChapterData(slug);

    return (
        <div className="h-screen flex flex-col overflow-hidden">
            <header className="h-14 border-b border-border flex items-center px-4 bg-[#0a0a0a] shrink-0">
                <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mr-4">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                </Link>
                <h1 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text truncate">
                    {chapterData.title}
                </h1>
            </header>

            <div className="flex-1 grid grid-cols-2 overflow-hidden">
                {/* Left Pane: Content */}
                <div className="overflow-y-auto p-8 border-r border-border bg-[#0a0a0a]">
                    <article className="max-w-prose mx-auto">
                        <MarkdownRenderer content={chapterData.content} />
                    </article>
                </div>

                {/* Right Pane: Lean Interpreter */}
                <div className="bg-[#1e1e1e] h-full overflow-hidden">
                    <LeanInterpreter initialCode={`theorem simple_proof (p q : Prop) : p ∧ q → p := by
  intro h
  exact h.left`} />
                </div>
            </div>
        </div>
    );
}
