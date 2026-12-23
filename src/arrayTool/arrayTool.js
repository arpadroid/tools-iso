/**
 * Returns a new array with unique values.
 * @template T
 * @param {T[]} array - The input array.
 * @returns {T[]} - The array with unique values.
 */
export function arrayUnique(array) {
    return [...new Set(array)];
}

/**
 * Checks if an array is empty.
 * @param {any} array - The input array.
 * @returns {boolean} - True if the array is empty, false otherwise.
 */
export function arrayEmpty(array) {
    return Array.isArray(array) && array.length === 0;
}

/**
 * Converts each element in the array to a number.
 * @param {unknown[]} array - The input array.
 * @returns {number[]} - The array with each element converted to a number.
 */
export function arrayToNumbers(array) {
    return array.map(item => Number(item));
}

/**
 * Checks if two arrays are equal.
 * @param {unknown[]} array1 - The first array.
 * @param {unknown[]} array2 - The second array.
 * @returns {boolean} - True if the arrays are equal, false otherwise.
 */
export function areArraysEqual(array1, array2) {
    return array1.length === array2.length && array1.every((value, index) => value === array2[index]);
}

/**
 * Sorts an array of objects by a specified key.
 * @param {Record<string, unknown>[]} array - The input array.
 * @param {string | null} key - The key to sort by.
 * @param {string} direction - Use `asc` or `desc`.
 * @returns {Record<string, unknown>[]} - The sorted array.
 */
export function sortObjectArrayByKey(array, key, direction = 'asc') {
    if (!key) return array;
    return array.sort((itemA, itemB) => {
        const aVal = String(itemA[key]);
        const bVal = String(itemB[key]);
        if (aVal < bVal) return direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return direction === 'asc' ? 1 : -1;
        return 0;
    });
}

/**
 * Searches an array of objects for a query within specified fields and returns the results.
 * @param {Record<string, unknown>[]} array - The input array.
 * @param {unknown | string} query - Text or value to match.
 * @param {string[]} searchFields - Object keys to inspect while matching.
 * @returns {Record<string, unknown>[]} Matching objects, or a shallow copy when empty.
 */
export function searchObjectArray(array = [], query, searchFields = ['name']) {
    if (!query) return [...array];
    return array.filter(item =>
        searchFields.some(field =>
            item[field]?.toString().toLowerCase().includes(query.toString().toLowerCase())
        )
    );
}

/**
 * Paginates an array.
 * @param {unknown[]} array - The input array.
 * @param {number} perPage - The number of items per page.
 * @param {number} page - The current page.
 * @returns {unknown[]} - The paginated array.
 */
export function paginateArray(array = [], perPage = 10, page = 1) {
    const start = (page - 1) * perPage;
    return array.slice(start, start + perPage);
}
