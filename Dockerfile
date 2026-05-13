# Stage 1: Build the Angular app
FROM node:latest as build

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json to install dependencies
COPY package*.json ./

#Run clean install of dependencies
RUN npm ci

#Install Angular CLI globally
RUN npm install -g @angular/cli
# Copy the rest of the app
COPY . .

# Build the Angular app for production
RUN npm run build --configuration=production

# Stage 2: Serve the Angular app with NGINX
FROM art.behsacorp.com:5000/docker/infra/tools/nginx/nginx-unprivileged:latest as runtime

# Set working directory
WORKDIR /usr/share/nginx/html

# Copy built Angular app from Stage 1
COPY --from=build /app/dist/mini-web-notification/browser /usr/share/nginx/html

# Store the nginx config as a template so docker-entrypoint.sh can substitute
# environment variables (BACKEND_ORIGIN, CSP_CONNECT_SRC, SERVER_HEADER_DIRECTIVE)
# before nginx reads it. The final conf lands at the standard include path.
COPY ./nginx.conf /etc/nginx/templates/default.conf.template

# Entrypoint script: detects headers-more module, runs envsubst on the nginx
# template and on env.template.js, then execs nginx.
COPY ./docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Make sure NGINX can write to required folders
RUN chmod 777 -R /usr/share/nginx/html/assets/env \
    && chmod 777 -R /var/cache/nginx \
    && chmod 777 -R /var/run

# Expose port 8080
EXPOSE 8080

ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
