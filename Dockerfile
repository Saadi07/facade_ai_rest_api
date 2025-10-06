FROM node:14

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

EXPOSE 5000

ENV ADDRESS=0.0.0.0 PORT=5000

CMD ["npm", "start"]