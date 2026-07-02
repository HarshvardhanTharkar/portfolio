variable "aws_region" {
  description = "AWS region to deploy into"
  type        = string
  default     = "ap-south-1"   # Mumbai — closest to you
}

variable "bucket_name" {
  description = "S3 bucket name — must be globally unique across all AWS accounts"
  type        = string
  default     = "harshvardhanutharkar"
}
