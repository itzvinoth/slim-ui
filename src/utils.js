let idCounter = 0

// Returns a unique DOM id. Used instead of Vue's private _uid.
export function uniqueId (prefix) {
	idCounter++
	return prefix + "-" + idCounter
}
