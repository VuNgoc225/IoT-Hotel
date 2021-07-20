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