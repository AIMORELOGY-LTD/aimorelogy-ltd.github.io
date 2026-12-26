import { useTranslation } from 'react-i18next';
import BlogCard from '../components/BlogCard';
import Seo from '../components/Seo';
import { BLOG_POSTS } from '../constants';
import type { BlogPost } from '../types';
import { Mark } from '../components/Brand';

export default function Blog() {
  const { t } = useTranslation();
  const posts = t('blog.posts', { returnObjects: true, defaultValue: BLOG_POSTS }) as BlogPost[];
  return (
    <div className="cm-bound cm-news">
      <Seo title={t('blog.metaTitle')} description={t('blog.metaDescription')} />
      <div className="cm-statement">
        <div className="cm-sign">
          <Mark />
          COREMORELOGY
        </div>
        <h1>{t('brand.blog')}</h1>
      </div>
      <div className="cm-stories">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
