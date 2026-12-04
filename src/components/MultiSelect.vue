<template>
  <div :style="containerStyle" class="multiselect">
    <div class="multiselect__select" @click="keyCapture">
      <ul class="multiselect__tags">
        <li class="multiselect__tag labels" v-for="data in selectedValues" :key="data[trackBy]">
          {{ data[label] }}
          <span class="close" role="button" :aria-label="'Remove ' + data[label]" @click="clearItem(data)">&times;</span>
        </li>
        <li class="multiselect__tag">
          <input type="text" class="search" ref="listsearch" :placeholder="placeholder" v-model="search" @focus="onFocus" @keydown="keyMonitor"
            role="combobox" :aria-expanded="showLabels ? 'true' : 'false'" :aria-label="placeholder" />
        </li>
      </ul>
    </div>
    <ul v-show="showLabels" class="multiselect__content" role="listbox" aria-multiselectable="true" :style="labelStyle">
      <li class="multiselect__content--elem" v-for="data in filteredOptions" :key="data[trackBy]" :class="{selected: isSelected(data)}"
        role="option" :aria-selected="isSelected(data) ? 'true' : 'false'" @click="onLabelClick(data)"> {{ data[label] }} </li>
    </ul>
  </div>
</template>

<script>
// Note: selectedValues is updated in place (items are pushed/removed),
// so the parent's array always reflects the current selection.
export default {
  name: 'multi-select',
  data() {
    return {
      showLabels: false,
      search: ''
    }
  },
  props: {
    options: {
      type: Array,
      required: true
    },
    trackBy: {
      type: String,
      required: false
    },
    width: {
      type: [Number, String],
      required: false
    },
    label: {
      type: String,
      required: false
    },
    selectedValues: {
      type: Array,
      required: false,
      default: () => []
    },
    placeholder: {
      type: String,
      required: false
    }
  },
  mounted() {
    window.addEventListener("click", this.onSelectContainer)
  },
  beforeDestroy() {
    window.removeEventListener("click", this.onSelectContainer)
  },
  methods: {
    // show labels list on focus of the multi select container..
    onFocus() {
      this.showLabels = true
    },
    // on click of the multi select element we need to show the dropdown, or hide it..
    onSelectContainer(event) {
      this.showLabels = this.$el.contains(event.target)
    },
    isSelected(item) {
      return this.selectedKeys.indexOf(item[this.trackBy]) > -1
    },
    // push new item to the array list
    addItem(array, item) {
      let sValue = {
        [this.trackBy]: item[this.trackBy],
        [this.label]: item[this.label]
      }
      return array.push(sValue)
    },
    // remove item from the array list
    removeItem(array, item) {
      let index = array.map(val => val[this.trackBy]).indexOf(item[this.trackBy])
      if (index > -1) array.splice(index, 1)
    },
    // Deselects or removes the element from the multi-select div when clicking the close button...
    clearItem(selectedItem) {
      this.removeItem(this.selectedValues, selectedItem)
    },
    keyMonitor(event) {
      // Backspace on an empty search removes the last selected item.
      let valLength = this.selectedValues.length
      if (valLength > 0 && event.keyCode === 8 && this.search === '') {
        this.clearItem(this.selectedValues[valLength - 1])
      }
    },
    // on select of the multi select container it needs to focus on the input field..
    keyCapture() {
      this.$nextTick(() => {
        this.$refs.listsearch.focus()
      })
    },
    // Selects or removes the element when clicking on the list elements...
    onLabelClick(data) {
      this.search = ''
      if (this.isSelected(data)) {
        this.removeItem(this.selectedValues, data)
      } else {
        this.addItem(this.selectedValues, data)
      }
    }
  },
  computed: {
    selectedKeys() {
      return this.selectedValues.map(val => val[this.trackBy])
    },
    // Filter Lists based upon search
    filteredOptions() {
      return this.options.filter(item => {
        return String(item[this.label]).toLowerCase().indexOf(this.search.toLowerCase()) > -1
      })
    },
    // Conditional style rendering
    containerStyle() {
      return {
        width: (this.width !== undefined ? this.width + 'px' : '300px')
      }
    },
    labelStyle() {
      return {
        position: 'absolute',
        width: (this.width !== undefined ? this.width + 'px' : '300px')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.multiselect__select {
	border-bottom: 1px solid #e3e3e3;
	width: 100%;
}
.selected {
  background: rgba(0,84,198,.2);
  color: #0059c1;

}
.navcolor {
	color: #c0f0e1;
}
ul.multiselect__tags {
	list-style-type: none;
	padding: 0;
	display: inline-block;
	margin: 5px 0 2px 0;
}
ul.multiselect__content {
  margin-top: -1px;
	list-style-type: none;
	padding: 0;
	border: 1px solid #CCC;
	background: #FFF;
	display: inline-block;
	max-height: 100px;
	overflow-y: auto;
	z-index: 20;
}
li.multiselect__content--elem {
	padding: 4px;
	text-align: left;
  position: relative;
  cursor: default;
}
li.multiselect__tag {
	cursor: pointer;
	float: left;
	display: inline-block;
  // border: 1px solid #CCC;
  border-radius: 2px;
	padding-left: 4px;
	padding-top: 2px;
	padding-bottom: 2px;
	padding-right: 20px;
	margin-left: 8px;
	margin-bottom: 4px;
	display: block;
  position: relative;
  &.labels {
    background: rgba(0,84,198,.2);
    color: #0059c1;
    margin-bottom: 5px;
  }
	&:last-child {
		border: 0 !important;
	}
}
.close {
	cursor: pointer;
	position: absolute;
	top: 50%;
  right: 0%;
  padding: 0 5px;
	transform: translate(0%, -50%);
}
input.search {
	border: 0;
	width: 100px;
	&:focus {
		outline: none;
	}
}
</style>
