dev:
	docker-compose up -d
	docker-compose exec web php -S 0.0.0.0:3000 -t /var/www/mansions_smart_hotel/public

socket:
	docker-compose exec web php artisan websockets:serve --port=6001

socket-daemon:
	docker-compose exec -T web bash -c 'php artisan websockets:serve --port=6001 >> storage/logs/websocket-standard.log &'

front:
	docker-compose exec frontend bash -c "npm install && npm rebuild node-sass && npm run start"

front-bash:
	docker-compose exec frontend bash

front-deploy:
	docker-compose exec frontend bash -c "npm install && npm rebuild node-sass && npm run build"

kill:
	docker-compose kill

docker-start:
	docker-compose up -d
	docker-compose exec web composer install
	docker-compose exec web php artisan migrate

docker-down:
	docker-compose down

docker-build:
	docker-compose build

init-app:
	cp .env.example .env
	cp ./frontend/.env.example ./frontend/.env
	docker-compose exec web composer install
	docker-compose exec web php artisan db:wipe
	docker-compose exec db bash -c 'mysql -uroot -p1 mansions_smart_hotel < db-backup.sql'
	docker-compose exec web php artisan key:generate
	docker-compose exec web php artisan migrate
	docker-compose exec web php artisan db:seed
	docker-compose exec web php artisan storage:link

env:
	cp .env.example .env
	sed -i -e "s/DB_HOST=127.0.0.1/DB_HOST=db/g" .env.example
	sed -i -e "s/REDIS_HOST=127.0.0.1/REDIS_HOST=redis/g" .env.example

create-env:
	cp .env.example .env
	sed -i -e "s/DB_HOST=db/DB_HOST=127.0.0.1/g" .env
	sed -i -e "s/REDIS_HOST=redis/REDIS_HOST=127.0.0.1/g" .env

bash:
	docker-compose exec web bash

docker-connect:
	docker-compose exec web bash

docker-init:
	docker-compose exec web make init-app
	rm -rf node_modules
	npm install

init-db-full:
	make autoload
	docker-compose exec web php artisan migrate:fresh
	docker-compose exec web php artisan db:seed
	# docker-compose exec web php artisan passport:install

queue:
	docker-compose exec --env LOG_CHANNEL=queue web php artisan queue:work --daemon --tries=1 --timeout=0

mqtt:
	docker-compose exec web php artisan mqtt:listen

server:
	docker-compose exec -T web bash -c "php artisan server:start &"

mqtt-daemon:
	docker-compose exec -T web bash -c 'php artisan mqtt:listen >> storage/logs/mqtt-listener-standard.log &'

docker-link-storage:
	docker-compose exec web php artisan storage:link

init-db:
	make autoload
	docker-compose exec web php artisan migrate:fresh

log:
	tail -f "storage/logs/laravel-$$(date +'%Y-%m-%d').log"

# log:
# 	tail -f "storage/logs/laravel.log"

log-queue:
	tail -f storage/logs/queue.log

pull:
	git checkout develop
	git pull origin develop
	git checkout -

rebase:
	git checkout develop
	git pull origin develop
	git checkout -
	git rebase develop

test-js:
	npm test

test-php:
	vendor/bin/phpcs --standard=phpcs.xml && vendor/bin/phpmd app text phpmd.xml

test:
	docker-compose exec web ./vendor/bin/phpunit --coverage-html ./coverage

test-doc:
	docker-compose exec web ./vendor/bin/phpunit --testdox --coverage-html ./coverage

test-fail:
	docker-compose exec web ./vendor/bin/phpunit --order-by=defects --stop-on-failure

test-file:
	docker-compose exec web ./vendor/bin/phpunit $(MAKECMDGOALS)

test-file-fail:
	docker-compose exec web ./vendor/bin/phpunit --order-by=defects --stop-on-failure $(MAKECMDGOALS)

fix-code-php:
	docker-compose exec web make test-php;vendor/bin/phpcbf

fix-code-js:
	docker-compose exec web npm run lint-fix

fix-code-css:
	docker-compose exec web npm run style-lint-fix

fix-code:
	make fix-code-php; true
	make fix-code-css; true
	make fix-code-js; true

tinker:
	docker-compose exec web php artisan tinker

build:
	npm run dev

watch:
	npm run watch

docker-watch:
	docker-compose exec web make watch

autoload:
	docker-compose exec web composer dump-autoload

cache:
	docker-compose exec web php artisan cache:clear && php artisan view:clear

route:
	docker-compose exec web php artisan route:list

chown:
	sudo chown -R $(USER):$(USER) .

ssh:
	ssh -o IdentitiesOnly=yes -i ~/.ssh/id_rsa luan_nguyen@34.126.117.148

production:
	docker-compose -f docker-compose-production.yml up --build
	make front-deploy

production-init-app:
	docker-compose exec web composer install
	docker-compose exec web php artisan db:wipe
	docker-compose exec db bash -c 'mysql -uroot -p1 mansions_smart_hotel < db-backup.sql'
	docker-compose exec web php artisan key:generate
	docker-compose exec web php artisan migrate
	docker-compose exec web php artisan db:seed
	docker-compose exec web php artisan storage:link

deploy:
	sed -i -e "s+http://localhost:8000/api/+http://34.126.117.148:81/api/+g" swagger.yml
	docker-compose -f docker-compose-production.yml kill
	docker-compose -f docker-compose-production.yml up -d
	make front-deploy
	make server

# deploy:
# 	ssh $(u)@$(h) "mkdir -p $(dir)"
# 	rsync -avhzL --delete \
# 				--no-perms --no-owner --no-group \
# 				--exclude .git \
# 				--exclude .idea \
# 				--exclude .env \
# 				--exclude laravel-echo-server.json \
# 				--exclude oauth-public.key \
# 				--exclude storage/*.key \
# 				--exclude node_modules \
# 				--exclude /vendor \
# 				--exclude bootstrap/cache \
# 				--exclude storage/logs \
# 				--exclude storage/framework \
# 				--exclude storage/app \
# 				--exclude public/storage \
# 				--exclude .env.example \
# 				. $(u)@$(h):$(dir)/
