FROM ubuntu:latest
RUN apt-get update -y && \
    apt-get install apache2 -y && \
    rm -rf /var/www/html/* 
COPY . /var/www/html
EXPOSE 3000
ENTRYPOINT ["apache2ctl", "-D", "FOREGROUND"]