import { Link } from 'react-router-dom';
import { Blog, getAuthorName } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface BlogCardProps {
  blog: Blog;
  featured?: boolean;
}

export const BlogCard = ({ blog, featured = false }: BlogCardProps) => {
  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  if (featured) {
    return (
      <Link to={`/blogs/${blog.slug}`} className="group block">
        <article className="glass rounded-2xl overflow-hidden hover:glow-primary transition-all duration-500">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="aspect-video md:aspect-auto md:h-full overflow-hidden">
              <img
                src={blog.image || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800'}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary">{blog.category}</Badge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formattedDate}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:gradient-text transition-all">
                {blog.title}
              </h2>
              <p className="text-muted-foreground mb-6 line-clamp-3">
                {blog.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>{getAuthorName(blog.author)}</span>
                </div>
                <span className="flex items-center gap-2 text-primary group-hover:gap-4 transition-all">
                  Read More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link to={`/blogs/${blog.slug}`} className="group block">
      <article className="glass rounded-xl overflow-hidden hover:glow-primary transition-all duration-300 h-full flex flex-col">
        <div className="aspect-video overflow-hidden">
          <img
            src={blog.image || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800'}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="secondary" className="text-xs">
              {blog.category}
            </Badge>
          </div>
          <h3 className="text-lg font-semibold mb-2 group-hover:gradient-text transition-all line-clamp-2">
            {blog.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
            {blog.description}
          </p>
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span>{getAuthorName(blog.author)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{formattedDate}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};
