FROM php:8.4-fpm-trixie

ARG HOST_USER_ID=1000
ARG HOST_GROUP_ID=1000

ENV TZ=Asia/Ho_Chi_Minh
ENV PATH="/home/basicuser/.composer/vendor/bin:${PATH}"

RUN ln -snf "/usr/share/zoneinfo/${TZ}" /etc/localtime \
    && echo "${TZ}" > /etc/timezone \
    && echo "date.timezone=${TZ}" > /usr/local/etc/php/conf.d/timezone.ini \
    && apt-get update \
    && apt-get install -y --no-install-recommends \
        git curl make vim nano unzip zip libzip-dev default-mysql-client \
    && docker-php-ext-install mysqli pdo_mysql zip pcntl \
    && pecl install redis \
    && docker-php-ext-enable redis \
    && rm -rf /var/lib/apt/lists/* /tmp/pear

COPY --from=composer:2.11 /usr/bin/composer /usr/local/bin/composer

RUN groupadd --gid "${HOST_GROUP_ID}" basicuser \
    && useradd --create-home --no-log-init --shell /bin/bash \
        --uid "${HOST_USER_ID}" --gid basicuser basicuser \
    && mkdir -p /var/www/mansions_smart_hotel /home/basicuser/.composer \
    && chown -R basicuser:basicuser /var/www/mansions_smart_hotel /home/basicuser/.composer

USER basicuser
WORKDIR /var/www/mansions_smart_hotel

COPY --chown=basicuser:basicuser composer.json composer.lock ./
RUN composer install --no-interaction --prefer-dist --no-scripts

COPY --chown=basicuser:basicuser . .

VOLUME /var/www/mansions_smart_hotel
