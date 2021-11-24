all: test

test:
	npm test

lint:
	node --check lib/*.js bin/*.js

start:
	node bin/duckboard.js --port 8080
