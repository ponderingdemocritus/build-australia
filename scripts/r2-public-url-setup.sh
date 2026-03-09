# Quick Fix: Use R2.dev Public URL
# Since wrangler doesn't support R2 public access setup via CLI,
# we'll use a different approach

# Option 1: Enable R2.dev subdomain via dashboard
# 1. Go to https://dash.cloudflare.com/ 
# 2. R2 > build-australia-images > Settings > Public Access
# 3. Enable "R2.dev subdomain"
# 4. Copy the URL (e.g., https://pub-xxx.r2.dev)
# 5. Update client/.env with that URL

# Option 2: Create a simple redirect/_redirects rule
# Add to client/public/_redirects:
# /api/images/* https://<your-r2-bucket-url>/:splat 200

# Option 3: Use local images for now (fallback works!)
# The cdnUrl() function falls back to local paths when CDN is not configured
# So the site works fine with images served from /public folder

echo "Checking current _redirects file..."
cat client/public/_redirects 2>/dev/null || echo "No _redirects file found"
