FROM node:16-bullseye

WORKDIR /app

COPY . .

RUN npm install mongoose
RUN npm install express
RUN npm install nodemon

EXPOSE 3000

CMD [ "npm","start" ]