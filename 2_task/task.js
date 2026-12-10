function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    const copy = Array.isArray(obj) ? [] : {};

    for (const key of Object.keys(obj)) {
        copy[key] = deepClone(obj[key]);
    }

    return copy;
}