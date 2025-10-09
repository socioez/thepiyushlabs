#!/bin/bash

echo "🚀 ThePiyushLabs - Push to GitHub"
echo "=================================="
echo ""
echo "Repository: https://github.com/socioez/thepiyushlabs.git"
echo ""
echo "⚠️  You need a GitHub Personal Access Token to push."
echo ""
echo "📝 Get your token here: https://github.com/settings/tokens/new"
echo "   - Note: ThePiyushLabs Deploy"
echo "   - Scope: ✅ repo"
echo ""
read -p "Enter your GitHub token: " TOKEN
echo ""

if [ -z "$TOKEN" ]; then
    echo "❌ No token provided. Exiting."
    exit 1
fi

echo "📦 Pushing to GitHub..."
cd /home/code/thepiyushlabs
git push https://$TOKEN@github.com/socioez/thepiyushlabs.git main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo ""
    echo "🎉 View your repository: https://github.com/socioez/thepiyushlabs"
    echo ""
    echo "🚂 Next steps:"
    echo "   1. Go to https://railway.app"
    echo "   2. Deploy from GitHub repo"
    echo "   3. Add PostgreSQL database"
    echo "   4. Set environment variables"
    echo "   5. Deploy!"
else
    echo ""
    echo "❌ Push failed. Please check:"
    echo "   - Token is correct"
    echo "   - Token has 'repo' scope"
    echo "   - Repository exists: https://github.com/socioez/thepiyushlabs"
fi
