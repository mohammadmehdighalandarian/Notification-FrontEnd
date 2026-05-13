#!/bin/sh
set -e

# Emit the more_clear_headers directive only when the headers-more module is
# compiled in. Without it the directive is unknown and nginx refuses to start.
if nginx -V 2>&1 | grep -q 'headers-more\|ngx_http_headers_more_filter_module'; then
    export SERVER_HEADER_DIRECTIVE="more_clear_headers 'Server';"
else
    export SERVER_HEADER_DIRECTIVE=""
fi

# Substitute only the three known placeholders; all nginx $variables that lack
# braces are left untouched by envsubst when a variable list is supplied.
envsubst '${SERVER_HEADER_DIRECTIVE} ${BACKEND_ORIGIN} ${CSP_CONNECT_SRC}' \
    < /etc/nginx/templates/default.conf.template \
    > /etc/nginx/conf.d/default.conf

# Generate the runtime env.js from the template.
envsubst \
    < /usr/share/nginx/html/assets/env/env.template.js \
    > /usr/share/nginx/html/assets/env/env.js

exec "$@"
