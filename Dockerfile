# Start with a base image that has Node.js installed
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files first (for better caching)
COPY package*.json ./

# Install dependencies inside the container
RUN npm install

# Copy the rest of your application code
COPY . .

# Tell Docker your app uses port 3000
EXPOSE 3000

# Command to run when container starts
CMD ["npm", "start"]
