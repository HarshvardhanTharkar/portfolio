# Harshvardhan Tharkar — Portfolio

> Full Stack & DevOps Engineer Portfolio  
> Built with React 19 + Vite + Tailwind CSS + Framer Motion

---

## Design Analysis & Improvements Over Reference

**What the reference (Vanshika's portfolio) does well:**
- Dark theme ✓  
- Card-based layout ✓

**What this portfolio does better:**
| Area | Reference | This Portfolio |
|---|---|---|
| Personality | Generic dark cards | Terminal aesthetic, code-inspired UI |
| Recruiter clarity | Front-end only signal | DevOps + Cloud + MERN immediately clear |
| Hero | Static text | Animated floating terminal card |
| Signature element | None | Interactive CI/CD pipeline visualization |
| Typography | System default | Space Grotesk display + Inter body |
| Palette | Flat dark | Multi-layered depth with cyan/indigo accents |
| Projects | Simple cards | Tech breakdown + key achievements + category badges |
| Responsiveness | Basic | Full mobile → 4K with scroll animations |

---

## Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky nav with mobile drawer
│   │   ├── SectionHeader.jsx   # Reusable animated section heading
│   │   └── LoadingSpinner.jsx  # Suspense fallback
│   ├── sections/
│   │   ├── Hero.jsx            # Animated hero + floating terminal card
│   │   ├── About.jsx           # 4 pillar cards + quick stats
│   │   ├── Experience.jsx      # Timeline-style work history
│   │   ├── Projects.jsx        # 3 premium project cards
│   │   ├── DevOps.jsx          # SIGNATURE: Interactive pipeline viz
│   │   ├── Skills.jsx          # 6 grouped skill categories
│   │   ├── Achievements.jsx    # Stats + IEEE leadership
│   │   └── Contact.jsx         # CTA + social links + footer
│   ├── hooks/
│   │   └── useInView.js        # Intersection Observer for scroll animations
│   ├── utils/
│   │   └── data.js             # All content (single source of truth)
│   ├── App.jsx                 # Root with React.lazy code splitting
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind + global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## Installation & Development

### 1. Create the Vite project

```bash
npm create vite@latest portfolio -- --template react
cd portfolio
```

### 2. Copy all project files
Replace all generated files with the files in this repository.

### 3. Install dependencies

```bash
npm install framer-motion react-icons
npm install -D tailwindcss postcss autoprefixer
```

### 4. Initialize Tailwind (if not already configured)

```bash
npx tailwindcss init -p
```

The `tailwind.config.js` and `postcss.config.js` are already provided.

### 5. Run development server

```bash
npm run dev
```

Open http://localhost:5173

---

## Production Build

```bash
npm run build
npm run preview   # Test production build locally
```

Build output lands in `dist/`. The Vite config applies:
- **Manual chunk splitting**: vendor, motion, icons into separate chunks
- **Tree shaking**: only imported icons and components are bundled
- **Asset hashing**: cache-busted filenames for every release

---

## AWS S3 + CloudFront Deployment

### Step 1 — Create S3 bucket

```bash
aws s3 mb s3://harshvardhan-portfolio --region ap-south-1

aws s3 website s3://harshvardhan-portfolio \
  --index-document index.html \
  --error-document index.html
```

### Step 2 — Bucket policy (public read)

```bash
aws s3api put-bucket-policy \
  --bucket harshvardhan-portfolio \
  --policy '{
    "Version": "2012-10-17",
    "Statement": [{
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::harshvardhan-portfolio/*"
    }]
  }'
```

### Step 3 — Build & upload

```bash
npm run build
aws s3 sync dist/ s3://harshvardhan-portfolio --delete
```

### Step 4 — Create CloudFront distribution

```bash
aws cloudfront create-distribution \
  --origin-domain-name harshvardhan-portfolio.s3-website.ap-south-1.amazonaws.com \
  --default-root-object index.html
```

Note the **Distribution Domain Name** from the output (e.g. `d1234.cloudfront.net`).

### Step 5 — Custom error page for SPA routing

In the AWS Console → CloudFront → Error pages:
- HTTP error code: **403** → Response page: `/index.html` → HTTP Response Code: **200**
- HTTP error code: **404** → Response page: `/index.html` → HTTP Response Code: **200**

### Step 6 — Invalidate cache after each deploy

```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

---

## Optional: Custom Domain

### With Route 53

```bash
# Request ACM certificate (must be in us-east-1 for CloudFront)
aws acm request-certificate \
  --domain-name harshvardhan.dev \
  --validation-method DNS \
  --region us-east-1

# After validation, attach to CloudFront distribution via Console or CLI
# Then create Route 53 A record → Alias → CloudFront distribution
```

---

## Automate with Terraform (matches your skill set)

```hcl
# main.tf — S3 + CloudFront IaC
resource "aws_s3_bucket" "portfolio" {
  bucket = "harshvardhan-portfolio"
}

resource "aws_s3_bucket_website_configuration" "portfolio" {
  bucket = aws_s3_bucket.portfolio.id
  index_document { suffix = "index.html" }
  error_document { key = "index.html" }
}

resource "aws_cloudfront_distribution" "portfolio" {
  origin {
    domain_name = aws_s3_bucket_website_configuration.portfolio.website_endpoint
    origin_id   = "S3-portfolio"
    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "http-only"
      origin_ssl_protocols   = ["TLSv1.2"]
    }
  }
  enabled             = true
  default_root_object = "index.html"
  default_cache_behavior {
    allowed_methods        = ["GET", "HEAD"]
    cached_methods         = ["GET", "HEAD"]
    target_origin_id       = "S3-portfolio"
    viewer_protocol_policy = "redirect-to-https"
    forwarded_values {
      query_string = false
      cookies { forward = "none" }
    }
  }
  restrictions {
    geo_restriction { restriction_type = "none" }
  }
  viewer_certificate {
    cloudfront_default_certificate = true
  }
}
```

```bash
terraform init
terraform plan
terraform apply
```

---

## Performance Decisions

| Technique | What it does |
|---|---|
| `React.lazy` + `Suspense` | Below-fold sections load on demand — Hero TTI is ~0ms of JS overhead |
| Vite `manualChunks` | Framer Motion (large) in own chunk; cached separately |
| `useInView` (IntersectionObserver) | Scroll animations use native browser API, zero library cost |
| `once: true` in observer | Observer disconnects after first trigger — no recurring callbacks |
| Google Fonts with `display=swap` | No render blocking; text visible immediately |
| `will-change` only on animated elements | GPU layers only where needed |
| `prefers-reduced-motion` respected | Animations disabled for accessibility |
| SVG favicon | Tiny, crisp at any DPI |

Target: **Lighthouse 95+ performance, 100 accessibility, 100 best practices**

---

## Content Customization

All content lives in `src/utils/data.js`. To update:

1. **Resume content** → Edit `EXPERIENCES`, `PROJECTS`, `ACHIEVEMENTS`
2. **Skills** → Edit `SKILL_GROUPS`
3. **Navigation** → Edit `NAV_LINKS`
4. **GitHub/LinkedIn URLs** → Search for `harshvardhantharkar` and replace

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 11 |
| Icons | React Icons 5 |
| Fonts | Space Grotesk + Inter (Google Fonts) |
| Deployment | AWS S3 + CloudFront |
| IaC | Terraform |

---

*Built to impress MERN, DevOps, Cloud, and Internship recruiters.*
