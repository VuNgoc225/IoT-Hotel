## Install docker
https://docs.docker.com/engine/install/

## Install docker-compose
https://docs.docker.com/compose/install/

## Start php backend server

docker-compose up -d

## First time setup
make init-app

## Start backend server
make dev

## Start frontend server
make front

## Start MQTT listener
make mqtt

## Start websocket server
make socket

## Mysql dump

```
mysqldump -u root -p mansions_smart_hotel devices > db-backup.sql
mysqldump -u root -p mansions_smart_hotel device_topics > db-backup.sql
mysql -u root -p mansions_smart_hotel < db-backup.sql
```

## Debug

write this code on line you want to set breakpoint. `ls` to show list of variables

\Psy\Shell::debug(get_defined_vars());

## Deploy production

```
	cp .env.production .env
	cp ./frontend/.env.production ./frontend/.env
	docker-compose exec web composer install
	docker-compose exec web php artisan db:wipe
	docker-compose exec db bash -c 'mysql -uroot -p1 mansions_smart_hotel < db-backup.sql'
	docker-compose exec web php artisan key:generate
	docker-compose exec web php artisan migrate
	docker-compose exec web php artisan db:seed
	docker-compose exec web php artisan storage:link

  make deploy
```