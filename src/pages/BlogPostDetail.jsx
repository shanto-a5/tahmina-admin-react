import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function BlogPostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/posts/${slug}`);
      setPost(res.data.data);
    } catch (error) {
      toast.error('Post not found');
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (date) => new Date(date).toLocaleString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-12">
        <p className="text-[#a1a1aa]">Post not found</p>
        <Link to="/posts" className="mt-4 inline-block text-amber-400 hover:text-amber-300">
          Back to posts
        </Link>
      </div>
    );
  }

  const galleryImages = [post.coverImage?.url, ...(post.galleryImages || []).map(g => g.url)];

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/posts"
          className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Posts
        </Link>
      </div>

      <article className="card p-6 lg:p-8">
        <div className="mb-6">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/20 text-amber-400 mb-3 inline-block">
            {post.category}
          </span>
          <h1 className="text-2xl font-heading font-bold text-[#e5e1e4] mb-3">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-[#a1a1aa]">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDateTime(post.eventDate)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{post.status}</span>
            </div>
          </div>
        </div>

        <img
          src={post.coverImage?.url || '/images/office demo image/1.jpg'}
          alt={post.title}
          className="w-full rounded-xl mb-6"
        />

        {post.location && (
          <div className="mb-4">
            <p className="text-sm text-amber-400">{post.location}</p>
          </div>
        )}

        <div className="mb-6">
          <p className="text-base text-[#e5e1e4] leading-relaxed">
            {post.summary}
          </p>
        </div>

        <div className="prose prose-sm max-w-none text-[#e5e1e4]">
          <p style={{ whiteSpace: 'pre-line' }}>{post.content}</p>
        </div>

        {galleryImages.length > 1 && (
          <div className="mt-8 pt-6 border-t border-[#27272A]">
            <h3 className="text-lg font-heading font-semibold text-[#e5e1e4] mb-4">
              Gallery ({galleryImages.length - 1} photos)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {galleryImages.slice(1).map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-square rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => {
                    setLightboxIndex(idx);
                    setShowLightbox(true);
                  }}
                >
                  <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* Lightbox Modal */}
      {showLightbox && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowLightbox(false)}
        >
          <div className="relative w-full max-w-4xl max-h-[90vh]">
            <img
              src={galleryImages[lightboxIndex]}
              alt={`Gallery ${lightboxIndex + 1}`}
              className="w-full h-auto rounded-xl object-contain"
            />

            <button
              onClick={() => setShowLightbox(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#27272A] text-[#e5e1e4] hover:bg-[#39393B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/50 px-3 py-1 rounded-full">
              <span className="text-xs text-[#a1a1aa]">
                {lightboxIndex + 1} / {galleryImages.length - 1}
              </span>
            </div>

            <div
              className="absolute top-1/2 right-4 -translate-y-1/2 flex flex-col gap-2"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <button
                onClick={() => setLightboxIndex((lightboxIndex + galleryImages.length - 1) % (galleryImages.length - 1) || 0)}
                className="p-2 rounded-full bg-[#27272A] text-[#e5e1e4] hover:bg-[#39393B] transition-colors"
              >
                ← Prev
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}