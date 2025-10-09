#!/bin/bash

# Fix apostrophes and quotes in all TSX files
find app -name "*.tsx" -type f -exec sed -i "s/Next\.js'/Next.js\\&apos;/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/don't/don\\&apos;t/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/can't/can\\&apos;t/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/won't/won\\&apos;t/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/it's/it\\&apos;s/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/you're/you\\&apos;re/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/we're/we\\&apos;re/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/they're/they\\&apos;re/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/that's/that\\&apos;s/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/what's/what\\&apos;s/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/here's/here\\&apos;s/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/there's/there\\&apos;s/g" {} \;
find app -name "*.tsx" -type f -exec sed -i "s/let's/let\\&apos;s/g" {} \;

# Fix quotes
find app -name "*.tsx" -type f -exec sed -i 's/"\([^"]*\)"/\\&ldquo;\1\\&rdquo;/g' {} \;

echo "React entities fixed!"
