## Description

Backend application for manage contact. User can register & login, create contacts and add addresses for each contact.

## Tech Stack

Node.js, Express.js, MySQL, Prisma

## API Spesification

Look at docs directory, there are specifications for all API

## Setup Project

```bash
# install dependencies
$ npm install

# make one database in mysql

# uncomment DATABASE_URL at .env and set database connection

# comment DB_ROOT_PASSWORD & DB_NAME at .env

# run migration & generate prisma client (+ insert migration name, ex: create_all_tables)
$ npx prisma migrate dev

# set APP_PORT at .env

# run project
$ npm run dev

# run tests
$ npm run test
```

### With Docker

```bash
# install dependencies
# replace ${PWD} with your project directory, ex: D:\Code\my-app
$ docker run --rm -it -v "${PWD}:/app" -w /app node:24-slim npm i

# comment DATABASE_URL at .env

# uncomment DB_ROOT_PASSWORD & DB_NAME at .env and set the value that you use

# run migration & generate prisma client (+ insert migration name, ex: create_all_tables)
$ docker compose exec app npx prisma migrate dev

# set APP_PORT at .env

# this app also use phpmyadmin as database administration tool
# expose port: 8080, check docker-compose.yml

# build image & run container
docker compose up --build

# run tests
docker compose exec app npx jest -i
```