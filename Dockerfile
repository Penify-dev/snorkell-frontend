# Use the official Node.js v20 image as a base
FROM node:20

# Set the working directory to snorkell-frontend 
WORKDIR /snorkell-frontend

# Enable corepack for yarn v4 support
RUN corepack enable 

# Copy package.json, yarn.lock and .yarnrc.yml
COPY package.json yarn.lock .yarnrc.yml /snorkell-frontend/

# Set yarn version to stable v4
RUN yarn set version stable 

# Install dependencies
RUN yarn install --frozen-lockfile

# Copy the rest of the application code
COPY . /snorkell-frontend/

# Build the react app
RUN yarn build 

# Expost the port 
EXPOSE 3000
EXPOSE 35729

# Start the Vite preview server
CMD ["yarn", "vite", "preview"]