##### Table of Contents

[Props](#props 'Props')  
[Usage](#usage 'Usage')

# Grid

The Open Colleges grid system is a 12 column grid. Designed to work within the bounds of an 8px grid.

## Props

| Name        | Type     | Arguments                                                                                                                                           | Required |
| :---------- | :------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- | :------: |
| `tag`       | `string` | `div`, `section`                                                                                                                                    |    -     |
| `modifiers` | `string` | `grid--gutter-fixed`, `grid--gutter-x-fixed`, `grid--gutter-y-fixed`, `grid--gutter-adaptive`, `grid--gutter-x-adaptive`, `grid--gutter-y-adaptive` |    -     |
| `children`  | `string` | Free-form                                                                                                                                           |    ✓     |

| Name        | Type     | Arguments                                                  | Required |
| :---------- | :------- | :--------------------------------------------------------- | :------: |
| `modifiers` | `string` | `grid__item--s-12`, `grid__item--m-12`, `grid__item--l-12` |    -     |
| `children`  | `string` | Free-form                                                  |    ✓     |

## Usage

[[/assets/grid/item-1.png|height=75px]]

[[/assets/grid/item-2.png|height=75px]]

[[/assets/grid/item-3.png|height=75px]]

[[/assets/grid/item-4.png|height=75px]]

[[/assets/grid/item-5.png|height=75px]]

[[/assets/grid/item-6.png|height=75px]]

[[/assets/grid/item-7.png|height=75px]]

[[/assets/grid/item-8.png|height=75px]]

[[/assets/grid/item-9.png|height=75px]]

[[/assets/grid/item-10.png|height=75px]]

[[/assets/grid/item-11.png|height=75px]]

[[/assets/grid/item-12.png|height=75px]]

### Default grid

[[/assets/grid/default.png|height=543px]]

#### Declaration

```jsx
<OCGrid>
  <OCGridItem modifiers="grid__item--s-12" />
  <OCGridItem modifiers="grid__item--s-1" />
  <OCGridItem modifiers="grid__item--s-11" />
  <OCGridItem modifiers="grid__item--s-2" />
  <OCGridItem modifiers="grid__item--s-10" />
</OCGrid>
```

#### Output

```html
<div class="oc-grid">
  <div class="oc-grid__item oc-grid__item--s-12"></div>
  <div class="oc-grid__item oc-grid__item--s-1"></div>
  <div class="oc-grid__item oc-grid__item--s-11"></div>
  <div class="oc-grid__item oc-grid__item--s-2"></div>
  <div class="oc-grid__item oc-grid__item--s-10"></div>
</div>
```

### Grid with fixed gutters

[[/assets/grid/gutter-fixed.png|height=747px]]

#### Declaration

```jsx
<OCGrid modifiers="grid--gutter-fixed">
  <OCGridItem modifiers="grid__item--s-12" />
</OCGrid>
```

#### Output

```html
<div class="oc-grid oc-grid--gutter-fixed">
  <div class="oc-grid__item oc-grid__item--s-12"></div>
</div>
```

### Grid with fixed horizontal gutters

[[/assets/grid/gutter-x-fixed.png|height=543px]]

#### Declaration

```jsx
<OCGrid modifiers="grid--gutter-x-fixed">
  <OCGridItem modifiers="grid__item--s-12" />
</OCGrid>
```

#### Output

```html
<div class="oc-grid oc-grid--gutter-x-fixed">
  <div class="oc-grid__item oc-grid__item--s-12"></div>
</div>
```

### Grid with fixed vertical gutters

[[/assets/grid/gutter-y-fixed.png|height=747px]]

#### Declaration

```jsx
<OCGrid modifiers="grid--gutter-y-fixed">
  <OCGridItem modifiers="grid__item--s-12" />
</OCGrid>
```

#### Output

```html
<div class="oc-grid oc-grid--gutter-y-fixed">
  <div class="oc-grid__item oc-grid__item--s-12"></div>
</div>
```
