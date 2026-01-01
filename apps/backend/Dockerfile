FROM node:18

WORKDIR /app
COPY package*.json ./
RUN npm install --include=dev
COPY . .
EXPOSE 3001
CMD ["npm", "run", "start"]