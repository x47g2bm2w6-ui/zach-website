# Zach Totaro Photography Portfolio

A beautiful, modern photography portfolio built with Next.js and Tailwind CSS, optimized for Vercel deployment.

## Features

- 🎨 Stunning, minimal dark theme design
- 📱 Fully responsive on all devices
- 🖼️ Photo gallery with lightbox viewer
- 🎭 Smooth animations with Framer Motion
- ⚡ Optimized images with Next.js Image
- 📧 Contact form ready for integration
- 🔍 SEO optimized

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

### 3. Add Your Photos

Replace the placeholder Unsplash images in `components/Gallery.tsx` with your own photos:

**Option A: Use local images**
1. Add your photos to the `/public/photos` folder
2. Update the `photos` array in `components/Gallery.tsx`:

```typescript
const photos = [
  {
    src: '/photos/your-photo-1.jpg',
    alt: 'Description of your photo',
    category: 'Landscape',
  },
  // ... more photos
]
```

**Option B: Use cloud-hosted images**
1. Upload photos to a service like Cloudinary, Imgix, or keep using Unsplash
2. Add the domain to `next.config.js`:

```javascript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'your-image-host.com',
    },
  ],
}
```

### 4. Customize Content

- **Hero Section**: Edit `components/Hero.tsx` to change the headline and tagline
- **About Section**: Update `components/About.tsx` with your bio and stats
- **Contact Info**: Modify `components/Contact.tsx` with your email and social links
- **Metadata**: Update `app/layout.tsx` for SEO title and description

## Deploy to Vercel

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Photography portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Click "Deploy" (Vercel auto-detects Next.js settings)
5. Wait for deployment to complete (~1-2 minutes)

### Step 3: Connect Your Namecheap Domain

#### On Vercel:
1. Go to your project → Settings → Domains
2. Add your domain (e.g., `zachtotaro.com`)
3. Vercel will show you DNS records to configure

#### On Namecheap:
1. Log in to Namecheap → Domain List → Manage your domain
2. Go to "Advanced DNS"
3. Delete existing records and add:

| Type | Host | Value | TTL |
|------|------|-------|-----|
| A | @ | 76.76.21.21 | Automatic |
| CNAME | www | cname.vercel-dns.com | Automatic |

4. Wait 10-30 minutes for DNS propagation
5. Vercel will automatically provision an SSL certificate

## Contact Form Integration

The contact form is ready to be connected to a backend. Options:

1. **Formspree** (easiest): Add your form endpoint
2. **EmailJS**: Client-side email sending
3. **Vercel API Routes**: Create `/app/api/contact/route.ts`

## Tech Stack

- [Next.js 14](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Lucide React](https://lucide.dev/) - Icons
- [Vercel](https://vercel.com/) - Hosting

## License

All photos are your own property. Code is MIT licensed.

---

Made with ❤️ for capturing beautiful moments.
