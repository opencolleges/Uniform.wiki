##### Table of Contents

[Props](#props 'Props')  
[Usage](#usage 'Usage')

# Avatar

`src/components/avatar/`

The original `<OCAvatar />` component.

## Props

| Name        | Type     | Arguments                                                                                     | Required |
| :---------- | :------- | :-------------------------------------------------------------------------------------------- | :------: |
| `name`      | `string` | Free-form                                                                                     |    ✓     |
| `sex`       | `string` | `female`, `male`, `undisclosed`                                                               |    ✓     |
| `image`     | `string` | Free-form                                                                                     |    -     |
| `link`      | `string` | Free-form                                                                                     |    -     |
| `modifiers` | `string` | `avatar--s`, `avatar--m`, `avatar--l`, `avatar--error`, `avatar--success`, `avatar--reversed` |    -     |

## Usage

### Default Avatar

[[/assets/avatar.png|height=92px]]

#### Declaration

```jsx
<OCAvatar name="Angela Vaultier" sex="female" />
```

#### Output

```html
<div class="oc-avatar oc-avatar--s" title="Anglea Vaultier">
  <div class="oc-avatar__image oc-avatar__image--female-2"></div>
</div>
```

### Error Avatar

[[/assets/avatar.png|height=92px]]

#### Declaration

```jsx
<OCAvatar
  name="Angela Vaultier"
  sex="female"
  link="//os.opencolleges.edu.au/my-profile"
  modifiers="avatar--m"
/>
```

#### Output

```html
<a class="oc-avatar oc-avatar--m" href="https://os.opencolleges.edu.au/my-profile" title="Angela Vaultier">
  <svg class="oc-avatar__border" viewbox="0 0 40 40">
    <circle class="oc-avatar__border__stroke" cx="20" cy="20" r="19.5"></circle>
  </svg>
  <div class="oc-avatar__image oc-avatar__image--female-2"></div>
</a>
```

### Success Avatar

[[/assets/avatar.png|height=92px]]

#### Declaration

```jsx
<OCAvatar
  name="Angela Vaultier"
  sex="female"
  image="angela-vaultier.jpg"
  link="//os.opencolleges.edu.au/my-profile"
  modifiers="avatar--l avatar--success"
/>
```

#### Output

```html
<a class="oc-avatar oc-avatar--l" href="https://os.opencolleges.edu.au/my-profile" title="Angela Vaultier">
  <svg class="oc-avatar__border" viewbox="0 0 48 48">
    <circle class="oc-avatar__border__stroke" cx="24" cy="24" r="23.5"></circle>
  </svg>
  <div class="oc-avatar__image oc-avatar__image--female-2" style="background: url('/static/media/angela-vaultier.jpg') center center / cover no-repeat, rgb(255, 255, 255);"></div>
  <span class="oc-badge oc-badge--success">32</span>
</a>
```
