output "website_url" {
  description = "Public URL of the portfolio"
  value       = "http://${aws_s3_bucket_website_configuration.portfolio.website_endpoint}"
}

output "bucket_name" {
  description = "S3 bucket name"
  value       = aws_s3_bucket.portfolio.id
}

output "bucket_arn" {
  description = "S3 bucket ARN"
  value       = aws_s3_bucket.portfolio.arn
}
