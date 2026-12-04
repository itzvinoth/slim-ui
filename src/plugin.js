import Button from "./components/Button.vue"
import Checkbox from "./components/Checkbox.vue"
import Form from "./components/Form.vue"
import Input from "./components/Input.vue"
import Radio from "./components/Radio.vue"
import Switch from "./components/Switch.vue"
import Loader from "./components/Loader.vue"
import Modal from "./components/Modal.vue"
import Toast from "./components/Toast.vue"
import RadioGroup from "./components/RadioGroup.vue"
import TinyTabs from "./components/TinyTabs.vue"
import MultiSelect from "./components/MultiSelect.vue"
import OTP from "./components/OTP.vue"
import DataTable from "./components/DataTable.vue"
import tooltip from "./directives/tooltip"
import Events from "./events"

export default class SlimUI {}

SlimUI.install = install
SlimUI.Toast = class ToastClass {
	constructor (eventBus, Vue) {
		this.eventBus = eventBus
		this.component = this.mountComponent(eventBus, Vue)

		// Orientation constants.
		this.TOP_LEFT = this.component.orientations.TOP_LEFT
		this.TOP_CENTER = this.component.orientations.TOP_CENTER
		this.TOP_RIGHT = this.component.orientations.TOP_RIGHT
		this.BOTTOM_LEFT = this.component.orientations.BOTTOM_LEFT
		this.BOTTOM_CENTER = this.component.orientations.BOTTOM_CENTER
		this.BOTTOM_RIGHT = this.component.orientations.BOTTOM_RIGHT
	}

	mountComponent (eventBus, Vue) {
		let ToastConstructor = Vue.extend(Toast)
		let instance = new ToastConstructor({
			propsData: {
				eventBus: eventBus
			}
		})

		instance.$mount()
		document.body.appendChild(instance.$el)
		return instance
	}

	open (options) {
		this.eventBus.$emit("su-toast", { ...options })
	}

	success (options) {
		this.eventBus.$emit("su-toast", { ...options, type: this.component.types.SUCCESS })
	}

	error (options) {
		this.eventBus.$emit("su-toast", { ...options, type: this.component.types.ERROR })
	}

	info (options) {
		this.eventBus.$emit("su-toast", { ...options, type: this.component.types.INFO })
	}

	warning (options) {
		this.eventBus.$emit("su-toast", { ...options, type: this.component.types.WARNING })
	}

	loading (options) {
		this.eventBus.$emit("su-toast", { ...options, type: this.component.types.LOADING })
	}
}

const components = {
	[Button.name]: Button,
	[Checkbox.name]: Checkbox,
	[Form.name]: Form,
	[Input.name]: Input,
	[Radio.name]: Radio,
	[Switch.name]: Switch,
	[Loader.name]: Loader,
	[Modal.name]: Modal,
	[Toast.name]: Toast,
	[RadioGroup.name]: RadioGroup,
	[TinyTabs.name]: TinyTabs,
	[MultiSelect.name]: MultiSelect,
	[OTP.name]: OTP,
	[DataTable.name]: DataTable
}

// Allow individual components to be installed with Vue.use(Button).
Object.keys(components).forEach((key) => {
	const c = components[key]
	c.install = (Vue) => Vue.component(key, c)
})

let installed = false

function install (Vue, options) {
	if (installed) return
	installed = true

	if (options && options.components) {
		options.components.forEach(c => Vue.component(c.name, components[c.name]))
	} else {
		Object.keys(components).forEach((key) => {
			Vue.component(key, components[key])
		})
	}
	Vue.directive("tooltip", tooltip)
	// Add Vue instance methods by attaching them to Vue.prototype.
	Vue.prototype.$clone = (obj) => JSON.parse(JSON.stringify(obj))

	// Register events and pass it as prop to all child components.
	// Created here (and not at import time) so that importing the library
	// has no DOM side effects and works with SSR and tests.
	const events = new Events(Vue)
	Vue.prototype.$events = events
	if (typeof document !== "undefined") {
		Vue.prototype.$toast = new SlimUI.Toast(events.eventBus, Vue)
	}
}

// Automatic installation if Vue has been added to the global scope.
if (typeof window !== "undefined" && window.Vue) {
	window.Vue.use({ install })
}

export {
	Button,
	Checkbox,
	Form,
	Input,
	Radio,
	Switch,
	Loader,
	Toast,
	Modal,
	RadioGroup,
	TinyTabs,
	MultiSelect,
	OTP,
	DataTable
}
