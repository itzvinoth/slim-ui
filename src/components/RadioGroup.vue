<template>
	<div class="su-radio-group" role="radiogroup">
		<slot></slot>
	</div>
</template>

<script>
export default {
	name: "su-radio-group",
	componentName: "SuRadioGroup",
	props: {
		value: String,
		disabled: Boolean
	},
	watch: {
		value (value) {
			this.initChecked()
			this.$emit("change", value)
		}
	},
	mounted () {
		this.initChecked()
	},
	methods: {
		setValue (value, event) {
			this.$emit("input", value)
		},
		// Find all su-radio descendants (not just direct children).
		radios (vm = this) {
			let found = []
			for (let child of vm.$children) {
				if (child.$options.componentName === "SuRadio") {
					found.push(child)
				} else {
					found = found.concat(this.radios(child))
				}
			}
			return found
		},
		initChecked () {
			this.$nextTick(() => {
				if (this.value === "") return
				this.radios().forEach((radio) => {
					radio.setChecked(this.value === radio.value)
				})
			})
		}
	}
}
</script>
