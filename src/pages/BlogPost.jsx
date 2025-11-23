import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { format } from 'date-fns'

export const BlogPost = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [commentLoading, setCommentLoading] = useState(false)
  const [newComment, setNewComment] = useState({
    author_name: '',
    author_email: '',
    content: '',
    parent_id: null
  })
  const [replyingTo, setReplyingTo] = useState(null)

  useEffect(() => {
    fetchPost()
    fetchComments()
  }, [id])

  const fetchPost = async () => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          categories (
            id,
            name,
            slug
          )
        `)
        .eq('slug', id)
        .eq('status', 'published')
        .single()

      if (error) throw error
      
      if (data) {
        setPost(data)
        incrementViewCount(data.id)
      }
    } catch (error) {
      console.error('Error fetching post:', error)
    } finally {
      setLoading(false)
    }
  }

  const incrementViewCount = async (postId) => {
    try {
      await supabase.rpc('increment_view_count', { post_id: postId })
    } catch (error) {
      console.error('Error incrementing view count:', error)
    }
  }

  const fetchComments = async () => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .eq('post_id', post?.id || id)
        .eq('status', 'approved')
        .order('created_at', { ascending: true })

      if (error) throw error
      setComments(data || [])
    } catch (error) {
      console.error('Error fetching comments:', error)
    }
  }

  useEffect(() => {
    if (post) {
      fetchComments()
    }
  }, [post])

  const handleCommentSubmit = async (e) => {
    e.preventDefault()
    setCommentLoading(true)

    try {
      const commentData = {
        ...newComment,
        post_id: post.id,
        parent_id: replyingTo || null,
        status: 'approved' // 在实际应用中，可能需要审核
      }

      const { error } = await supabase
        .from('comments')
        .insert(commentData)

      if (error) throw error

      // Reset form
      setNewComment({
        author_name: '',
        author_email: '',
        content: '',
        parent_id: null
      })
      setReplyingTo(null)
      
      // Refresh comments
      fetchComments()
    } catch (error) {
      console.error('Error submitting comment:', error)
      alert('评论提交失败，请稍后重试')
    } finally {
      setCommentLoading(false)
    }
  }

  const handleReply = (commentId) => {
    setReplyingTo(commentId)
    setNewComment({
      author_name: '',
      author_email: '',
      content: '',
      parent_id: commentId
    })
  }

  const renderComments = (comments, parentId = null, level = 0) => {
    return comments
      .filter(comment => comment.parent_id === parentId)
      .map(comment => (
        <div 
          key={comment.id} 
          className={`${level > 0 ? 'ml-8 mt-4' : 'mt-6'} border-l-2 ${level > 0 ? 'border-gray-200' : 'border-primary-200'} pl-4`}
        >
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">{comment.author_name}</p>
                  <p className="text-xs text-gray-500">
                    {format(new Date(comment.created_at), 'yyyy年MM月dd日 HH:mm')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleReply(comment.id)}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                回复
              </button>
            </div>
            <p className="text-gray-700 whitespace-pre-wrap">{comment.content}</p>
          </div>
          
          {/* Render nested comments */}
          {renderComments(comments, comment.id, level + 1)}
        </div>
      ))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">文章未找到</h1>
          <p className="text-gray-600 mb-6">抱歉，您访问的文章不存在或已被删除。</p>
          <Link to="/blog" className="btn-primary">
            返回博客列表
          </Link>
        </div>
      </div>
    )
  }

  const publishedDate = post.published_at 
    ? format(new Date(post.published_at), 'yyyy年MM月dd日')
    : ''

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Article Header */}
      <article className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {post.featured_image && (
          <img 
            src={post.featured_image} 
            alt={post.title}
            className="w-full h-64 md:h-96 object-cover"
          />
        )}
        
        <div className="p-6 md:p-8">
          {/* Category and Date */}
          <div className="flex items-center space-x-3 mb-4">
            {post.categories && (
              <Link 
                to={`/blog?category=${post.categories.slug}`}
                className="inline-block bg-primary-100 text-primary-800 text-sm px-3 py-1 rounded-full font-medium hover:bg-primary-200 transition-colors"
              >
                {post.categories.name}
              </Link>
            )}
            <span className="text-gray-500 text-sm">·</span>
            <time className="text-gray-500 text-sm">{publishedDate}</time>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {post.title}
          </h1>

          {/* Author and Meta */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-200 mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div>
                <p className="font-medium text-gray-900">{post.author_name}</p>
                {post.author_email && (
                  <p className="text-sm text-gray-500">{post.author_email}</p>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-4 text-gray-500 text-sm">
              <span className="flex items-center space-x-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
                <span>{post.view_count || 0} 次浏览</span>
              </span>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </div>
        </div>
      </article>

      {/* Comments Section */}
      <div className="mt-12 bg-white rounded-lg shadow-sm border border-gray-200 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          评论 ({comments.length})
        </h2>

        {/* Comment Form */}
        <form onSubmit={handleCommentSubmit} className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="您的姓名"
              value={newComment.author_name}
              onChange={(e) => setNewComment({...newComment, author_name: e.target.value})}
              className="input-field"
              required
            />
            <input
              type="email"
              placeholder="您的邮箱"
              value={newComment.author_email}
              onChange={(e) => setNewComment({...newComment, author_email: e.target.value})}
              className="input-field"
              required
            />
          </div>
          {replyingTo && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                回复评论中
                <button
                  type="button"
                  onClick={() => setReplyingTo(null)}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  取消回复
                </button>
              </p>
            </div>
          )}
          <textarea
            placeholder="写下您的评论..."
            value={newComment.content}
            onChange={(e) => setNewComment({...newComment, content: e.target.value})}
            rows="4"
            className="input-field mb-4"
            required
          ></textarea>
          <button 
            type="submit" 
            disabled={commentLoading}
            className="btn-primary disabled:opacity-50"
          >
            {commentLoading ? '提交中...' : '发表评论'}
          </button>
        </form>

        {/* Comments List */}
        {comments.length > 0 ? (
          <div className="space-y-6">
            {renderComments(comments)}
          </div>
        ) : (
          <div className="text-center py-8">
            <svg
              className="mx-auto h-12 w-12 text-gray-400 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              ></path>
            </svg>
            <p className="text-gray-500">还没有评论，快来发表第一条评论吧！</p>
          </div>
        )}
      </div>
    </div>
  )
}