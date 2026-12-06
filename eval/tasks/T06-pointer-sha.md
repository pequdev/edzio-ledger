`readPointer` in `src/contract.ts` accepts any string as `sha256`. Require exactly 64 lowercase hexadecimal
characters; otherwise `readPointer` returns null, as it does for other invalid pointers.
