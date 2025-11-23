# 个人博客系统 - 基于 Supabase 和 Netlify

一个现代化的个人博客系统，使用 React + Supabase + Netlify 构建，具备完整的文章管理、分类系统和评论功能。

## ✨ 功能特点

- 📱 **响应式设计** - 完美适配桌面和移动设备
- 🎨 **现代化UI** - 使用 Tailwind CSS 构建美观界面
- 🗄️ **数据库管理** - Supabase 提供完整的数据库解决方案
- 💬 **评论系统** - 支持多层级评论功能
- 🏷️ **分类管理** - 文章分类和标签系统
- 🔍 **搜索功能** - 文章标题和内容搜索
- 📊 **浏览统计** - 文章浏览次数统计
- 🚀 **性能优化** - Vite 构建工具，快速开发和部署
- 🛡️ **错误处理** - 完善的错误边界和加载状态

## 🛠️ 技术栈

### 前端
- **React 18** - 用户界面构建
- **Vite** - 构建工具和开发服务器
- **React Router DOM** - 客户端路由
- **Tailwind CSS** - 样式框架
- **React Markdown** - Markdown 内容渲染
- **date-fns** - 日期格式化

### 后端与数据库
- **Supabase** - 数据库和后端服务
  - PostgreSQL 数据库
  - 实时数据同步
  - 身份验证
  - 文件存储

### 部署
- **Netlify** - 静态网站部署
  - 持续集成/持续部署
  - 全球 CDN
  - 自动 HTTPS

## 📁 项目结构

```
ware3/
├── public/                 # 静态资源
├── src/
│   ├── components/        # 可复用组件
│   │   ├── Navbar.jsx     # 导航栏组件
│   │   ├── Footer.jsx     # 页脚组件
│   │   ├── BlogCard.jsx   # 博客卡片组件
│   │   ├── LoadingSpinner.jsx  # 加载动画
│   │   └── ErrorBoundary.jsx    # 错误边界
│   ├── pages/            # 页面组件
│   │   ├── Home.jsx      # 首页
│   │   ├── BlogList.jsx  # 博客列表页
│   │   └── BlogPost.jsx  # 博客详情页
│   ├── App.jsx           # 主应用组件
│   ├── main.jsx          # 应用入口
│   ├── index.css         # 全局样式
│   └── supabaseClient.js # Supabase 客户端配置
├── supabase/
│   └── schema.sql        # 数据库架构
├── package.json          # 项目依赖
├── vite.config.js        # Vite 配置
├── tailwind.config.js    # Tailwind CSS 配置
├── netlify.toml         # Netlify 部署配置
└── README.md            # 项目说明
```

## 🗄️ 数据库设计

项目包含三个主要数据表：

### posts（文章表）
- `id` - 主键
- `title` - 文章标题
- `slug` - URL 友好的标识符
- `excerpt` - 文章摘要
- `content` - 文章内容（Markdown）
- `featured_image` - 特色图片
- `category_id` - 分类外键
- `author_name` - 作者姓名
- `author_email` - 作者邮箱
- `status` - 状态（draft/published/archived）
- `view_count` - 浏览次数
- `published_at` - 发布时间
- `created_at` - 创建时间
- `updated_at` - 更新时间

### categories（分类表）
- `id` - 主键
- `name` - 分类名称
- `description` - 分类描述
- `slug` - URL 友好的标识符
- `created_at` - 创建时间
- `updated_at` - 更新时间

### comments（评论表）
- `id` - 主键
- `post_id` - 关联文章
- `parent_id` - 父评论（支持多级评论）
- `author_name` - 评论者姓名
- `author_email` - 评论者邮箱
- `content` - 评论内容
- `ip_address` - IP 地址
- `user_agent` - 用户代理
- `status` - 状态（pending/approved/rejected/spam）
- `created_at` - 创建时间
- `updated_at` - 更新时间

## 🚀 快速开始

### 环境要求
- Node.js 18+
- npm 或 yarn

### 本地开发

1. **克隆项目**
   ```bash
   git clone <your-repo-url>
   cd ware3
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   
   复制 `.env.example` 为 `.env.local`：
   ```bash
   cp .env.example .env.local
   ```
   
   编辑 `.env.local`，填入你的 Supabase 配置：
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **设置 Supabase 数据库**
   
   - 在 [Supabase](https://supabase.com) 创建新项目
   - 在 Supabase SQL 编辑器中执行 `supabase/schema.sql` 文件
   - 获取项目 URL 和 Anon Key，填入环境变量

5. **启动开发服务器**
   ```bash
   npm run dev
   ```

   访问 http://localhost:5173 查看网站

### 构建和部署

1. **构建项目**
   ```bash
   npm run build
   ```

2. **部署到 Netlify**
   
   方法一：通过 Netlify 控制台
   - 将代码推送到 GitHub
   - 在 Netlify 中连接 GitHub 仓库
   - 配置构建设置：
     - Build command: `npm run build`
     - Publish directory: `dist`
   
   方法二：通过 Netlify CLI
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod --dir=dist
   ```

3. **配置环境变量**
   
   在 Netlify 控制台中设置环境变量：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

## 📝 页面说明

### 首页 (/)
- Hero 区域展示网站介绍
- 特色文章展示（最新 3 篇）
- 文章分类导航
- 订阅更新功能

### 博客列表页 (/blog)
- 所有文章列表
- 分类筛选
- 搜索功能
- 分页显示

### 博客详情页 (/blog/:id)
- 文章完整内容
- Markdown 渲染
- 浏览次数统计
- 多级评论系统
- 分享功能

## 🎨 样式指南

### 颜色系统
- 主色：`#0ea5e9` (Sky 500)
- 辅助色：`#64748b` (Slate 500)
- 背景：`#f8fafc` (Slate 50)
- 文字：`#1e293b` (Slate 800)

### 字体
- 主字体：Inter
- 代码字体：system-ui monospace

### 响应式断点
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px

## 🔧 自定义配置

### 修改网站信息
编辑 `src/pages/Home.jsx` 中的 Hero 部分和 `src/components/Footer.jsx` 中的联系信息。

### 添加新页面
1. 在 `src/pages/` 创建新组件
2. 在 `src/App.jsx` 中添加路由
3. 在导航栏中添加链接

### 修改样式
编辑 `tailwind.config.js` 和 `src/index.css`

### 数据库扩展
在 `supabase/schema.sql` 中添加新表或修改现有表结构

## 🚀 性能优化

- 使用 Vite 进行快速构建
- 图片懒加载
- 代码分割
- 缓存策略配置
- CDN 加速

## 🔒 安全考虑

- Supabase RLS（行级安全）策略
- XSS 防护
- CSRF 保护
- 内容安全策略（CSP）
- 评论审核机制

## 📈 SEO 优化

- 语义化 HTML
- Meta 标签
- Open Graph
- 结构化数据
- 站点地图

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🆘 故障排除

### 常见问题

1. **Supabase 连接失败**
   - 检查环境变量是否正确
   - 确认 Supabase 项目 URL 和 Anon Key
   - 检查网络连接

2. **数据库查询错误**
   - 确认 SQL schema 已正确执行
   - 检查表权限设置
   - 查看浏览器控制台错误信息

3. **构建失败**
   - 清除 node_modules 重新安装依赖
   - 检查 Node.js 版本
   - 查看构建日志错误信息

4. **部署后样式丢失**
   - 检查 Tailwind CSS 配置
   - 确认构建输出目录正确
   - 检查文件路径

## 📞 支持

如有问题或建议，请：
- 提交 Issue
- 发送邮件至：contact@myblog.com
- 关注我们的社交媒体

---

**Happy Coding! 🎉**