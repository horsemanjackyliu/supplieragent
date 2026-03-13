import type { Request, Response, NextFunction } from 'express';

/**
 * XSUAA auth middleware.
 * - In Cloud Foundry (VCAP_SERVICES present and non-empty): verifies the JWT against XSUAA.
 * - Locally (no VCAP_SERVICES): skips verification so developers can call APIs without a token.
 */
export async function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
        res.status(401).json({ error: 'Missing or invalid Authorization header' });
        return;
    }

    const vcap = process.env.VCAP_SERVICES;
    if (vcap && vcap !== '{}') {
        // Running in CF — verify the JWT using @sap/xssec v4
        try {
            await verifyXsuaaToken(authHeader.substring(7));
        } catch (err: any) {
            res.status(401).json({ error: `Token verification failed: ${err.message}` });
            return;
        }
    }
    // Locally: skip verification
    next();
}

async function verifyXsuaaToken(jwt: string): Promise<void> {
    // @sap/xssec v4 API: createSecurityContext(service, { jwt })
    const xssec = await import('@sap/xssec');
    const xsenv = await import('@sap/xsenv');

    const services = (xsenv as any).default.getServices({ xsuaa: { tag: 'xsuaa' } });
    const xsuaaCredentials = services.xsuaa;

    // v4: create a Service instance, then call createSecurityContext
    const { XsuaaService } = xssec as any;
    const service = new XsuaaService(xsuaaCredentials);

    await (xssec as any).createSecurityContext(service, { jwt });
}
