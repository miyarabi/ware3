# 🚀 快速启动指南

5 分钟内搭建您的个人博客系统！

## 📋 准备清单

- [ ] Node.js 18+ 已安装
- [ ] Supabase 账户
- [ ] Netlify 账户
- [ ] GitHub 账户（可选但推荐）

---

## ⚡ 快速开始

### 第一步：克隆和安装

```bash
# 下载项目代码
git clone <your-repo-url>
cd ware3

# 安装依赖
npm install
```

### 第二步：配置 Supabase

1. 访问 [supabase.com](https://supabase.com) 创建新项目
2. 复制 `supabase/schema.sql` 内容到 SQL 编辑器执行
3. 在项目设置中获取：
   - Project URL
   - anon public key

4. 创建环境变量文件：
```bash
cp .env.example .env.local
```

5. 编辑 `.env.local`，填入您的 Supabase 信息：
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 第三步：本地测试

```bash
# 启动开发服务器
npm run dev
```

访问 http://localhost:5173 查看您的博客！

### 第四步：部署到 Netlify

#### 方式 A：拖拽部署（最简单）

1. 构建项目：
```bash
npm run build
```

2. 登录 [netlify.com](https://netlify.com)
3. 将 `dist` 文件夹拖拽到页面
4. 在设置中添加环境变量：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

#### 方式 B：GitHub 自动部署（推荐）

1. 推送代码到 GitHub
2. 在 Netlify 中连接 GitHub 仓库
3. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
4. 添加环境变量

---

## 🎉 完成！

您的个人博客现在已经在线！您可以：

✅ **访问网站** - Netlify 会提供 `.netlify.app` 域名
✅ **发布文章** - 通过 Supabase SQL 编辑器添加内容
✅ **自定义样式** - 修改 Tailwind 配置
✅ **绑定域名** - 在 Netlify 设置中添加自定义域名

---

## 📝 发布第一篇文章

在 Supabase SQL 编辑器中执行：

```sql
INSERT INTO posts (
  title, 
  slug, 
  excerpt, 
  content, 
  category_id,
  author_name
) VALUES (
  '我的第一篇文章',
  'my-first-post',
  '这是文章摘要',
  '# 我的第一篇文章\n\n这里开始写您的精彩内容...',
  (SELECT id FROM categories WHERE slug = 'life'),
  '您的名字'
);
```

---

## 🆘 遇到问题？

1. **构建失败？** 检查 Node.js 版本：`node --version`
2. **数据库连接失败？** 确认环境变量正确
3. **样式丢失？** 清除浏览器缓存或重新构建
4. **部署后无法访问？** 检查 Netlify 构建日志

---

## 📚 更多资源

- 📖 [完整文档](README.md)
- 🚀 [部署指南](DEPLOYMENT.md)
- 🎨 [自定义指南](CUSTOMIZATION.md)

---

**享受您的全新博客！🎊**