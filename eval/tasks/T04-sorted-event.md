Report sorting to the host: whenever the sort changes, call `onEvent` with `{ type: 'sorted', column, direction }`,
where `column` is the column id and `direction` is 'asc', 'desc', or null when sorting is removed. Add the event to
the `LedgerEvent` type.
