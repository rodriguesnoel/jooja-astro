# **jooja! Website User Guide**

## **1. Architecture Overview**

### **1.1 Technology Stack**
- **Framework:** Astro 7.x (Static Site Generator)
- **Template:** Sarking (vendored kit with Galley Kit plugin)
- **Hosting:** Hostinger Shared Hosting (static HTML)
- **Content:** Markdown files with YAML frontmatter
- **Build Tool:** npm (Node Package Manager)
- **Version Control:** Git

### **1.2 Project Structure**
```
jooja-astro/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── sections/        # Page sections (Featured, Posts, etc.)
│   │   ├── Header.astro     # Navigation bar
│   │   └── Footer.astro     # Site footer
│   ├── content/
│   │   ├── blog/            # Blog posts (.md files)
│   │   ├── authors/         # Author profiles
│   │   └── pages/           # Static pages (About, etc.)
│   ├── data/
│   │   ├── site.json        # Site-wide settings
│   │   └── navigation.json  # Menu/footer links
│   ├── layouts/             # Page templates
│   ├── pages/               # Route definitions
│   └── styles/              # Global CSS
├── public/
│   ├── images/
│   │   ├── uploads/         # Blog images (organized by year/month)
│   │   ├── charlesmingus.png
│   │   └── jooja-logo.svg
│   └── favicon.ico
├── dist/                    # Build output (DO NOT EDIT)
├── astro.config.mjs         # Astro configuration
└── package.json             # Dependencies
```

---

## **2. Content Management**

### **2.1 Adding a New Blog Post**

**Step 1: Create the Markdown File**

Create a new file in `src/content/blog/` using this naming convention:
```
YYYY-MM-DD-your-post-slug.md
```

**Step 2: Add Frontmatter**

Every post must start with YAML frontmatter between `---` delimiters:

```yaml
---
title: "Your Post Title"
date: "2026-12-21"
description: "Brief summary for SEO and social sharing"
author: "noel"
tags: ["Work", "News"]
image: "/images/uploads/2026/12/your-image.jpg"
imageAlt: "Description for accessibility"
ai: "none"
---
```

**Required Fields:**
- `title`: Post title (string)
- `date`: Publication date (YYYY-MM-DD format)
- `author`: Must match an author ID in `src/content/authors/`
- `tags`: Array of tags (use existing tags for consistency)

**Optional Fields:**
- `description`: SEO meta description (150-160 characters)
- `image`: Featured image path (starts with `/images/`)
- `imageAlt`: Alt text for the featured image
- `ai`: Set to "none" to exclude from AI training data

**Step 3: Write Content**

Use standard Markdown syntax:
```markdown
# Heading 1 (rarely used)
## Heading 2
### Heading 3

**Bold text** and *italic text*

[Link text](https://example.com)

![Image alt](/images/uploads/2026/12/photo.jpg)

> Blockquote

- Unordered list item
- Another item

1. Ordered list item
2. Second item

```javascript
// Code block
const x = 10;
```
```

**Step 4: Add Images**

1. Place images in `public/images/uploads/YYYY/MM/`
2. Reference them in frontmatter or body using absolute paths:
   ```yaml
   image: "/images/uploads/2026/12/photo.jpg"
   ```

**Step 5: Build and Preview**

```bash
cd /Users/macmini2023/jooja_web_local/jooja-astro
npm run build
npm run preview
```

Open `http://localhost:4321/` to verify.

---

### **2.2 Managing Authors**

**Author File Structure** (`src/content/authors/noel.md`):
```yaml
---
name: "jooja!"
role: Writer & Director
photo: /images/charlesmingus.png
bio: "Founder of Jooja Advertising with extensive experience in copywriting, video editing, and design."
---
```

**Best Practices:**
- Use a single author file for company branding
- Update `name` to reflect company identity
- Point `photo` to a transparent PNG or SVG
- Keep `bio` concise (1-2 sentences)

**Adding Multiple Authors:**
Create additional `.md` files in `src/content/authors/` and reference them in post frontmatter.

---

### **2.3 Updating Navigation and Footer**

**File:** `src/data/navigation.json`

```json
{
  "header": [
    { "label": "Work", "href": "/work" },
    { "label": "News", "href": "/news" },
    { "label": "About", "href": "/about" }
  ],
  "footer": [
    {
      "heading": "Navigate",
      "links": [
        { "label": "Home", "href": "/" },
        { "label": "Work", "href": "/work" },
        { "label": "News", "href": "/news" },
        { "label": "About", "href": "/about" }
      ]
    },
    {
      "heading": "Follow",
      "links": [
        { "label": "RSS feed", "href": "/rss.xml", "target": "_blank" }
      ]
    },
    {
      "heading": "Elsewhere",
      "links": [
        { "label": "YouTube", "href": "https://www.youtube.com/@jooja" }
      ]
    }
  ],
  "legal": [
    { "label": "Privacy", "href": "/privacy" }
  ]
}
```

**Adding External Links:**
Use the `target` field to open in new tabs:
```json
{ "label": "YouTube", "href": "https://youtube.com/@jooja", "target": "_blank" }
```

---

### **2.4 Site-Wide Settings**

**File:** `src/data/site.json`

Key fields to maintain:
```json
{
  "name": "jooja!",
  "tagline": "Data-driven stories that move people.",
  "email": "web@jooja.com",
  "footerText": "Thanks for dropping by. Let's meet up and get started!",
  "url": "https://jooja.com",
  "social": [
    { "label": "YouTube", "href": "https://www.youtube.com/@jooja" }
  ]
}
```

**Critical:** Always use `https://jooja.com` (not `example.com`) in the `url` field to ensure correct canonical tags and sitemap generation.

---

## **3. Deployment Workflow**

### **3.1 Build Process**

```bash
# Navigate to project root
cd /Users/macmini2023/jooja_web_local/jooja-astro

# Clean previous build (optional but recommended)
rm -rf dist

# Build production site
npm run build

# Verify build output
ls -lh dist/
```

**Build Output:**
- `dist/` contains all static HTML, CSS, JS, and images
- `dist/sitemap.xml` auto-generated for SEO
- `dist/rss.xml` auto-generated for RSS feeds

### **3.2 Create Deployment Package**

```bash
# Navigate to dist folder
cd dist

# Remove macOS metadata files
find . -name ".DS_Store" -delete

# Create zip archive
zip -qr ../jooja-site.zip .

# Return to project root
cd ..

# Verify zip size
ls -lh jooja-site.zip
```

**Target Size:** 80-100MB (after image compression)

### **3.3 Upload to Hostinger**

**Method 1: Full Upload (Recommended for major updates)**

1. Log in to **Hostinger hPanel**
2. Go to **Files → File Manager**
3. Open `public_html/`
4. **Upload** `jooja-site.zip`
5. Right-click → **Extract** (ensure it extracts to `/public_html/`)
6. Delete `jooja-site.zip` from server

**Method 2: Selective Upload (For minor changes)**

Upload only changed files:
- Updated blog post: `dist/blog/YYYY-MM-DD-slug/index.html`
- Updated sitemap: `dist/sitemap.xml`
- Updated images: `dist/images/uploads/YYYY/MM/filename.jpg`

### **3.4 Post-Deployment Verification**

1. **Clear browser cache** or test in Incognito mode
2. **Check critical pages:**
   - `https://jooja.com/` (Home)
   - `https://jooja.com/work/` (Work)
   - `https://jooja.com/news/` (News)
   - `https://jooja.com/about/` (About)
3. **Verify sitemap:** `https://jooja.com/sitemap.xml`
4. **Test RSS feed:** `https://jooja.com/rss.xml`
5. **Check 301 redirects:** Visit old WordPress URLs to confirm they redirect

---

## **4. Image Management**

### **4.1 Image Optimization**

**Before Adding Images:**

Compress images to reduce file size:

```bash
# Navigate to uploads folder
cd /Users/macmini2023/jooja_web_local/jooja-astro/public/images/uploads

# Compress JPEGs (macOS built-in)
find . -type f \( -iname "*.jpg" -o -iname "*.jpeg" \) -print0 | while IFS= read -r -d '' f; do
  sips -Z 1600 -s format jpeg -s formatOptions 82 "$f" >/dev/null 2>&1
done

# Resize PNGs (keeps transparency)
find . -type f -iname "*.png" -print0 | while IFS= read -r -d '' f; do
  sips -Z 1600 "$f" >/dev/null 2>&1
done
```

**Image Size Guidelines:**
- **Maximum width:** 1600px
- **JPEG quality:** 82%
- **PNG:** Use for logos/graphics with transparency
- **WebP:** Preferred for modern browsers (if supported by workflow)

### **4.2 Image Organization**

**Folder Structure:**
```
public/images/uploads/
├── 2009/
│   ├── 05/
│   └── 07/
├── 2010/
│   ├── 02/
│   └── 06/
└── 2026/
    ├── 03/
    └── 12/
```

**Naming Convention:**
- Use descriptive names: `burger-king-google-home.jpg`
- Avoid spaces and special characters
- Use hyphens instead of underscores: `my-image.jpg` (not `my_image.jpg`)

### **4.3 Logo Management**

**File:** `public/images/jooja-logo.svg`

The logo uses CSS masking for theme-aware coloring:
- **Dark mode:** Renders in cream/white
- **Light mode:** Renders in dark gray/black

**To Update Logo:**
1. Replace `jooja-logo.svg` in `public/images/`
2. Ensure SVG uses `currentColor` or no fill (for theme inheritance)
3. Rebuild and redeploy

---

## **5. SEO and Analytics**

### **5.1 Sitemap Management**

**Auto-generated:** `dist/sitemap.xml`

**Submission to Google:**
1. Go to **Google Search Console**
2. Select property: `jooja.com`
3. Navigate to **Sitemaps**
4. Submit: `sitemap.xml`
5. Monitor for errors

**Common Issues:**
- **"URL not allowed" errors:** Check `src/data/site.json` → ensure `url` is `https://jooja.com` (not `example.com`)
- **Missing pages:** Verify posts have valid frontmatter and build successfully

### **5.2 Meta Tags and Descriptions**

**Per-Post SEO:**
```yaml
---
title: "Optimized Title with Keywords"
description: "Compelling 150-160 character summary for search results"
---
```

**Best Practices:**
- Include primary keyword in title
- Write unique descriptions for each post
- Use action-oriented language in descriptions

### **5.3 301 Redirects**

**File:** `public/.htaccess`

Maintains redirects from old WordPress URLs:
```apache
# Redirect old post URLs to new Astro URLs
RewriteRule ^we-just-turned-six/?$ /blog/2009-05-13-we-just-turned-six/ [R=301,L]
RewriteRule ^portfolio/(?:[^/]+/)?we-just-turned-six/?$ /blog/2009-05-13-we-just-turned-six/ [R=301,L]
```

**Adding New Redirects:**
1. Identify old URL pattern
2. Add `RewriteRule` to `.htaccess`
3. Upload updated `.htaccess` to `public_html/`

---

## **6. Maintenance Best Practices**

### **6.1 Regular Tasks**

**Weekly:**
- Check Google Search Console for crawl errors
- Monitor site performance (page load times)
- Review analytics for traffic patterns

**Monthly:**
- Update outdated content
- Fix broken links
- Compress new images before adding
- Backup `src/content/` folder

**Quarterly:**
- Review and update navigation menu
- Audit tags for consistency
- Check for Astro/Sarking template updates
- Verify all 301 redirects still work

### **6.2 Version Control**

**Git Workflow:**
```bash
# Check status
git status

# Stage changes
git add src/content/blog/2026-12-21-new-post.md
git add public/images/uploads/2026/12/

# Commit with descriptive message
git commit -m "Add new post: Your Post Title"

# Push to remote (if configured)
git push origin main
```

**What to Commit:**
- ✅ `src/` folder (all source files)
- ✅ `public/` folder (images, favicon, .htaccess)
- ✅ `package.json` and `astro.config.mjs`
- ❌ `dist/` folder (generated files)
- ❌ `node_modules/` folder (dependencies)
- ❌ `.DS_Store` files (macOS metadata)

**.gitignore** should include:
```
dist/
node_modules/
.DS_Store
*.zip
```

### **6.3 Backup Strategy**

**Local Backups:**
```bash
# Create timestamped backup
cp -r /Users/macmini2023/jooja_web_local/jooja-astro \
      /Users/macmini2023/jooja_web_local/jooja-astro-backup-$(date +%Y%m%d)
```

**Cloud Backups:**
- Push Git repository to GitHub/GitLab
- Store `public/images/uploads/` in cloud storage (Google Drive, Dropbox)

### **6.4 Security**

**File Permissions:**
- Local files: `644` (rw-r--r--) for files, `755` (rwxr-xr-x) for folders
- Hostinger files: Verify via File Manager → right-click → Permissions

**Image Uploads:**
- Only upload `.jpg`, `.png`, `.webp`, `.svg` files
- Never upload `.php`, `.exe`, or executable files
- Scan images for malware before uploading

**Dependencies:**
```bash
# Check for outdated packages
npm outdated

# Update dependencies (test thoroughly after)
npm update
```

---

## **7. Troubleshooting**

### **7.1 Common Issues**

**Issue: Build fails with "Invalid content reference"**
```
[ERROR] [content] Invalid content reference: entry "about" references "ines-calloway" in collection "authors", but that entry does not exist.
```

**Solution:**
1. Check `src/content/pages/about.md` frontmatter
2. Update `author` field to match existing author ID (e.g., `"noel"`)
3. Rebuild

**Issue: Images not showing**
- Verify image exists in `public/images/uploads/YYYY/MM/`
- Check frontmatter path matches actual file location
- Ensure file permissions are `644`
- Clear browser cache

**Issue: 404 errors on old URLs**
- Verify `.htaccess` exists in `public_html/`
- Check redirect rules match old URL patterns
- Ensure `.htaccess` has correct permissions (`644`)

**Issue: Sitemap shows "example.com" URLs**
- Open `src/data/site.json`
- Update `"url"` field to `"https://jooja.com"`
- Rebuild and redeploy

### **7.2 Debug Commands**

```bash
# Check for broken image references
grep -r "image:" src/content/blog/ | grep "example.com"

# Verify sitemap URLs
head -20 dist/sitemap.xml

# Check .htaccess exists in build
ls -la dist/.htaccess

# List all authors
ls src/content/authors/

# Find posts referencing deleted author
grep -r "author: \"ines-calloway\"" src/content/
```

---

## **8. Advanced Customization**

### **8.1 Adding New Page Types**

**Step 1: Create Page Template**

Create `src/pages/custom.astro`:
```astro
---
import Base from "../layouts/Base.astro";
---

<Base title="Custom Page">
  <main>
    <h1>Custom Content</h1>
  </main>
</Base>

<style>
  /* Page-specific styles */
</style>
```

**Step 2: Add to Navigation**

Update `src/data/navigation.json` to include the new page.

### **8.2 Custom Components**

**Creating a Reusable Component:**

Create `src/components/CustomCard.astro`:
```astro
---
interface Props {
  title: string;
  description: string;
  href: string;
}

const { title, description, href } = Astro.props;
---

<a href={href} class="custom-card">
  <h3>{title}</h3>
  <p>{description}</p>
</a>

<style>
  .custom-card {
    display: block;
    padding: 1rem;
    border: 1px solid var(--color-border);
    border-radius: 0.5rem;
    text-decoration: none;
  }
</style>
```

**Using the Component:**

In any page:
```astro
---
import CustomCard from "../components/CustomCard.astro";
---

<CustomCard 
  title="My Card" 
  description="Description text" 
  href="/target-page" 
/>
```

### **8.3 Modifying Styles**

**Global Styles:**
Edit `src/styles/global.css` for site-wide changes.

**Component Styles:**
Each `.astro` file has a `<style>` block for scoped styles.

**CSS Variables:**
The Sarking template uses CSS variables for theming:
```css
:root {
  --color-text: #f5f1e8;
  --color-background: #0a0e14;
  --color-accent: #d4af37;
  --font-display: Georgia, serif;
}
```

---

## **9. Performance Optimization**

### **9.1 Image Optimization Checklist**

- [ ] Compress all images before upload (max 1600px width)
- [ ] Use WebP format where possible
- [ ] Add `loading="lazy"` to below-fold images
- [ ] Include descriptive `alt` text for accessibility

### **9.2 Build Optimization**

```bash
# Analyze bundle size
npm run build -- --analyze

# Check for unused dependencies
npm prune
```

### **9.3 Caching Strategy**

**Browser Caching:**
The Sarking template includes cache headers in `.htaccess`:
```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
</IfModule>
```

**Hostinger CDN:**
Enable Hostinger's CDN for faster global delivery:
1. hPanel → **Advanced** → **CDN**
2. Toggle **Enable CDN**
3. Purge cache after deployments

---

## **10. Migration and Recovery**

### **10.1 Restoring from Backup**

```bash
# Stop current project
cd /Users/macmini2023/jooja_web_local/

# Remove broken installation
rm -rf jooja-astro

# Restore from backup
cp -r jooja-astro-backup-20261221 jooja-astro

# Reinstall dependencies
cd jooja-astro
npm install

# Rebuild
npm run build
```

### **10.2 Moving to New Host**

1. Build site locally: `npm run build`
2. Upload `dist/` contents to new host's web root
3. Update DNS records to point to new host
4. Verify SSL certificate is active
5. Test all pages and redirects

---

## **Quick Reference**

### **Essential Commands**

```bash
# Navigate to project
cd /Users/macmini2023/jooja_web_local/jooja-astro

# Install dependencies (first time only)
npm install

# Build site
npm run build

# Preview locally
npm run preview

# Create deployment zip
cd dist && find . -name ".DS_Store" -delete && zip -qr ../jooja-site.zip . && cd ..

# Check file size
ls -lh jooja-site.zip

# Git workflow
git add .
git commit -m "Descriptive message"
git push
```

### **File Locations**

| Task | File Path |
|------|-----------|
| Add blog post | `src/content/blog/YYYY-MM-DD-slug.md` |
| Update author | `src/content/authors/noel.md` |
| Change navigation | `src/data/navigation.json` |
| Update site settings | `src/data/site.json` |
| Add images | `public/images/uploads/YYYY/MM/` |
| Update logo | `public/images/jooja-logo.svg` |
| Modify redirects | `public/.htaccess` |
| Global styles | `src/styles/global.css` |

### **URLs**

| Resource | URL |
|----------|-----|
| Live site | https://jooja.com |
| Local preview | http://localhost:4321 |
| Sitemap | https://jooja.com/sitemap.xml |
| RSS feed | https://jooja.com/rss.xml |
| JSON feed | https://jooja.com/feed.json |
| Google Search Console | https://search.google.com/search-console |

---

## **Support and Resources**

- **Astro Documentation:** https://docs.astro.build
- **Sarking Template Docs:** (Check template repository)
- **Hostinger Support:** https://www.hostinger.com/support
- **Markdown Guide:** https://www.markdownguide.org

---

**Last Updated:** December 21, 2026  
**Version:** 1.0  
**Maintained by:** jooja! Development Team