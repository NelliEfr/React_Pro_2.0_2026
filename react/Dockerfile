FROM node:24.19.0-alpine3.23 AS builder

WORKDIR /app

COPY . .

RUN npm ci && npm run build


FROM my-nginx:0.0.1

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

ENTRYPOINT [ "/script.sh" ]