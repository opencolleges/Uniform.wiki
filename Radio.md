##### Table of Contents

[Props](#props 'Props')  
[Usage](#usage 'Usage')

# Radio

`src/components/radio/`

The original `<OCRadio />` component.

## Props

| Name        | Type     | Arguments                                                             | Required |
| :---------- | :------- | :-------------------------------------------------------------------- | :------: |
| `label`     | `string` | Free-form                                                             |    ✓     |
| `name`      | `string` | Free-form                                                             |    ✓     |
| `modifiers` | `string` | `radio--error`, `radio--success`, `radio--disabled`, `radio--checked` |    -     |

## Usage

### Default Radio

[[/assets/radio.png|height=92px]]

#### Declaration

```jsx
<OCRadio label="Hide my activity feed" name="hideActivity" />
```

#### Output

```html
<div class="oc-radio">
  <input id="oc-1" class="oc-radio__input" name="hideActivity" type="radio">
  <label for="oc-1" class="oc-radio__label">Hide my activity feed</label>
  <svg class="oc-radio__border" viewBox="0 0 16 16">
    <circle class="oc-radio__border__stroke" cx="8" cy="8" r="7.5"></circle>
  </svg>
</div>
```

### Error Radio

[[/assets/radio.png|height=92px]]

#### Declaration

```jsx
<OCRadio
  modifiers="radio--error radio--checked"
  label="Hide my activity feed"
  name="hideActivity"
/>
```

#### Output

```html
<div class="oc-radio oc-radio--error">
  <input id="oc-2" class="oc-radio__input" name="hideActivity" type="radio" checked>
  <label for="oc-2" class="oc-radio__label">Hide my activity feed</label>
  <svg class="oc-radio__border" viewBox="0 0 16 16">
    <circle class="oc-radio__border__stroke" cx="8" cy="8" r="7.5"></circle>
  </svg>
</div>
```

### Success Radio

[[/assets/radio.png|height=92px]]

#### Declaration

```jsx
<OCRadio
  modifiers="radio--success"
  label="Hide my activity feed"
  name="hideActivity"
/>
```

#### Output

````html
<div class="oc-radio oc-radio--success">
  <input id="oc-3" class="oc-radio__input" name="hideActivity" type="radio">
  <label for="oc-3" class="oc-radio__label">Hide my activity feed</label>
  <svg class="oc-radio__border" viewBox="0 0 16 16">
    <circle class="oc-radio__border__stroke" cx="8" cy="8" r="7.5"></circle>
  </svg>
</div>```
````
