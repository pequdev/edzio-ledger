A claim whose `source.url` is not a valid URL crashes the whole table. Render such a source as plain text (no link),
keep rendering the rest of the table, and report it to the host once per such claim through `onEvent` as
`{ type: 'error', message }`.
