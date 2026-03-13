import cds from '@sap/cds';

/**
 * Returns the supplier code mapped to the given user ID.
 * Throws if no mapping exists — the caller should surface this as a 403/404.
 */
export async function getSupplierCodeForUser(userId: string): Promise<string> {
    const db = await cds.connect.to('db');
    const { UserSupplier } = (db as any).entities('supplier.agent');
    const row = await db.run(
        (cds.ql as any).SELECT.one(UserSupplier).where({ userId })
    );
    if (!row) {
        throw new Error(`No supplier mapping found for user "${userId}". Contact your administrator.`);
    }
    return row.supplierCode as string;
}

/**
 * Returns the contact email for the given supplier code.
 * Throws if no mapping exists.
 */
export async function getContactEmailForSupplier(supplierCode: string): Promise<string> {
    const db = await cds.connect.to('db');
    const { UserSupplier } = (db as any).entities('supplier.agent');
    const row = await db.run(
        (cds.ql as any).SELECT.one(UserSupplier).where({ supplierCode })
    );
    if (!row) {
        throw new Error(`No contact email found for supplier code "${supplierCode}".`);
    }
    return row.contactEmail as string;
}
