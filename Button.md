##### Table of Contents

[Props](#props 'Props')  
[Usage](#usage 'Usage')

# Button

`src/components/button`

The original `<OCButton />` component.

## Props

| Name        | Type     | Arguments                                                                                                                                                                                         | Required |
| :---------- | :------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------: |
| `action`    | `string` | Free-form                                                                                                                                                                                         |    ✓     |
| `link`      | `string` | Free-form                                                                                                                                                                                         |    -     |
| `type`      | `string` | `reset`, `submit`                                                                                                                                                                                 |    -     |
| `modifiers` | `string` | `button--compact`, `button--s-[1-12]`, `button--m-[1-12]`, `button--l-[1-12]`, `button--primary`, `button--secondary`, `button--error`, `button--success`, `button--reversed`, `button--disabled` |    -     |
| `onClick`   | `func`   | `event`                                                                                                                                                                                           |    -     |

## Usage

### Default Button

[[/assets/button.png|height=92px]]

#### Declaration

```jsx
<OCButton action="Upload" />
```

#### Output

```html
<button class="oc-button" title="Upload">Upload</button>
```

### Error Button

[[/assets/button.png|height=92px]]

#### Declaration

```jsx
<OCButton
  modifiers="button--primary button--error button--s-12 button--m-6"
  type="reset"
  action="Cancel"
/>
```

#### Output

```html
<button class="oc-button oc-button--primary oc-button--error oc-button--s-12 oc-button--m-6" type="reset" title="Cancel">Cancel</button>
```

### Success Button

[[/assets/button.png|height=92px]]

#### Declaration

```jsx
<OCButton
  modifiers="button--compact button--secondary button--success"
  link="https://www.example.com"
  action="Save"
/>
```

#### Output

```html
<a class="oc-button oc-button--compact oc-button--secondary oc-button--success" href="https://www.example.com" title="Save">Save</a>
```
