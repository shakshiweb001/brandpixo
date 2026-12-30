#!/bin/sh
# Re-renders every drawn picture the site uses, one job at a time (one browser at a time keeps memory use low).
#   sh art/render-all.sh             everything
#   sh art/render-all.sh stops pixo  only these jobs, see jobs.mjs
cd "$(dirname "$0")" || exit 1
all="stops stops-phone ride-1 ride-2 ride-3 ride-4
  ride-phone-1 ride-phone-2 ride-phone-3 ride-phone-4 pixo"
for job in ${@:-$all}; do
  echo "== $job"
  node render.mjs "$job" || echo "FAILED $job"
done
