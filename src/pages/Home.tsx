import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogApi, Blog } from '@/lib/api';
import { BlogCard } from '@/components/blog/BlogCard';
import { BlogCardSkeleton } from '@/components/blog/BlogCardSkeleton';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const Home = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth()

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await blogApi.getAll();
        setBlogs(response.data.blogs || response.data || []);
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const featuredBlog = blogs[0];
  const latestBlogs = blogs.slice(1, 7);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Discover Amazing Stories</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up">
              Where Ideas Come to{' '}
              <span className="gradient-text">Life</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up">
              Explore thought-provoking articles, share your insights, and connect with a community of passionate writers and readers.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
              <Link to="/blogs">
                <Button size="lg" className="glow-primary gap-2">
                  Explore Blogs
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline">
                  Start Writing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blog */}
      {(isLoading || featuredBlog) && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold">Featured</h2>
            </div>
            {isLoading ? (
              <BlogCardSkeleton featured />
            ) : (
              featuredBlog && <BlogCard blog={featuredBlog} featured />
            )}
          </div>
        </section>
      )}

      {/* Latest Blogs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">Latest Posts</h2>
            <Link to="/blogs">
              <Button variant="ghost" className="gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading
              ? Array(6)
                .fill(0)
                .map((_, i) => <BlogCardSkeleton key={i} />)
              : latestBlogs.map((blog) => (
                <BlogCard key={blog._id} blog={blog} />
              ))}
          </div>

          {!isLoading && blogs.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-4">No blogs published yet.</p>
              <Link to="/register">
                <Button>Be the first to write</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      {!user && <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Share Your Story?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join our community of writers and share your knowledge with the world.
          </p>
          <Link to="/register">
            <Button size="lg" className="glow-primary">
              Create Free Account
            </Button>
          </Link>
        </div>
      </section>}

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">B</span>
              </div>
              <span className="font-bold gradient-text">BlogHub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} BlogHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
