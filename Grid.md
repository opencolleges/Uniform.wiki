##### Table of Contents

[Props](#props 'Props')  
[Usage](#usage 'Usage')

# Grid

The Open Colleges grid is a flexible 12 column grid system. Designed to adhere to an underlying 8px grid.

To use the grid, you will need to import two components:

- `<OCGrid />`
- `<OCGridItem />`

The following prop tables for both components outline what arguments they are capable of handling.

## Props

### OCGridItem

| Name        | Type     | Arguments                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Required |
| :---------- | :------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------: |
| `modifiers` | `string` | `grid__item--s-1`, `grid__item--s-2`, `grid__item--s-3`, `grid__item--s-4`, `grid__item--s-5`, `grid__item--s-6`, `grid__item--s-7`, `grid__item--s-8`, `grid__item--s-9`, `grid__item--s-10`, `grid__item--s-11`, `grid__item--s-12`, `grid__item--m-1`,`grid__item--m-2`, `grid__item--m-3`, `grid__item--m-4`, `grid__item--m-5`, `grid__item--m-6`, `grid__item--m-7`, `grid__item--m-8`, `grid__item--m-9`, `grid__item--m-10`, `grid__item--m-11`, `grid__item--m-12`, `grid__item--l-1`, `grid__item--l-2`, `grid__item--l-3`, `grid__item--l-4`, `grid__item--l-5`, `grid__item--l-6`, `grid__item--l-7`, `grid__item--l-8`, `grid__item--l-9`, `grid__item--l-10`, `grid__item--l-11`, `grid__item--l-12` |    -     |
| `children`  | `node`   | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |    ✓     |

### OCGrid

| Name        | Type     | Arguments                                                                                                                                           | Required |
| :---------- | :------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- | :------: |
| `tag`       | `string` | `div`, `section`                                                                                                                                    |    -     |
| `modifiers` | `string` | `grid--gutter-fixed`, `grid--gutter-x-fixed`, `grid--gutter-y-fixed`, `grid--gutter-adaptive`, `grid--gutter-x-adaptive`, `grid--gutter-y-adaptive` |    -     |
| `children`  | `node`   | -                                                                                                                                                   |    ✓     |

## Usage

Grid items can be controlled across contexts with the use of classes. Assigning `grid__item--s-12`, `grid__item--m-6` and `grid__item--l-4` to a grid item would ensure it spanned 12 columns in a mobile context, six columns in a tablet context and four columns in a desktop context.

### OCGridItem

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-1">1</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-1">1</div>
```

#### Example

[[/assets/grid/item-1.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-2">2</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-2">2</div>
```

#### Example

[[/assets/grid/item-2.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-3">3</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-3">3</div>
```

#### Example

[[/assets/grid/item-3.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-4">4</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-4">4</div>
```

#### Example

[[/assets/grid/item-4.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-5">5</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-5">5</div>
```

#### Example

[[/assets/grid/item-5.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-6">6</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-6">6</div>
```

#### Example

[[/assets/grid/item-6.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-7">7</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-7">7</div>
```

#### Example

[[/assets/grid/item-7.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-8">8</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-8">8</div>
```

#### Example

[[/assets/grid/item-8.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-9">9</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-9">9</div>
```

#### Example

[[/assets/grid/item-9.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-10">10</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-10">10</div>
```

#### Example

[[/assets/grid/item-10.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-11">11</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-11">11</div>
```

#### Example

[[/assets/grid/item-11.png|height=75px]]

#### React usage

```jsx
<OCGridItem modifiers="grid__item--m-12">12</OCGridItem>
```

#### Output

```html
<div class="oc-grid__item oc-grid__item--m-12">12</div>
```

#### Example

[[/assets/grid/item-12.png|height=75px]]

### Default grid

By default, the grid system has no gutters to ensure that an optimal amount of space is employed to display content.

#### React usage

```jsx
<OCGrid>
  <OCGridItem modifiers="grid__item--m-12">12</OCGridItem>
  <OCGridItem modifiers="grid__item--m-1">1</OCGridItem>
  <OCGridItem modifiers="grid__item--m-11">11</OCGridItem>
  <OCGridItem modifiers="grid__item--m-2">2</OCGridItem>
  <OCGridItem modifiers="grid__item--m-10">10</OCGridItem>
  <OCGridItem modifiers="grid__item--m-3">3</OCGridItem>
  <OCGridItem modifiers="grid__item--m-9">9</OCGridItem>
  <OCGridItem modifiers="grid__item--m-4">4</OCGridItem>
  <OCGridItem modifiers="grid__item--m-8">8</OCGridItem>
  <OCGridItem modifiers="grid__item--m-5">5</OCGridItem>
  <OCGridItem modifiers="grid__item--m-7">7</OCGridItem>
  <OCGridItem modifiers="grid__item--m-6">6</OCGridItem>
  <OCGridItem modifiers="grid__item--m-6">6</OCGridItem>
  <OCGridItem modifiers="grid__item--m-7">7</OCGridItem>
  <OCGridItem modifiers="grid__item--m-5">5</OCGridItem>
  <OCGridItem modifiers="grid__item--m-8">8</OCGridItem>
  <OCGridItem modifiers="grid__item--m-4">4</OCGridItem>
  <OCGridItem modifiers="grid__item--m-9">9</OCGridItem>
  <OCGridItem modifiers="grid__item--m-3">3</OCGridItem>
  <OCGridItem modifiers="grid__item--m-10">10</OCGridItem>
  <OCGridItem modifiers="grid__item--m-2">2</OCGridItem>
  <OCGridItem modifiers="grid__item--m-11">11</OCGridItem>
  <OCGridItem modifiers="grid__item--m-1">1</OCGridItem>
  <OCGridItem modifiers="grid__item--m-12">12</OCGridItem>
</OCGrid>
```

#### Output

```html
<div class="oc-grid">
  <div class="oc-grid__item oc-grid__item--m-12">12</div>
  <div class="oc-grid__item oc-grid__item--m-1">1</div>
  <div class="oc-grid__item oc-grid__item--m-11">11</div>
  <div class="oc-grid__item oc-grid__item--m-2">2</div>
  <div class="oc-grid__item oc-grid__item--m-10">10</div>
  <div class="oc-grid__item oc-grid__item--m-3">3</div>
  <div class="oc-grid__item oc-grid__item--m-9">9</div>
  <div class="oc-grid__item oc-grid__item--m-4">4</div>
  <div class="oc-grid__item oc-grid__item--m-8">8</div>
  <div class="oc-grid__item oc-grid__item--m-5">5</div>
  <div class="oc-grid__item oc-grid__item--m-7">7</div>
  <div class="oc-grid__item oc-grid__item--m-6">6</div>
  <div class="oc-grid__item oc-grid__item--m-6">6</div>
  <div class="oc-grid__item oc-grid__item--m-7">7</div>
  <div class="oc-grid__item oc-grid__item--m-5">5</div>
  <div class="oc-grid__item oc-grid__item--m-8">8</div>
  <div class="oc-grid__item oc-grid__item--m-4">4</div>
  <div class="oc-grid__item oc-grid__item--m-9">9</div>
  <div class="oc-grid__item oc-grid__item--m-3">3</div>
  <div class="oc-grid__item oc-grid__item--m-10">10</div>
  <div class="oc-grid__item oc-grid__item--m-2">2</div>
  <div class="oc-grid__item oc-grid__item--m-11">11</div>
  <div class="oc-grid__item oc-grid__item--m-1">1</div>
  <div class="oc-grid__item oc-grid__item--m-12">12</div>
</div>
```

#### Example

[[/assets/grid/default.png|height=543px]]

### Fixed gutter grid

The grid system can be configured to have fixed gutters in any context. The gutters can be fixed at `16px` by declaring the `grid--gutter-fixed` class on the `OCGrid` component. Alternatively, if you only require gutters on the horizontal or vertical axis, you can declare `grid--gutter-x-fixed` and `grid--gutter-y-fixed`, respectively.

#### React usage

```jsx
<OCGrid modifiers="grid--gutter-fixed">
  {/* OCGridItems */}
</OCGrid>
```

#### Output

```html
<div class="oc-grid oc-grid--gutter-fixed">
  <!-- OCGridItems -->
</div>
```

#### Example

[[/assets/grid/gutter-fixed.png|height=747px]]

### Fixed horizontal gutter grid

#### React usage

```jsx
<OCGrid modifiers="grid--gutter-x-fixed">
  {/* OCGridItems */}
</OCGrid>
```

#### Output

```html
<div class="oc-grid oc-grid--gutter-x-fixed">
  <!-- OCGridItems -->
</div>
```

#### Example

[[/assets/grid/gutter-x-fixed.png|height=543px]]

### Fixed vertical gutter grid

#### React usage

```jsx
<OCGrid modifiers="grid--gutter-y-fixed">
  {/* OCGridItems */}
</OCGrid>
```

#### Output

```html
<div class="oc-grid oc-grid--gutter-y-fixed">
  <!-- OCGridItems -->
</div>
```

#### Example

[[/assets/grid/gutter-y-fixed.png|height=747px]]

### Adaptive gutter grid

The grid system can also support gutters that are adaptive, rather than fixed, by declaring the `grid--gutter-adaptive` class on the `OCGrid` component. The gutters will render at `16px`, `24px` and `32px` in mobile, tablet and desktop contexts, respectively. Just like the fixed grid, the adaptive grid supports horizontal or vertical gutters only, when `grid--gutter-x-adaptive` or `grid--gutter-y-adaptive` is declared on the `OCGrid` component.

#### React usage

```jsx
<OCGrid modifiers="grid--gutter-adaptive">
  {/* OCGridItems */}
</OCGrid>
```

#### Output

```html
<div class="oc-grid oc-grid--gutter-adaptive">
  <!-- OCGridItems -->
</div>
```

#### Example

[[/assets/grid/gutter-adaptive.png|height=843px]]

### Adaptive horizontal gutter grid

#### React usage

```jsx
<OCGrid modifiers="grid--gutter-x-adaptive">
  {/* OCGridItems */}
</OCGrid>
```

#### Output

```html
<div class="oc-grid oc-grid--gutter-x-adaptive">
  <!-- OCGridItems -->
</div>
```

#### Example

[[/assets/grid/gutter-x-adaptive.png|height=543px]]

### Adaptive vertical gutter grid

#### React usage

```jsx
<OCGrid modifiers="grid--gutter-y-adaptive">
  {/* OCGridItems */}
</OCGrid>
```

#### Output

```html
<div class="oc-grid oc-grid--gutter-y-adaptive">
  <!-- OCGridItems -->
</div>
```

#### Example

[[/assets/grid/gutter-y-adaptive.png|height=843px]]

### Nested grid

The grid system also supports nested grids, so that more complex layouts can be created when required. The following example depicts a horizontally adaptive grid with two six-column grid items, then divided into separate fixed, 12 column grids.

#### React usage

```jsx
<OCGrid modifiers="grid--gutter-x-adaptive">
  <OCGridItem modifiers="grid__item--s-12 grid__item--m-6">
    <OCGrid modifiers="grid--gutter-fixed">
      6
      <OCGridItem modifiers="grid__item--s-12">12</OCGridItem>
      <OCGridItem modifiers="grid__item--s-12">12</OCGridItem>
      <OCGridItem modifiers="grid__item--s-12">12</OCGridItem>
      <OCGridItem modifiers="grid__item--s-12">12</OCGridItem>
    </OCGrid>
  </OCGridItem>
  <OCGridItem modifiers="grid__item--s-12 grid__item--m-6">
    <OCGrid modifiers="grid--gutter-fixed">
      6
      <OCGridItem modifiers="grid__item--s-6">6</OCGridItem>
      <OCGridItem modifiers="grid__item--s-6">6</OCGridItem>
      <OCGridItem modifiers="grid__item--s-12">12</OCGridItem>
      <OCGridItem modifiers="grid__item--s-12">12</OCGridItem>
      <OCGridItem modifiers="grid__item--s-6 grid__item--m-4">4</OCGridItem>
      <OCGridItem modifiers="grid__item--s-6 grid__item--m-4">4</OCGridItem>
      <OCGridItem modifiers="grid__item--s-6 grid__item--m-4">4</OCGridItem>
    </OCGrid>
  </OCGridItem>
</OCGrid>
```

#### Output

```html
<div class="oc-grid oc-grid--gutter-x-adaptive">
  <div class="oc-grid__item oc-grid__item--s-12 oc-grid__item--m-6">
    <div class="oc-grid oc-grid--gutter-fixed">
      6
      <div class="oc-grid__item oc-grid__item--s-12">12</div>
      <div class="oc-grid__item oc-grid__item--s-12">12</div>
      <div class="oc-grid__item oc-grid__item--s-12">12</div>
      <div class="oc-grid__item oc-grid__item--s-12">12</div>
    </div>
  </div>
  <div class="oc-grid__item oc-grid__item--s-12 oc-grid__item--m-6">
    <div class="oc-grid oc-grid--gutter-fixed">
      6
      <div class="oc-grid__item oc-grid__item--s-6">6</div>
      <div class="oc-grid__item oc-grid__item--s-6">6</div>
      <div class="oc-grid__item oc-grid__item--s-12">12</div>
      <div class="oc-grid__item oc-grid__item--s-12">12</div>
      <div class="oc-grid__item oc-grid__item--s-6 oc-grid__item--m-4">4</div>
      <div class="oc-grid__item oc-grid__item--s-6 oc-grid__item--m-4">4</div>
      <div class="oc-grid__item oc-grid__item--s-6 oc-grid__item--m-4">4</div>
    </div>
  </div>
</div>
```

#### Example

[[/assets/grid/nested.png|height=243px]]
