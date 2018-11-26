##### Table of Contents

[Props](#props 'Props')  
[Usage](#usage 'Usage')

# Divider

`src/components/divider/`

The original `<OCDivider />` component.

## Props

| Name        | Type     | Arguments                                                | Required |
| :---------- | :------- | :------------------------------------------------------- | :------: |
| `modifiers` | `string` | `divider--s`, `divider--m`, `divider--l`, `divider--alt` |    -     |

## Usage

### Default Divider

[[/assets/divider.png|height=92px]]

#### Declaration

```jsx
<OCDivider />
```

#### Output

```html
<div class="oc-divider"></div>
```

### Error Divider

[[/assets/divider.png|height=92px]]

#### Declaration

```jsx
<OCDivider modifiers="divider--m" />
```

#### Output

```html
<div class="oc-divider oc-divider--m"></div>
```

### Success Divider

[[/assets/divider.png|height=92px]]

#### Declaration

```jsx
<OCDivider modifiers="divider--l divider--alt" />
```

#### Output

```html
<div class="oc-divider oc-divider--l oc-divider--alt"></div>
```
