FROM php:7.3-fpm
ARG HOST_USER_ID
ARG HOST_GROUP_ID

RUN echo "HOST_USER_ID: $HOST_USER_ID"
RUN echo "HOST_GROUP_ID: $HOST_GROUP_ID"

# Setup timezone
ENV TZ=Asia/Saigon
ENV PATH="/home/basicuser/.composer/vendor/bin:${PATH}"
RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone
RUN echo "date.timezone=$TZ" >> /usr/local/etc/php/conf.d/default.ini

RUN apt-get update -y && apt-get upgrade -y\
    && apt-get install -y sudo\
    && apt-get install -y --no-install-recommends apt-utils\
    && apt-get install -y procps \
    && apt-get install zip unzip

RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

RUN apt-get install -y git curl npm make vim nano autoconf \
    zlib1g-dev libzip-dev default-mysql-client default-libmysqlclient-dev

RUN npm install -g npm@latest

RUN curl -sL https://deb.nodesource.com/setup_12.x | bash \
    && apt-get install nodejs -yq

RUN pecl install xdebug && docker-php-ext-enable xdebug
RUN echo 'xdebug.remote_port=9000' >> /usr/local/etc/php/php.ini
RUN echo 'xdebug.remote_enable=1' >> /usr/local/etc/php/php.ini
RUN echo 'xdebug.remote_connect_back=1' >> /usr/local/etc/php/php.ini

RUN pecl install -o -f redis \
    &&  rm -rf /tmp/pear \
    &&  docker-php-ext-enable redis

# ADD php.ini php.ini

# RUN cat php.ini > /usr/local/etc/php/php.ini

# Install PHP "gd" extension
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

# RUN docker-php-ext-install opcache

# RUN apt-get install -y zlib1g-dev
RUN docker-php-ext-install zip
RUN docker-php-ext-install pcntl

# avoid using root user to resolve permisson deny problem
# Fix Permission deny
RUN groupadd -g $HOST_GROUP_ID basicuser \
    && useradd -r -u $HOST_USER_ID -g basicuser basicuser

RUN echo '%sudo ALL=(ALL) NOPASSWD:ALL' >> /etc/sudoers

RUN usermod -a -G sudo basicuser

RUN mkdir -p /var/www/mansions_smart_hotel
RUN chown -R basicuser:basicuser /var/www/mansions_smart_hotel

RUN mkdir -p /home/basicuser/.composer
RUN chown -R basicuser:basicuser /home/basicuser/.composer

RUN mkdir -p /home/basicuser/.config
RUN chown -R basicuser:basicuser /home/basicuser/.config

USER basicuser

VOLUME /var/www/mansions_smart_hotel

WORKDIR /var/www/mansions_smart_hotel

# Cache composer install data and don't break if there are no necessary changes
COPY composer.json /var/www/mansions_smart_hotel
COPY composer.lock /var/www/mansions_smart_hotel
RUN composer install --no-scripts

COPY --chown=basicuser:basicuser . /var/www/mansions_smart_hotel
