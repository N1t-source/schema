# API versioning

The conceptual public base is `/api/v1`.

## Stay within v1 when

- Adding optional response fields.
- Adding optional filters or sort modes.
- Adding endpoints without changing existing contracts.
- Expanding enumerations only when clients already tolerate unknown values.

## Create v2 when

- Removing or renaming fields.
- Changing field meaning, identifier semantics, authentication, or error contracts.
- Replacing pagination behavior.
- Changing entitlement or playback-token expectations.

Run old and new versions during a dated migration window. Instrument version usage, publish migration examples, and sunset only after supported clients have moved.

Every endpoint contract must document role, request, response, validation, errors, pagination, idempotency, audit sensitivity, rate limits, and a user-facing failure message.
