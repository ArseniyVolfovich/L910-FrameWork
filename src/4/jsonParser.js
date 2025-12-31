module.exports = function jsonParser(req, res, next) {
    const hasBody = req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH';
    if (!hasBody) return next();
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => {
        if (!data) { req.body = {}; return next(); }
        try {
            req.body = JSON.parse(data);
            next();
        } catch {
            res.status(400).send('Invalid JSON');
        }
    });
};