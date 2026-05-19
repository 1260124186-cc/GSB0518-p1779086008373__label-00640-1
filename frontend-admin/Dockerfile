# Multi-arch Dockerfile - 支持 ARM 和 X86
FROM nginx:alpine

# 删除默认配置
RUN rm -f /etc/nginx/conf.d/default.conf

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy source code to nginx html directory
COPY src/ /usr/share/nginx/html/

# Set proper permissions and ownership
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chmod -R 755 /usr/share/nginx/html && \
    chmod 644 /usr/share/nginx/html/*.html && \
    chmod 644 /usr/share/nginx/html/css/*.css && \
    chmod 644 /usr/share/nginx/html/js/*.js

# 验证文件存在
RUN ls -la /usr/share/nginx/html/ && \
    test -f /usr/share/nginx/html/index.html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
