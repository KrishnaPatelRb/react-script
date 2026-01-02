FROM node:18-alpine

WORKDIR /app

COPY dist ./dist
COPY server.js .

RUN npm install express
RUN npm install cors

EXPOSE 8080
CMD ["node", "server.js"]

