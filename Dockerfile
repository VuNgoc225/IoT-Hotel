FROM php:7.3-apache

# Setup timezone
ENV TZ=Asia/Saigon
ENV PATH="~/.composer/vendor/bin:${PATH}"
RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone
RUN echo "date.timezone=$TZ" >> /usr/local/etc/php/conf.d/default.ini

RUN apt-get update -y && apt-get upgrade -y && apt-get install -y --no-install-recommends apt-utils

RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

RUN apt-get install -y git curl npm make vim nano autoconf \
  zlib1g-dev libzip-dev default-mysql-client default-libmysqlclient-dev

RUN npm install -g npm@latest

RUN curl -sL https://deb.nodesource.com/setup_12.x | bash \
    && apt-get install nodejs -yq

RUN pecl install xdebug && docker-php-ext-enable xdebug
RUN echo 'zend_extension="/usr/local/lib/php/extensions/no-debug-non-zts-20151012/xdebug.so"' >> /usr/local/etc/php/php.ini
RUN echo 'xdebug.remote_port=9000' >> /usr/local/etc/php/php.ini
RUN echo 'xdebug.remote_enable=1' >> /usr/local/etc/php/php.ini
RUN echo 'xdebug.remote_connect_back=1' >> /usr/local/etc/php/php.ini

RUN pecl install -o -f redis \
&&  rm -rf /tmp/pear \
&&  docker-php-ext-enable redis

# ADD php.ini php.ini

# RUN cat php.ini > /usr/local/etc/php/php.ini

# Install PHP "gd" extension
RUN apt-get update
# RUN apt-get install -y libpng-dev libjpeg62-turbo-dev
# RUN docker-php-ext-configure gd --with-jpeg-dir=/usr/include/
# RUN docker-php-ext-install gd

# RUN apt-get install -y zlib1g-dev libicu-dev g++
# RUN apt-get install -y libcurl4-openssl-dev
# RUN docker-php-ext-install curl

# RUN docker-php-ext-configure intl
# RUN docker-php-ext-install intl
# RUN docker-php-ext-install gmp

 RUN docker-php-ext-install mysqli

 RUN docker-php-ext-install pdo pdo_mysql
#RUN docker-php-ext-install sockets
# RUN docker-php-ext-install opcache

# RUN apt-get install -y zlib1g-dev
# RUN docker-php-ext-install zip

RUN mkdir -p /var/www/mansions_smart_hotel

VOLUME /var/www/mansions_smart_hotel

ADD . /var/www/mansions_smart_hotel

WORKDIR /var/www/mansions_smart_hotel
