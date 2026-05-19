# Stage 1: Build the Angular app
FROM art.behsacorp.com:5000/node:latest as build

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json to install dependencies

COPY package*.json ./

#Run clean install of dependencies
#RUN npm ci

#Install Angular CLI globally
RUN npm install -f --cache --verbose --registry=https://art.behsacorp.com/artifactory/api/npm/npmjs/


# Copy the rest of the app
COPY . .

# Build the Angular app for production
RUN npm run build --configuration=production

# Stage 2: Serve the Angular app with NGINX
FROM art.behsacorp.com:5000/docker/infra/tools/nginx/nginx-unprivileged:latest as runtime
USER root
# Set working directory
WORKDIR /usr/share/nginx/html

# Copy built Angular app from Stage 1
COPY --from=build /app/dist/mini-web-notification/browser /usr/share/nginx/html

# Copy custom NGINX config
COPY ./nginx.conf /etc/nginx/conf.d/default.conf


# Make sure NGINX can write to required folders
RUN chmod 777 -R /usr/share/nginx/html/assets/env \
    && chmod 777 -R /var/cache/nginx \
    && chmod 777 -R /var/run
RUN chmod 777 -R /etc/nginx/    
USER 1001
# Expose port 8080
EXPOSE 8080

# Replace env.template.js with actual env.js at container startup
CMD ["/bin/sh", "-c", "envsubst < /usr/share/nginx/html/assets/env/env.template.js > /usr/share/nginx/html/assets/env/env.js && exec nginx -g 'daemon off;'"]
