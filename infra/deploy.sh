#!/bin/bash
set -e

BUCKET=$(terraform output -raw bucket_name)

echo "▶ Building React app..."
cd ..
npm run build

echo "▶ Uploading to s3://$BUCKET ..."
aws s3 sync dist/ s3://$BUCKET --delete

echo "✅ Done!"
terraform -chdir=infra output website_url
