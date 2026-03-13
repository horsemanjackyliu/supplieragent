// xsenv.loadEnv() MUST be the very first call before any other imports
import xsenv from '@sap/xsenv';
xsenv.loadEnv();  // loads .env locally (VCAP_SERVICES etc.); no-op in Cloud Foundry

import express from 'express';
import cds from '@sap/cds';

// In @sap/cds v8, cds.serve().on(port) was removed.
// Use .in(expressApp) to register CAP services, then listen explicitly.
// CF injects PORT; fallback to 4004 for local dev.
const app = express();
const port = parseInt(process.env.PORT ?? '4004', 10);

(cds as any).serve('all').in(app).then(() => {
    app.listen(port, () => {
        console.log(`[server] CAP server listening on port ${port}`);
    });
}).catch((err: Error) => {
    console.error('[server] Failed to start CAP server:', err);
    process.exit(1);
});
