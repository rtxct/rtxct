FROM node:26-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

COPY ./build/ ./build/
COPY ./package.json ./
COPY ./yarn.lock ./

RUN npm i -g yarn
RUN yarn install --production=true --frozen-lockfile

EXPOSE 3000

CMD ["node", "./build"]
