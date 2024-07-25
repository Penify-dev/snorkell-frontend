# Use an official Node runtime as a parent image
FROM node:20.15.1

# Set the working directory in the container to /app
RUN mkdir /app
WORKDIR /app

# Add `/app/node_modules/.bin` to $PATH
ENV PATH /app/node_modules/.bin:$PATH

# Copy package.json and yarn.lock (if available)
COPY package.json yarn.lock ./

# Install any needed packages specified in package.json
RUN yarn install

# Copy the rest of the current directory contents into the container at /app
COPY . .

# Build the project for production.
RUN yarn build

# Expose the port your app runs on
EXPOSE 3000
EXPOSE 35729

# For serving static files, use a simple server like serve
# RUN yarn global add serve

# Set the command to start the app
# CMD [ "yarn", "start" ]

# Then, use serve to serve the build directory
CMD [ "yarn", "dlx", "serve", "-s", "build" ]