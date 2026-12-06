FROM node:24

WORKDIR /usr/src/app

COPY package.json yarn.lock ./

# El build necesita TypeScript y los tipos, que son dependencias de desarrollo
RUN yarn install --frozen-lockfile

COPY . .

RUN yarn build

CMD [ "yarn", "start" ]

EXPOSE 3000
