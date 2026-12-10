# Anonymous error diagnostics

1. Open the private Google spreadsheet and choose Extensions > Apps Script. Paste all of Code.gs into the new bound project. Do not modify the existing hosting or proxy GAS.
2. Run setupErrorLogger once and authorize Sheets access. Run testErrorLogger to create one TEST row.
3. Deploy > New deployment > Web app, execute as owner, access Anyone if allowed by account policy. Copy the /exec URL. Do not share the spreadsheet.
4. Set KAZU_ERROR_LOG_ENDPOINT in src/services/diagnostics/errorReporter.js and rebuild all deployed HTML artifacts. Until then the client sends nothing. Verify a real client error appears in Errors.

Only allowlisted categories, status, version, transport and count are transmitted; no raw message, URLs, search terms, IDs, tokens, stack, or user identifiers. Settings allows disabling collection. Best-effort background POST with duplicate aggregation; no guarantee of delivery. Receiver limits 100 rows/min, 3000/day and 20,000 log rows; no automatic deletion. Public endpoint accepts untrusted reports within limits. Cross-origin iframe errors and pre-mount failures are not guaranteed observable.
