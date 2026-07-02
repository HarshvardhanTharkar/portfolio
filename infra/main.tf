terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
  required_version = ">= 1.3.0"
}

provider "aws" {
  region = var.aws_region
}

# ─── S3 BUCKET ─────────────────────────────────────────────────────────────

resource "aws_s3_bucket" "portfolio" {
  bucket = var.bucket_name

  tags = {
    Project = "portfolio"
    Owner   = "Harshvardhan"
  }
}

# Block all public access settings — we will allow via bucket policy below
resource "aws_s3_bucket_public_access_block" "portfolio" {
  bucket = aws_s3_bucket.portfolio.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

# Enable static website hosting
resource "aws_s3_bucket_website_configuration" "portfolio" {
  bucket = aws_s3_bucket.portfolio.id

  index_document {
    suffix = "index.html"
  }

  # SPA fallback — all 404s return index.html so React Router works
  error_document {
    key = "index.html"
  }
}

# Public read policy
resource "aws_s3_bucket_policy" "portfolio" {
  bucket = aws_s3_bucket.portfolio.id

  # Must wait for public access block to be applied first
  depends_on = [aws_s3_bucket_public_access_block.portfolio]

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "PublicReadGetObject"
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:GetObject"
        Resource  = "${aws_s3_bucket.portfolio.arn}/*"
      }
    ]
  })
}

# CORS — useful if your portfolio ever fetches external APIs
resource "aws_s3_bucket_cors_configuration" "portfolio" {
  bucket = aws_s3_bucket.portfolio.id

  cors_rule {
    allowed_headers = ["*"]
    allowed_methods = ["GET"]
    allowed_origins = ["*"]
    max_age_seconds = 3000
  }
}
