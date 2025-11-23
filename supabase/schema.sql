-- 创建分类表
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  slug VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 创建文章表
CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT NOT NULL,
  featured_image VARCHAR(500),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  author_name VARCHAR(100) NOT NULL DEFAULT '作者',
  author_email VARCHAR(255),
  status VARCHAR(20) NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  view_count INTEGER DEFAULT 0,
  published_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 创建评论表
CREATE TABLE comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  author_name VARCHAR(100) NOT NULL,
  author_email VARCHAR(255),
  content TEXT NOT NULL,
  ip_address INET,
  user_agent TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'spam')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引以提高查询性能
CREATE INDEX idx_posts_category_id ON posts(category_id);
CREATE INDEX idx_posts_status ON posts(status);
CREATE INDEX idx_posts_published_at ON posts(published_at DESC);
CREATE INDEX idx_posts_slug ON posts(slug);
CREATE INDEX idx_comments_post_id ON comments(post_id);
CREATE INDEX idx_comments_parent_id ON comments(parent_id);
CREATE INDEX idx_comments_status ON comments(status);
CREATE INDEX idx_categories_slug ON categories(slug);

-- 插入默认分类数据
INSERT INTO categories (name, description, slug) VALUES
('技术', '技术相关文章，包括编程、开发经验分享', 'tech'),
('生活', '日常生活感悟、随笔和心情记录', 'life'),
('思考', '深度思考、观点表达和见解分享', 'thoughts');

-- 插入示例文章数据
INSERT INTO posts (title, slug, excerpt, content, category_id, author_name, status) VALUES
(
  '欢迎使用 Supabase 和 React 构建现代博客',
  'welcome-to-supabase-react-blog',
  '这是一个使用 Supabase 作为后端、React 作为前端的现代化博客系统示例。',
  '# 欢迎使用 Supabase 和 React 构建现代博客\n\n这是一个完全现代化的博客系统，展示了如何使用以下技术栈构建功能完整的网站：\n\n## 技术栈\n\n- **前端**: React 18 + Vite\n- **样式**: Tailwind CSS\n- **路由**: React Router DOM\n- **后端**: Supabase\n- **部署**: Netlify\n\n## 功能特点\n\n1. **响应式设计** - 完美适配桌面和移动设备\n2. **现代化UI** - 使用 Tailwind CSS 构建美观界面\n3. **数据库管理** - Supabase 提供完整的数据库解决方案\n4. **评论系统** - 支持多层级评论功能\n5. **分类管理** - 文章分类和标签系统\n6. **SEO友好** - 优化的元数据和URL结构\n\n## 数据库设计\n\n本项目包含三个主要数据表：\n\n- **posts**: 存储博客文章\n- **categories**: 文章分类\n- **comments**: 评论系统\n\n## 部署说明\n\n项目可以轻松部署到 Netlify，享受持续集成和全球 CDN 加速。',
  (SELECT id FROM categories WHERE slug = 'tech'),
  '博主',
  'published'
),
(
  '我的第一篇博客文章',
  'my-first-blog-post',
  '开始了博客之旅，记录生活的点点滴滴。',
  '# 我的第一篇博客文章\n\n终于下定决心开始写博客了！这是一个记录想法、分享知识的好地方。\n\n## 为什么要写博客？\n\n写博客有很多好处：\n\n1. **记录成长** - 记录学习过程中的点滴\n2. **分享知识** - 帮助他人解决问题\n3. **锻炼思维** - 通过写作整理思路\n4. **建立品牌** - 展示专业能力\n\n## 未来计划\n\n我计划在博客中分享：\n\n- 技术学习笔记\n- 项目开发经验\n- 生活感悟\n- 书籍推荐\n\n期待与大家一起成长！',
  (SELECT id FROM categories WHERE slug = 'life'),
  '博主',
  'published'
),
(
  '关于持续学习的思考',
  'thoughts-on-continuous-learning',
  '在这个快速变化的时代，持续学习变得越来越重要。',
  '# 关于持续学习的思考\n\n我们生活在一个快速变化的时代，新的技术、新的理念层出不穷。如何保持竞争力？答案就是持续学习。\n\n## 学习的重要性\n\n### 1. 适应变化\n\n世界在变化，行业在变化，如果我们停止学习，就会被时代淘汰。\n\n### 2. 保持竞争力\n\n持续学习让我们在职场中保持竞争力，拥有更多的机会。\n\n### 3. 个人成长\n\n学习不仅仅是为了工作，更是为了成为一个更好的自己。\n\n## 如何有效学习\n\n### 设定目标\n\n明确的学习目标让我们更有方向性。\n\n### 制定计划\n\n合理的计划帮助我们循序渐进。\n\n### 实践应用\n\n理论结合实践，学以致用才能真正掌握。\n\n## 推荐的学习方法\n\n- **项目驱动学习** - 通过实际项目学习\n- **费曼学习法** - 用简单的语言解释复杂的概念\n- **间隔重复** - 科学的复习方法\n\n## 结语\n\n学习是一辈子的旅程，让我们一起在这条路上不断前进！',
  (SELECT id FROM categories WHERE slug = 'thoughts'),
  '博主',
  'published'
);

-- 插入示例评论数据
INSERT INTO comments (post_id, author_name, author_email, content, status) VALUES
(
  (SELECT id FROM posts WHERE slug = 'welcome-to-supabase-react-blog'),
  '访客用户',
  'visitor@example.com',
  '很棒的博客系统！界面设计很现代化。',
  'approved'
),
(
  (SELECT id FROM posts WHERE slug = 'my-first-blog-post'),
  '热心读者',
  'reader@example.com',
  '欢迎来到博客世界！期待你更多的分享。',
  'approved'
),
(
  (SELECT id FROM posts WHERE slug = 'thoughts-on-continuous-learning'),
  '学习者',
  'learner@example.com',
  '关于持续学习的观点很有见地，特别是费曼学习法的部分。',
  'approved'
);

-- 创建更新时间戳的函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 创建触发器自动更新 updated_at 字段
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON comments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 创建增加浏览次数的函数
CREATE OR REPLACE FUNCTION increment_view_count(post_id UUID)
RETURNS void AS $$
BEGIN
    UPDATE posts 
    SET view_count = view_count + 1 
    WHERE id = post_id;
END;
$$ LANGUAGE plpgsql;