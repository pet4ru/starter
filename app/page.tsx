import { PostForm } from '@/components/PostForm';
import { PostSearch } from '@/components/PostSearch';
import { listPosts } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const posts = await listPosts();

  return (
    <section>
      <h1>Блог</h1>
      <PostForm />
      <PostSearch initialPosts={posts} />
    </section>
  );
}