# Use a lightweight Node.js image
FROM node:20-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files first (better for caching)
COPY package.json package-lock.json* ./

# Install only production dependencies
RUN npm ci --only=production

# Copy source code
COPY src ./src

# Set environment variable for port
ENV PORT=3000

# Expose port 3000 to host
EXPOSE 3000

# Start the app
CMD ["node", "src/index.js"]