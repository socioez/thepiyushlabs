#!/bin/bash

# Start the video processing worker in the background (show logs)
echo "🎬 Starting video processing worker..."
npm run worker &

# Wait a moment for worker to start
sleep 2

# Start the Next.js server
echo "🚀 Starting Next.js server..."
node_modules/.bin/next start
