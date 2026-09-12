FROM nginx:alpine

# Install gettext for envsubst (used in entrypoint.sh)
RUN apk add --no-cache gettext

# Copy the Nginx configuration template
COPY nginx.conf /etc/nginx/nginx.conf.template
# Copy and make the entrypoint script executable
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Copy the static HTML/JS/CSS files
COPY html/ /usr/share/nginx/html

# Expose the HTTP port
EXPOSE 80

# Use the custom entrypoint to inject secrets at startup
ENTRYPOINT ["sh", "/entrypoint.sh"]
