# Use a lightweight Node.js image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install only production dependencies
RUN npm ci --only=production

# Copy source code
COPY public ./public
COPY server.js ./server.js

# Set environment variable for port
ENV PORT=8080

# Expose port 8080
EXPOSE 8080

# Start the app
CMD ["npm", "start"]