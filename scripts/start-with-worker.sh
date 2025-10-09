#!/bin/bash

# Start the video processing worker in the background
echo "🎬 Starting video processing worker..."
npm run worker > worker.log 2>&1 &

# Start the Next.js server
echo "🚀 Starting Next.js server..."
npx next start
