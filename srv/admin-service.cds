using supplier.agent from '../db/schema';

service AdminService @(path: '/admin', requires: 'Admin') {
    entity UserSupplier as projection on agent.UserSupplier;
}
