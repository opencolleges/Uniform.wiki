##### Table of Contents

[Props](#props 'Props')  
[Usage](#usage 'Usage')

# Toggle

`src/components/toggle/`

The original `<OCToggle />` component.

## Props

| Name        | Type     | Arguments                                                                 | Required |
| :---------- | :------- | :------------------------------------------------------------------------ | :------: |
| `label`     | `string` | Free-form                                                                 |    ✓     |
| `name`      | `string` | Free-form                                                                 |    ✓     |
| `modifiers` | `string` | `toggle--error`, `toggle--success`, `toggle--disabled`, `toggle--checked` |    -     |

## Usage

### Default Toggle

[[/assets/toggle.png|height=92px]]

#### Declaration

```jsx
<OCToggle label="Hide my activity feed" name="hideActivity" />
```

#### Output

```html
<div class="oc-toggle">
  <input id="oc-1" class="oc-toggle__input" name="hideActivity" type="checkbox">
  <label for="oc-1" class="oc-toggle__label">Hide my activity feed</label>
  <svg class="oc-toggle__border" viewBox="0 0 40 24">
    <rect class="oc-toggle__border__stroke" x="0.5" y="0.5" width="39" height="23" rx="11.5"></rect>
  </svg>
</div>
```

### Error Toggle

[[/assets/toggle.png|height=92px]]

#### Declaration

```jsx
<OCToggle
  modifiers="toggle--error toggle--checked"
  label="Hide my activity feed"
  name="hideActivity"
/>
```

#### Output

```html
<div class="oc-toggle oc-toggle--error">
  <input id="oc-2" class="oc-toggle__input" name="hideActivity" type="checkbox" checked>
  <label for="oc-2" class="oc-toggle__label">Hide my activity feed</label>
  <svg class="oc-toggle__border" viewBox="0 0 40 24">
    <rect class="oc-toggle__border__stroke" x="0.5" y="0.5" width="39" height="23" rx="11.5"></rect>
  </svg>
</div>
```

### Success Toggle

[[/assets/toggle.png|height=92px]]

#### Declaration

```jsx
<OCToggle
  modifiers="toggle--success"
  label="Hide my activity feed"
  name="hideActivity"
/>
```

#### Output

````html
<div class="oc-toggle oc-toggle--success">
  <input id="oc-3" class="oc-toggle__input" name="hideActivity" type="checkbox">
  <label for="oc-3" class="oc-toggle__label">Hide my activity feed</label>
  <svg class="oc-toggle__border" viewBox="0 0 40 24">
    <rect class="oc-toggle__border__stroke" x="0.5" y="0.5" width="39" height="23" rx="11.5"></rect>
  </svg>
</div>```
````
