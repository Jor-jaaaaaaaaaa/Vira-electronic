FROM nginx:alpine

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/

# Copy static files
COPY Client/ /usr/share/nginx/html/
COPY Admin/ /usr/share/nginx/html/admin/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
