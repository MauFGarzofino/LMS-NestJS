import { Request, Response, NextFunction } from 'express';

export function limitUploadSize(maxBytes: number, label = 'archivo') {
	return (req: Request, res: Response, next: NextFunction) => {
		const length = parseInt(req.headers['content-length'] || '0', 10);

		if (length > maxBytes) {
			const maxMB = Math.round(maxBytes / (1024 * 1024));
			return res.status(413).json({
				statusCode: 413,
				message: `El ${label} excede el tamaño máximo permitido (${maxMB} MB).`,
				error: 'UploadError',
			});
		}
		next();
	};
}