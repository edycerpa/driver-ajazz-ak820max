const express = require('express');
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());

const cacheDir = path.join(__dirname, 'www');

const targets = {
	ajazz: 'https://ajazz.driveall.cn',
	config: 'https://config.driveall.cn',
	static: 'https://static.driveall.cn',
};

if (!fs.existsSync(cacheDir)) {
	fs.mkdirSync(cacheDir, { recursive: true });
}

app.use(async (req, res) => {
	let targetUrl = targets.ajazz;
	let localPath = req.path;
	let domainName = 'ajazz.driveall.cn';

	if (req.path.startsWith('/proxy/ajazz')) {
		targetUrl = targets.ajazz;
		localPath = req.path.replace('/proxy/ajazz', '');
		domainName = 'ajazz.driveall.cn';
	} else if (req.path.startsWith('/proxy/config')) {
		targetUrl = targets.config;
		localPath = req.path.replace('/proxy/config', '');
		domainName = 'config.driveall.cn';
	} else if (req.path.startsWith('/proxy/static')) {
		targetUrl = targets.static;
		localPath = req.path.replace('/proxy/static', '');
		domainName = 'static.driveall.cn';
	}

	if (!localPath.startsWith('/')) localPath = '/' + localPath;
	if (localPath === '' || localPath === '/') localPath = '/index.html';

	const localFile = path.join(cacheDir, domainName, localPath);

	// Check local cache
	if (fs.existsSync(localFile) && fs.statSync(localFile).isFile()) {
		const ext = path.extname(localFile);
		let contentType = 'application/octet-stream';
		if (ext === '.html') contentType = 'text/html; charset=utf-8';
		else if (ext === '.js')
			contentType = 'application/javascript; charset=utf-8';
		else if (ext === '.json') contentType = 'application/json; charset=utf-8';
		else if (ext === '.css') contentType = 'text/css; charset=utf-8';
		else if (ext === '.png') contentType = 'image/png';
		else if (ext === '.svg') contentType = 'image/svg+xml';

		res.setHeader('Content-Type', contentType);
		return res.sendFile(localFile);
	}

	try {
		const isJsonReq = localPath.endsWith('.json');
		const fetchUrl = `${targetUrl}${localPath}`;

		console.log(`[FETCHING] ${fetchUrl}`);

		const response = await axios({
			method: req.method,
			url: fetchUrl,
			responseType: 'arraybuffer',
			validateStatus: () => true, // Don't throw on 404
			headers: {
				Accept: req.headers.accept || '*/*',
				'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
			},
		});

		const contentType = response.headers['content-type'] || '';
		const isHtmlRes = contentType.includes('text/html');

		if (isJsonReq && isHtmlRes) {
			console.log(
				`[BLOCKED] 404 for missing translation: ${domainName}${localPath}`,
			);
			return res.status(404).json({ error: 'Not Found' });
		}

		let bodyBuffer = response.data;

		if (response.status === 200) {
			const savePath = path.join(cacheDir, domainName, localPath);
			const dir = path.dirname(savePath);
			if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

			let text = '';
			let modified = false;

			const ext = path.extname(localPath);
			if (ext === '.js' || ext === '.html' || ext === '.css' || ext === '') {
				text = bodyBuffer.toString('utf8');
				text = text
					.replace(/https:\/\/ajazz\.driveall\.cn/g, '/proxy/ajazz')
					.replace(/https:\/\/config\.driveall\.cn/g, '/proxy/config')
					.replace(/https:\/\/static\.driveall\.cn/g, '/proxy/static')
					.replace(/https:\\\/\\\/ajazz\.driveall\.cn/g, '\\/proxy\\/ajazz')
					.replace(/https:\\\/\\\/config\.driveall\.cn/g, '\\/proxy\\/config')
					.replace(/https:\\\/\\\/static\.driveall\.cn/g, '\\/proxy\\/static');
				bodyBuffer = Buffer.from(text, 'utf8');
				modified = true;
			}

			fs.writeFileSync(savePath, bodyBuffer);
			console.log(`[CACHED NEW] ${domainName}${localPath}`);
		}

		res.status(response.status);
		res.setHeader('Content-Type', contentType);
		res.end(bodyBuffer);
	} catch (err) {
		console.error(`[OFFLINE] Need internet to cache: ${targetUrl}${localPath}`);
		res.status(503).send('Offline Mode');
	}
});

const PORT = 8080;
app.listen(PORT, () => {
	console.log(
		`🚀 AJAZZ AK820MAX OFFLINE SERVER RUNNING: http://localhost:${PORT}`,
	);
});
