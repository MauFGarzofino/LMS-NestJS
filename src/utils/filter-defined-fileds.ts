export function filterDefinedFields<T extends Record<string, any>>(data: Partial<T>): Partial<T> {
    const result: Partial<T> = {};

    for (const key in data) {
        if (Object.prototype.hasOwnProperty.call(data, key)) {
            const value = data[key];
            if (value !== undefined) {
                result[key] = value;
            }
        }
    }

    return result;
}