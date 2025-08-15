# Dockerfile in ./frontend
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# For Next.js, 'npm run dev' is typical for development
EXPOSE 3000
CMD ["npm", "run", "dev"]