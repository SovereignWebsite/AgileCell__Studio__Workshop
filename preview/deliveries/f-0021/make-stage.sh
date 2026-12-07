#!/usr/bin/env bash
# stage.js, the stage page's one script (lead, 12:24 UTC 7 Dec): vault-reader.js with its exports made local, then
# player.js, in one scope. Edit the two sources, then run: bash make-stage.sh
set -euo pipefail
cd "$(dirname "$0")"
{ echo "// stage.js: built by make-stage.sh from vault-reader.js and player.js; edit those, not this file."
  echo "'use strict';"
  echo "(() => {"
  sed -e 's/^export //' vault-reader.js | grep -v "^'use strict';"
  sed -e "s/^'use strict';//" player.js
  echo "})();"; } > stage.js
node --check stage.js
