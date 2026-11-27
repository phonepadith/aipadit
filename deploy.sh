#!/bin/sh
# Sync this folder to the server and rebuild the container.
set -e
HOST=${HOST:-administrator@202.137.130.114}
DIR=${DIR:-/home/administrator/aipadit}
rsync -az --delete --exclude node_modules --exclude dist --exclude .git ./ "$HOST:$DIR/"
ssh "$HOST" "cd $DIR && docker compose -p aipadit up -d --build && docker compose -p aipadit ps"
