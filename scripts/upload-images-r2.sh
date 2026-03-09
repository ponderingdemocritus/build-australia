#!/bin/bash
# Upload all images to Cloudflare R2

BUCKET="build-australia-images"
PUBLIC_DIR="client/public"

echo "🚀 Uploading images to R2 bucket: $BUCKET"
echo ""

# Function to determine content type
get_content_type() {
    case "${1##*.}" in
        jpg|jpeg) echo "image/jpeg" ;;
        png) echo "image/png" ;;
        svg) echo "image/svg+xml" ;;
        ico) echo "image/x-icon" ;;
        gif) echo "image/gif" ;;
        webp) echo "image/webp" ;;
        *) echo "application/octet-stream" ;;
    esac
}

# Counters
total=0
success=0
failed=0

# Upload each image
for file in "$PUBLIC_DIR"/*.{jpg,jpeg,png,svg,ico,gif,webp}; do
    # Check if file exists (handles case when no matches)
    [ -e "$file" ] || continue
    
    filename=$(basename "$file")
    content_type=$(get_content_type "$filename")
    
    echo -n "📤 Uploading: $filename ... "
    
    if wrangler r2 object put "$BUCKET/$filename" --file="$file" --content-type="$content_type" --cache-control="public, max-age=31536000" --remote 2>&1 | grep -q "Upload complete"; then
        echo "✅"
        ((success++))
    else
        echo "❌"
        ((failed++))
    fi
    
    ((total++))
done

echo ""
echo "📊 Upload Summary:"
echo "   Total: $total files"
echo "   Success: $success files"
echo "   Failed: $failed files"
echo ""
echo "🌐 Next steps:"
echo "   1. Configure custom domain for bucket"
echo "   2. Update PUBLIC_CDN_URL in .env"
echo "   3. Rebuild and deploy"
