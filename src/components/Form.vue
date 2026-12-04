<template>
	<form @submit="onSubmit" :aria-label="ariaLabel" :role="role">
		<slot></slot>
	</form>
</template>

<script>
	export default {
		name: "su-form",
		props: {
			// Undefined by default so that empty attributes are not rendered.
			ariaLabel: String,
			role: String
		},
		data () {
			return {
				errors: []
			}
		},
		methods: {
			// Collect all descendant components that can be validated,
			// including ones nested inside other components.
			validatables (vm = this) {
				let found = []
				for (let child of vm.$children) {
					if (typeof child.validate === "function") {
						found.push(child)
					} else {
						found = found.concat(this.validatables(child))
					}
				}
				return found
			},
			validate () {
				this.errors = []

				let okay = true
				for (let child of this.validatables()) {
					if (!child.validate()) {
						if (child.message) {
							this.errors.push(child.message)
						}

						okay = false
					}
				}

				return okay
			},
			onSubmit (event) {
				this.$emit("submit", event)
			}
		}
	}
</script>

<style lang="scss" scoped>
@import "../styles/_common.scss";
</style>