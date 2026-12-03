import { web } from "./app/web.js"

const port = process.env.APP_PORT || 3000

web.listen(port, () => {
	console.info(`Running on port ${port}...`)
})