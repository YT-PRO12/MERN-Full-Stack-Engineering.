# MERN engineering regression cases

- Reject non-array inventory inputs and malformed inventory rows.
- Guard accumulated totals against unsafe integer precision.
- Invalid API payloads must not mutate stored state.
- Keep error responses consistent across malformed JSON and validation failures.
- Test repeated requests for isolation between app instances.

Review note: these are regression expectations, not evidence of an executed test run.
