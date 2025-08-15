# Use an official lightweight Node.js image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy only package files first (better layer caching)
COPY package*.json ./

# Install dependencies
RUN npm ci --omit=dev   # use npm install if not using package-lock.json

# Copy application source
COPY . .

# Expose the backend port
EXPOSE 8000

# Run the app
CMD ["npm", "run", "start"]
