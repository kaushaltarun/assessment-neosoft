FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

# run the compiled JS
CMD ["node", "dist/index.js"]



# # Step 1: Use an official Node.js image
# FROM node:18-alpine

# # Step 2: Set working directory
# WORKDIR /app

# # Step 3: Copy package.json and package-lock.json first (for caching)
# COPY package*.json ./

# # Step 4: Install dependencies
# RUN npm install

# # Install netcat for wait-for-it.sh
# RUN apk add --no-cache netcat-openbsd bash

# # Step 5: Copy source code
# COPY . .

# # Step 6: Build TypeScript
# ##RUN npm run build
# RUN chmod +x wait-for-it.sh

# # Step 7: Expose the backend port (from .env)
# EXPOSE ${PORT}

# # # Step 8: Start the app
# # CMD ["npm", "start"]
# CMD ["node", "dist/.js"]

