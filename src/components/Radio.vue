<template>
	<div :class="classes" :title="title">
		<input :checked="isChecked" :id="id" :name="name" :tabindex="tabindex" :value="value" :disabled="disabled" :autofocus="autofocus"
			class="su-radio" type="radio" @change="handleInput" :aria-label="ariaLabel" :role="role">
		<label :for="id" class="su-radio-label">{{ label }}</label>
	</div>
</template>

<script>
	import { uniqueId } from "../utils"

	export default {
		name: "SuRadio",
		componentName: "SuRadio",
		props: {
			name: String,
			tabindex: Number,
			value: String,
			disabled: Boolean,
			autofocus: Boolean,
			title: String,
			checked: Boolean,

			label: {
				type: String,
				default: ""
			},
			// Undefined by default so that empty attributes are not rendered.
			ariaLabel: String,
			role: String
		},
		data () {
			return {
				id: uniqueId("radio"),
				isChecked: this.checked
			}
		},
		computed: {
			classes () {
				return {
					"su-radio-wrap": true,
					"disabled": this.disabled
				}
			},
			// Closest su-radio-group ancestor, so radios can be wrapped in other elements/components.
			radioGroup () {
				let parent = this.$parent
				while (parent && parent.$options.componentName !== "SuRadioGroup") {
					parent = parent.$parent
				}
				return parent
			}
		},
		methods: {
			handleInput (event) {
				if (this.radioGroup) {
					this.radioGroup.setValue(event.target.value, event)
				}
			},
			setChecked (status) {
				this.isChecked = status
			}
		}
	}
</script>

<style lang="scss" scoped>
@import "../styles/_common.scss";
$color-background: $color-solid-white;
$color-checked: $color-pomegranate-red;
$color-focused: $color-mercury-grey;
$color-default: $color-dusty-grey;

.su-radio-group {
	.su-radio-wrap {
		display: inline-block;
		margin-right: 20px;
	}

	.su-radio {
		opacity: 0;
		position: absolute;
	}

	.su-radio,
	.su-radio-label {
		display: inline-block;
		vertical-align: middle;
		cursor: pointer;
	}

	.su-radio-label {
		position: relative;
		border-bottom: 1px solid rgba(255, 255, 255, 0);
	}

	.su-radio + .su-radio-label:before {
		content: '';
		background: $color-background;
		border: 2px solid $color-dusty-grey;
		display: inline-block;
		vertical-align: middle;
		width: 3px;
		height: 3px;
		padding: 3px;
		margin: -1px 5px 0 0;
		text-align: center;
	}

	.su-radio + .su-radio-label:before {
		border-radius: 50%;
	}

	.su-radio:checked + .su-radio-label:before {
		padding: 4px;
		background: $color-checked;
		box-shadow: inset 0px 0px 0px 2px #fff;
		border: 1px solid $color-checked;
	}

	.su-radio:focus + .su-radio-label {
		outline: none;
	 	border-bottom: 1px solid $color-focused;
	}

	.disabled .su-radio-label {
		opacity: 0.5 !important;
		cursor: not-allowed;
	}
}

</style>
