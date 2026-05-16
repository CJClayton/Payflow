.PHONY: install build lint test run run-api run-web docker-up docker-down

install:
	npm install

build:
	npm run build

lint:
	npm run lint

test:
	npm test

run:
	npm run dev:api & npm run dev:web

run-api:
	npm run dev:api

run-web:
	npm run dev:web

docker-up:
	docker compose up --build

docker-down:
	docker compose down
