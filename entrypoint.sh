#!/bin/sh
set -e

# Generate nginx.conf from the template, replacing $BACKEND_URL
envsubst '$BACKEND_URL' < /etc/nginx/nginx.conf.template > /etc/nginx/nginx.conf

# Inject the backend API_SECRET into app.js
if [ -n "$API_SECRET" ]; then
    sed -i "s|const API_KEY = \"[^\"]*\"|const API_KEY = \"$API_SECRET\"|g" /usr/share/nginx/html/app.js
fi

# Inject the LDAP_API_KEY into login.js
if [ -n "$LDAP_API_KEY" ]; then
    sed -i "s|const LDAP_API_KEY = \"[^\"]*\"|const LDAP_API_KEY = \"$LDAP_API_KEY\"|g" /usr/share/nginx/html/login.js
fi

# Start Nginx in the foreground
nginx -g 'daemon off;'