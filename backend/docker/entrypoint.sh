#!/bin/sh
set -e

cd /var/www/html

ensure_env_file() {
    if [ ! -f .env ]; then
        if [ -f .env.docker ]; then
            cp .env.docker .env
        elif [ -f .env.example ]; then
            cp .env.example .env
        fi
    fi
}

run_setup() {
    ensure_env_file

    if [ -n "$APP_KEY" ] && [ "$APP_KEY" != "" ]; then
        sed -i "s|^APP_KEY=.*|APP_KEY=${APP_KEY}|" .env
    elif ! grep -q '^APP_KEY=base64:' .env 2>/dev/null; then
        php artisan key:generate --force --no-interaction
    fi

    echo "Waiting for MySQL at ${DB_HOST:-mysql}:${DB_PORT:-3306}..."
    until mysqladmin ping -h"${DB_HOST:-mysql}" -P"${DB_PORT:-3306}" -u"${DB_USERNAME:-root}" -p"${DB_PASSWORD:-root}" --silent 2>/dev/null; do
        sleep 2
    done
    echo "MySQL is ready."

    php artisan config:clear --no-interaction
    php artisan migrate --force --no-interaction
    php artisan db:seed --force --no-interaction
}

case "${1:-serve}" in
    test)
        ensure_env_file
        export APP_ENV=testing
        export DB_CONNECTION=sqlite
        export DB_DATABASE=:memory:
        export CACHE_STORE=array
        export SESSION_DRIVER=array
        export QUEUE_CONNECTION=sync
        shift
        exec php artisan test "$@"
        ;;
    artisan)
        ensure_env_file
        shift
        exec php artisan "$@"
        ;;
    shell)
        exec sh
        ;;
    serve)
        run_setup
        echo "Starting Laravel API on http://0.0.0.0:8000"
        exec php artisan serve --host=0.0.0.0 --port=8000
        ;;
    *)
        run_setup
        exec "$@"
        ;;
esac
