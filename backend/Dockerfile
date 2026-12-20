FROM php:8.2-apache

# Extension PDO MySQL (absente de l'image php de base)
RUN docker-php-ext-install pdo pdo_mysql

# Seul index.php est copie : les .sql ne doivent JAMAIS etre telechargeables
COPY index.php /var/www/html/index.php

EXPOSE 80