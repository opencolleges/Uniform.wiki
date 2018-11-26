##### Table of Contents

[Props](#props 'Props')  
[Usage](#usage 'Usage')

# Badge

`src/components/badge/`

The original `<OCBadge />` component.

## Props

| Name        | Type               | Arguments                        | Required |
| :---------- | :----------------- | :------------------------------- | :------: |
| `value`     | `number`, `string` | Free-form                        |    ✓     |
| `modifiers` | `string`           | `badge--error`, `badge--success` |    -     |

## Usage

### Default Badge

[[/assets/badge.png|height=92px]]

#### Declaration

```jsx
<OCBadge value={16} />
```

#### Output

```html
<span class="oc-badge">16</span>
```

### Error Badge

[[/assets/badge.png|height=92px]]

#### Declaration

```jsx
<OCBadge value={8} modifiers="badge--error" />
```

#### Output

```html
<span class="oc-badge oc-badge--error">8</span>
```

### Success Badge

[[/assets/badge.png|height=92px]]

#### Declaration

```jsx
<OCBadge value={100} modifiers="badge--success" />
```

#### Output

```html
<span class="oc-badge oc-badge--success">99+</span>
```
