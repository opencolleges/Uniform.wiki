##### Table of Contents

[Props](#props 'Props')  
[Usage](#usage 'Usage')

# Checkbox

`src/components/checkbox/`

The original `<OCCheckbox />` component.

## Props

| Name        | Type     | Arguments                                                                         | Required |
| :---------- | :------- | :-------------------------------------------------------------------------------- | :------: |
| `label`     | `string` | Free-form                                                                         |    ✓     |
| `name`      | `string` | Free-form                                                                         |    ✓     |
| `modifiers` | `string` | `checkbox--error`, `checkbox--success`, `checkbox--disabled`, `checkbox--checked` |    -     |

## Usage

### Default Checkbox

[[/assets/checkbox.png|height=92px]]

#### Declaration

```jsx
<OCCheckbox label="Hide my activity feed" name="hideActivity" />
```

#### Output

```html
<div class="oc-checkbox">
  <input id="oc-1" class="oc-checkbox__input" name="hideActivity" type="checkbox">
  <label for="oc-1" class="oc-checkbox__label">Hide my activity feed</label>
  <svg class="oc-checkbox__border" viewBox="0 0 16 16">
    <rect class="oc-checkbox__border__stroke" x="0.5" y="0.5" width="15" height="15" rx="1.5"></rect>
  </svg>
</div>
```

### Error Checkbox

[[/assets/checkbox.png|height=92px]]

#### Declaration

```jsx
<OCCheckbox
  modifiers="checkbox--error checkbox--checked"
  label="Hide my activity feed"
  name="hideActivity"
/>
```

#### Output

```html
<div class="oc-checkbox oc-checkbox--error">
  <input id="oc-2" class="oc-checkbox__input" name="hideActivity" type="checkbox" checked>
  <label for="oc-2" class="oc-checkbox__label">Hide my activity feed</label>
  <svg class="oc-checkbox__border" viewBox="0 0 16 16">
    <rect class="oc-checkbox__border__stroke" x="0.5" y="0.5" width="15" height="15" rx="1.5"></rect>
  </svg>
</div>
```

### Success Checkbox

[[/assets/checkbox.png|height=92px]]

#### Declaration

```jsx
<OCCheckbox
  modifiers="checkbox--success"
  label="Hide my activity feed"
  name="hideActivity"
/>
```

#### Output

````html
<div class="oc-checkbox oc-checkbox--success">
  <input id="oc-3" class="oc-checkbox__input" name="hideActivity" type="checkbox">
  <label for="oc-3" class="oc-checkbox__label">Hide my activity feed</label>
  <svg class="oc-checkbox__border" viewBox="0 0 16 16">
    <rect class="oc-checkbox__border__stroke" x="0.5" y="0.5" width="15" height="15" rx="1.5"></rect>
  </svg>
</div>```
````
