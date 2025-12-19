import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { authApi, blogApi, Blog } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { PenSquare, Edit, Trash2, Eye, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Dashboard = () => {
  const { user, refreshAuth } = useAuth();
  const { toast } = useToast();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        await refreshAuth();
        const userBlogs = user.blogs || [];
        setBlogs(userBlogs);
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchMyBlogs();
    }
  }, []);

  const handleDelete = async (blogId: string) => {
    setDeletingId(blogId);
    try {
      await blogApi.delete(blogId);
      setBlogs((prev) => prev.filter((blog) => blog._id !== blogId));
      toast({
        title: 'Success',
        description: 'Blog deleted successfully',
      });
      await refreshAuth();
    } catch (error) {
      console.error('Failed to delete blog:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete blog',
        variant: 'destructive',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const publishedCount = blogs.filter((b) => b.status === 'published').length;
  const draftCount = blogs.filter((b) => b.status === 'draft').length;

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome, <span className="gradient-text">{user.user?.name}</span>
            </h1>
            <p className="text-muted-foreground">{user.user?.email}</p>
          </div>
          <Link to="/dashboard/create">
            <Button className="glow-primary gap-2">
              <PenSquare className="w-4 h-4" />
              Create New Blog
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div className="glass rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <FileText className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Total Blogs</span>
            </div>
            <p className="text-3xl font-bold">{blogs.length}</p>
          </div>
          <div className="glass rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Eye className="w-5 h-5 text-green-500" />
              <span className="text-sm text-muted-foreground">Published</span>
            </div>
            <p className="text-3xl font-bold">{publishedCount}</p>
          </div>
          <div className="glass rounded-xl p-6 col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-2">
              <Edit className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-muted-foreground">Drafts</span>
            </div>
            <p className="text-3xl font-bold">{draftCount}</p>
          </div>
        </div>

        {/* Blogs List */}
        <div className="glass rounded-xl overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-semibold">My Blogs</h2>
          </div>

          {isLoading ? (
            <div className="divide-y divide-border">
              {Array(3)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="p-6 flex items-center gap-4">
                    <Skeleton className="w-20 h-14 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-48" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                    <Skeleton className="h-9 w-20" />
                  </div>
                ))}
            </div>
          ) : blogs.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">
                You haven't written any blogs yet.
              </p>
              <Link to="/dashboard/create">
                <Button>Write Your First Blog</Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {blogs.map((blog) => (
                <div
                  key={blog._id}
                  className="p-6 flex flex-col md:flex-row md:items-center gap-4 hover:bg-muted/50 transition-colors"
                >
                  {/* Thumbnail */}
                  <div className="w-full md:w-24 h-32 md:h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={
                        blog.image ||
                        'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=200'
                      }
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold truncate">{blog.title}</h3>
                      <Badge
                        variant={
                          blog.status === 'published' ? 'default' : 'secondary'
                        }
                        className="flex-shrink-0"
                      >
                        {blog.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {blog.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Link to={`/blogs/${blog.slug}`}>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link to={`/dashboard/edit/${blog._id}`}>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Blog</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete "{blog.title}"? This
                            action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(blog._id)}
                            disabled={deletingId === blog._id}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            {deletingId === blog._id ? 'Deleting...' : 'Delete'}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
