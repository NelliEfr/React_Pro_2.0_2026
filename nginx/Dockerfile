FROM nginx:1.31.3-alpine

COPY ./script.sh /script.sh

COPY ./nginx.conf /etc/nginx/nginx.conf

RUN apk update && apk add bash


RUN chmod u+x /script.sh

EXPOSE 80

ENTRYPOINT [ "/script.sh" ]