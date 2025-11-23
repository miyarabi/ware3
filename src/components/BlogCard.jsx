import { Link } from 'react-router-dom'
import { format } from 'date-fns'

export const BlogCard = ({ post }) => {
  const publishedDate = post.published_at 
    ? format(new Date(post.published_at), 'yyyy年MM月dd日')
    : ''

  return (
    <Link 
      to={`/blog/${post.slug}`}
      className="card hover:shadow-lg transition-all duration-300 group block h-full"
    >
      {post.featured_image && (
        <div className="mb-4 overflow-hidden rounded-lg">
          <img 
            src={post.featured_image} 
            alt={post.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="space-y-3">
        {/* Category */}
        {post.categories && (
          <div className="flex items-center space-x-2">
            <span className="inline-block bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full font-medium">
              {post.categories.name}
            </span>
            <span className="text-gray-500 text-sm">·</span>
            <time className="text-gray-500 text-sm">{publishedDate}</time>
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-gray-600 line-clamp-3 text-sm leading-relaxed">
            {post.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
            <span className="text-gray-600 text-sm">{post.author_name}</span>
          </div>
          <div className="flex items-center space-x-4 text-gray-500 text-sm">
            {post.view_count > 0 && (
              <span className="flex items-center space-x-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
                <span>{post.view_count}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}