import slugify from 'slugify';

export function generateSlug(input: string): string {
	return slugify(input, {
		lower: true,
		trim: true,
		strict: true, // elimina caracteres no alfanuméricos
		remove: /[*+~.()'"!:@¿?,¡´`%&]/g,
	});
}