import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'src/content');

export function getChapterSlugs() {
    const fileNames = fs.readdirSync(contentDirectory);
    return fileNames.map((fileName) => fileName.replace(/\.md$/, ''));
}

export interface ChapterData {
    slug: string;
    content: string;
    title: string;
    [key: string]: any;
}

export function getChapterData(slug: string): ChapterData {
    const fullPath = path.join(contentDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents);

    return {
        slug,
        content: matterResult.content,
        title: matterResult.data.title,
        ...matterResult.data,
    };
}
