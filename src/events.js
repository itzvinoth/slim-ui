export default class Events {
	// Vue is passed in from the plugin's install() so that the library uses
	// the application's Vue instead of bundling its own copy.
	constructor (Vue) {
		this.eventBus = new Vue()
	}

	on (name, callback) {
		return this.eventBus.$on(name, callback)
	}

	emit (name, data) {
		return this.eventBus.$emit(name, data)
	}

	off (name, callback) {
		return this.eventBus.$off(name, callback)
	}
}
