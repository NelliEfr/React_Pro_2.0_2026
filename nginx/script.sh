#!/usr/bin/env bash

set -euo pipefail

echo "window.projectVars = {" >> env.js

for var in "${!VITE_APP_@}"; do
    printf "    %s: '%s',\n" "$var" "${!var}" >> env.js
done

echo "};" >> env.js

echo "Generated env.js"
echo "$(cat env.js)"

mv env.js /usr/share/nginx/html

echo "Start nginx..."

nginx -g 'daemon off;'