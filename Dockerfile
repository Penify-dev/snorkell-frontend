# Use an official Node runtime as a parent image
FROM node:20.11.1

# Set the working directory in the container to /app
WORKDIR /app

# Add `/app/node_modules/.bin` to $PATH
ENV PATH /app/node_modules/.bin:$PATH

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install any needed packages specified in package.json
RUN yarn install

# Copy the rest of the current directory contents into the container at /app
COPY . .

# Build the project for production.
RUN yarn build
EXPOSE 3000
EXPOSE 35729
# Set the command to start the app
CMD [ "yarn", "start" ]
