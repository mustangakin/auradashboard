import express from 'express';
import { google } from 'googleapis';

const router = express.Router();

// GET /api/call-logs
router.get('/', async (_req, res) => {
	const spreadsheetId = process.env.GOOGLE_SHEET_ID;
	const keyFilePath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH;
	const range = process.env.GOOGLE_SHEET_RANGE;

	if (!spreadsheetId || !keyFilePath || !range) {
		return res.status(500).json({
			error: 'Missing required environment variables. Ensure GOOGLE_SHEET_ID, GOOGLE_SERVICE_ACCOUNT_KEY_PATH, and GOOGLE_SHEET_RANGE are set.',
		});
	}

	try {
		const auth = new google.auth.GoogleAuth({
			keyFile: keyFilePath,
			scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
		});

		const sheets = google.sheets({ version: 'v4', auth });

		let values;
		try {
			const response = await sheets.spreadsheets.values.get({
				spreadsheetId,
				range,
			});
			values = response.data.values || [];
		} catch (apiErr) {
			return res.status(502).json({
				error: 'Failed to fetch data from Google Sheets API',
				detail: apiErr?.message || String(apiErr),
			});
		}

		if (!Array.isArray(values) || values.length === 0) {
			return res.json([]);
		}

		// First row as headers -> sanitize to keys
		const headersRaw = values[0];
		const headers = headersRaw.map((h) =>
			String(h || '')
				.trim()
				.toLowerCase()
				.replace(/\s+/g, '_')
				.replace(/[^a-z0-9_]/g, '_')
		);

		let data = [];
		try {
			data = values.slice(1).map((rowArr) => {
				const obj = {};
				headers.forEach((key, idx) => {
					obj[key] = rowArr?.[idx] ?? '';
				});
				return obj;
			});
		} catch (parseErr) {
			return res.status(500).json({
				error: 'Failed to parse sheet data',
				detail: parseErr?.message || String(parseErr),
			});
		}

		return res.json(data);
	} catch (err) {
		return res.status(500).json({
			error: 'Unexpected server error while processing call logs',
			detail: err?.message || String(err),
		});
	}
});

export default router;


