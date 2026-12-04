<template>
  <div class="otp-box" @keyup="queryForKeywords" :style="`height: ${boxHeight}px`">
    <input v-for="n in otpLength" type="text" placeholder="○" v-model="otpvalues[n-1]" :name="'in'+n" :key="'in'+n" maxlength="1"
      inputmode="numeric" autocomplete="one-time-code" :aria-label="'Digit ' + n + ' of ' + otpLength"
      class="otp-input" :style="`width: ${boxWidth}px`" @keypress="isNumber" @focus="onFocus" @blur="onBlur">
  </div>
</template>

<script>
export default {
  name: 'su-otp',
  props: {
    otpLength: {
      type: Number,
      default: 4
    },
    otpValues: {
      type: Array,
      default: () => []
    },
    boxWidth: {
      type: Number,
      default: 32,
      required: false
    },
    boxHeight: {
      type: Number,
      default: 32,
      required: false
    }
  },
  data () {
    return {
      // Copy so that the parent's array (prop) isn't mutated by v-model.
      otpvalues: this.otpValues.slice()
    }
  },
  methods: {
    onFocus (evt) {
      evt.target.placeholder = ''
    },
    onBlur (evt) {
      evt.target.placeholder = '○'
    },
    isNumber (evt) {
      var charCode = (evt.which) ? evt.which : evt.keyCode
      if (charCode > 31 && (charCode < 48 || charCode > 57)) {
        evt.preventDefault()
      }
    },
    queryForKeywords (evt) {
      let target = evt.target
      if (target.tagName.toLowerCase() !== "input") return

      let maxLength = parseInt(target.getAttribute("maxlength"))
      let tl = target.value.length

      // Only look at this instance's inputs.
      let inputFields = this.$el.querySelectorAll(".otp-input")
      let otpValues = []
      for (let i = 0; i < inputFields.length; i++) {
        otpValues[i] = inputFields[i].value || ""
      }
      this.$emit('update-otp', otpValues)

      if (evt.keyCode === 8) {
        let previous = target.previousElementSibling
        if (previous && previous.tagName.toLowerCase() === "input") {
          previous.select()
          previous.focus()
        }
      }
      if (tl >= maxLength) {
        let next = target.nextElementSibling
        if (next && next.tagName.toLowerCase() === "input") {
          next.focus()
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.otp-box .otp-input.su-input-group {
  display: inline-block;
}
.otp-input::placeholder {
  font-size: 12px;
}
.otp-box input {
  text-align: center;
  height: 100%;
  box-sizing: border-box;
}
</style>
