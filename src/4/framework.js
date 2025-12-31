const http = require('http')
const url = require('url')
class App {
    constructor() {
        this.middlewares = []
        this.routes = []
    }
    use(mw) {
        this.middlewares.push(mw)
    }
    register(method, path, handler) {
        this.routes.push({ method, path, handler })
    }
    get(path, handler) { this.register('GET', path, handler) }
    post(path, handler) { this.register('POST', path, handler) }
    put(path, handler) { this.register('PUT', path, handler) }
    patch(path, handler) { this.register('PATCH', path, handler) }
    delete(path, handler) { this.register('DELETE', path, handler) }
    runMiddlewares(req, res, list, index, finalHandler) {
        if (index < list.length) {
            list[index](req, res, () => this.runMiddlewares(req, res, list, index + 1, finalHandler))
        } else {
            finalHandler()
        }
    }
    listen(port, onStart) {
        const server = http.createServer((req, res) => {
            const parsed = url.parse(req.url, true)
            req.query = parsed.query || {}
            req.params = {}

            res.status = (code) => { res.statusCode = code; return res }
            res.send = (data) => {
                if (typeof data === 'string') return res.end(data)
                res.setHeader('Content-Type', 'text/plain; charset=utf-8')
                res.end(String(data))
            }
            res.json = (obj) => {
                res.setHeader('Content-Type', 'application/json; charset=utf-8')
                res.end(JSON.stringify(obj))
            }
            const route = this.routes.find(r => {
                if (r.method !== req.method) return false
                const routeParts = r.path.split('/')
                const urlParts = parsed.pathname.split('/')
                if (routeParts.length !== urlParts.length) return false
                req.params = {}
                for (let i = 0; i < routeParts.length; i++) {
                    if (routeParts[i].startsWith(':')) {
                        req.params[routeParts[i].slice(1)] = urlParts[i]
                    } else if (routeParts[i] !== urlParts[i]) {
                        return false
                    }
                }
                return true
            })
            if (!route) return res.status(404).send('Not Found')
            try {
                this.runMiddlewares(req, res, this.middlewares, 0, () => {
                    route.handler(req, res)
                })
            } catch {
                res.status(500).send('Internal Server Error')
            }
        })

        server.listen(port, onStart)
    }
}
module.exports = App