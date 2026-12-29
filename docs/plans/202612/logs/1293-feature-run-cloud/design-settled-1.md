## Settled questions

- Q-E. Does a woken Claude session read an answer pushed from this machine?
  - Settled: A) Check it in the plan's first-task probe, beside the start route.
  - Step: 5
  - Reason: The check costs one step inside a probe the plan runs anyway, while shipping without it risks a replacement session at every pause a woken session misses.
  - Evidence: ladder:cost
- Q-F. How long does a reclaimed Claude session take to continue when woken?
  - Settled: A) Measure it during the first managed cloud run, with no separate probe.
  - Step: 5
  - Reason: The answer changes no design element, so a separate probe would spend hours of waiting on a time-only figure.
  - Evidence: ladder:cost
