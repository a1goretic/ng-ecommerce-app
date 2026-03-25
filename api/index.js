export default async (req, res) => {
    const { reqHandler } = await import('../dist/ng-ecommerce-app/server/server.mjs');
    return reqHandler(req, res);
};