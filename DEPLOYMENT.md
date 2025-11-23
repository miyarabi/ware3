# 部署指南

本指南将帮助您将个人博客系统部署到 Supabase 和 Netlify。

## 📋 部署前准备

### 账户准备
- [Supabase 账户](https://supabase.com)
- [Netlify 账户](https://netlify.com)
- [GitHub 账户](https://github.com) (推荐)

### 工具准备
- Node.js 18+
- Git
- npm 或 yarn

---

## 🗄️ Supabase 设置

### 1. 创建新项目

1. 登录 [Supabase Dashboard](https://app.supabase.com)
2. 点击 "New Project"
3. 选择组织（如没有则创建）
4. 填写项目信息：
   - **Project Name**: `my-blog` (或其他您喜欢的名称)
   - **Database Password**: 创建强密码并妥善保存
   - **Region**: 选择离您最近的区域
   - **Pricing Plan**: Free (免费计划已足够)

5. 等待项目创建完成（约 2-3 分钟）

### 2. 配置数据库

1. 进入项目仪表板
2. 点击左侧菜单的 "SQL Editor"
3. 点击 "New query"
4. 复制项目根目录下的 `supabase/schema.sql` 内容
5. 粘贴到 SQL 编辑器中
6. 点击 "Run" 执行 SQL 脚本

### 3. 获取 API 密钥

1. 点击左侧菜单的 "Settings" > "API"
2. 复制以下信息：
   - **Project URL**: 类似 `https://your-project-ref.supabase.co`
   - **anon public**: 匿名公钥（以 `eyJ` 开头）

### 4. 配置表权限（可选）

在生产环境中，建议设置 RLS（Row Level Security）策略：

```sql
-- 示例：设置文章表只读权限
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access" ON posts
  FOR SELECT USING (status = 'published');

CREATE POLICY "Allow insert comments" ON comments
  FOR INSERT WITH CHECK (status = 'approved');

-- 允许所有人查看已批准的评论
CREATE POLICY "Allow public read comments" ON comments
  FOR SELECT USING (status = 'approved');
```

---

## 🌐 Netlify 部署

### 方法一：通过 GitHub 自动部署（推荐）

#### 1. 推送代码到 GitHub

```bash
# 初始化 Git 仓库
git init
git add .
git commit -m "Initial commit"

# 创建 GitHub 仓库后
git remote add origin https://github.com/yourusername/my-blog.git
git branch -M main
git push -u origin main
```

#### 2. 连接 Netlify

1. 登录 [Netlify Dashboard](https://app.netlify.com)
2. 点击 "Add new site" > "Import an existing project"
3. 选择 "GitHub"
4. 授权 Netlify 访问您的 GitHub
5. 选择刚创建的仓库

#### 3. 配置构建设置

1. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`

2. **Environment variables**:
   - 点击 "Advanced" > "New variable"
   - 添加以下变量：
     ```
     VITE_SUPABASE_URL = your_supabase_project_url
     VITE_SUPABASE_ANON_KEY = your_supabase_anon_key
     ```

3. 点击 "Deploy site"

### 方法二：手动部署

#### 1. 本地构建

```bash
# 安装依赖
npm install

# 构建项目
npm run build
```

#### 2. 拖拽部署

1. 登录 Netlify Dashboard
2. 点击 "Sites" 标签
3. 将 `dist` 文件夹拖拽到部署区域
4. 配置环境变量（同方法一）

### 方法三：使用 Netlify CLI

#### 1. 安装 CLI

```bash
npm install -g netlify-cli
```

#### 2. 登录

```bash
netlify login
```

#### 3. 部署

```bash
# 构建并部署
npm run build
netlify deploy --prod --dir=dist
```

---

## 🔧 环境变量配置

### 本地开发

创建 `.env.local` 文件：

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

### 生产环境

在 Netlify 控制台中：

1. 进入网站设置
2. 点击 "Build & deploy" > "Environment"
3. 添加环境变量：
   ```
   VITE_SUPABASE_URL
   VITE_SUPABASE_ANON_KEY
   ```

---

## 🎯 自定义域名（可选）

### 1. 配置域名

1. 在 Netlify 中进入 "Domain settings"
2. 点击 "Add custom domain"
3. 输入您的域名（如 `blog.yourdomain.com`）

### 2. 更新 DNS

根据 Netlify 提示更新您的域名 DNS 记录：

```
Type: CNAME
Name: blog (或 @)
Value: your-site-name.netlify.app
```

### 3. SSL 证书

Netlify 会自动为您的域名配置 SSL 证书。

---

## 📊 监控和维护

### 1. 性能监控

- 使用 Netlify Analytics 查看网站性能
- 使用 Google PageSpeed Insights 测试加载速度

### 2. 错误监控

- 检查浏览器控制台错误
- 查看 Netlify 部署日志
- 监控 Supabase 使用情况

### 3. 备份策略

- Supabase 自动备份数据库
- 代码存储在 GitHub 中
- 定期检查重要数据

---

## 🔄 更新流程

### 发布新文章

1. **更新 Supabase 数据库**
   ```sql
   INSERT INTO posts (title, slug, excerpt, content, category_id, author_name) 
   VALUES ('新文章标题', 'new-article-slug', '文章摘要', '文章内容', 
           (SELECT id FROM categories WHERE slug = 'tech'), '作者姓名');
   ```

2. **更新代码**（如需要）
   ```bash
   git add .
   git commit -m "Add new article functionality"
   git push origin main
   ```

3. **自动部署**
   - Netlify 会自动检测更改并重新部署

### 添加新功能

1. 在本地开发和测试
2. 提交代码到 GitHub
3. 自动触发 Netlify 部署
4. 测试生产环境

---

## 🆘 常见问题解决

### 问题 1：构建失败

**症状**: Netlify 部署时构建失败

**解决方案**:
```bash
# 检查本地构建
npm run build

# 清除缓存重新安装
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 问题 2：Supabase 连接错误

**症状**: 网站显示数据加载失败

**解决方案**:
1. 检查环境变量是否正确设置
2. 确认 Supabase 项目 URL 和密钥
3. 检查 Supabase 项目状态

### 问题 3：样式丢失

**症状**: 网站显示但样式错误

**解决方案**:
1. 检查 `tailwind.config.js` 配置
2. 确认 `postcss.config.js` 存在
3. 检查构建输出是否包含 CSS 文件

### 问题 4：API 跨域问题

**症状**: 浏览器控制台显示 CORS 错误

**解决方案**:
1. 检查 Supabase CORS 设置
2. 确认 API 调用使用正确的域名

---

## 📱 移动端优化

### 测试响应式设计

1. 使用浏览器开发者工具模拟不同设备
2. 在真实移动设备上测试
3. 检查触摸交互和性能

### 性能优化

1. 压缩图片
2. 启用 Gzip 压缩
3. 使用 CDN 加速

---

## 🔒 安全最佳实践

### 1. 环境变量安全

- 不要将 `.env` 文件提交到 Git
- 定期轮换 Supabase 密钥
- 使用不同的开发/生产密钥

### 2. 数据库安全

- 启用 RLS 策略
- 限制数据库连接
- 定期备份数据

### 3. 前端安全

- 启用 CSP 头
- 使用 HTTPS
- 验证用户输入

---

## 📈 性能优化建议

### 1. 代码优化

- 使用 React.memo 避免不必要的重渲染
- 实现虚拟滚动（如需要）
- 延迟加载非关键组件

### 2. 图片优化

- 使用 WebP 格式
- 实现懒加载
- 压缩图片大小

### 3. 缓存策略

- 设置合适的缓存头
- 使用 Service Worker（可选）
- 优化 API 调用

---

**恭喜！您的博客现在已经成功部署到互联网上了！🎉**

如有任何问题，请参考 [README.md](README.md) 或提交 Issue。