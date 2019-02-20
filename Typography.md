##### Table of Contents

[Typefaces](#typefaces 'Typefaces')  
[Typographic scale](#typographic-scale 'Typographic scale')  
[Overrides](#overrides 'Overrides')

# Typography

Below is the OpenSpace typographic system. All our typefaces are available through [Google Fonts](https://fonts.google.com 'Google Fonts').

## Typefaces

### Open Sans

[[/assets/typography/open-sans.png|height=104px]]

### Open Sans Condensed

[[/assets/typography/open-sans-condensed.png|height=104px]]

### Inconsolata

[[/assets/typography/inconsolata.png|height=104px]]

### Imports

```html
<!-- font stack import -->
<link
  href="https://fonts.googleapis.com/css?family=Open+Sans:300,400,400i,700|Open+Sans+Condensed:300,700|Inconsolata:700"
  rel="stylesheet"
/>

<!-- font imports -->
<link
  href="https://fonts.googleapis.com/css?family=Open+Sans:300,400,400i,700"
  rel="stylesheet"
/>
<link
  href="https://fonts.googleapis.com/css?family=Open+Sans+Condensed:300,700"
  rel="stylesheet"
/>
<link
  href="https://fonts.googleapis.com/css?family=Inconsolata:700"
  rel="stylesheet"
/>
```

### Values

|                                  Font                                  | Name                  | font-weight      | font-style |
| :--------------------------------------------------------------------: | :-------------------- | :--------------- | :--------- |
|      [[/assets/typography/open-sans-light-font.png\|height=40px]]      | `Open Sans`           | `300 // light`   | `normal`   |
|     [[/assets/typography/open-sans-regular-font.png\|height=40px]]     | `Open Sans`           | `400 // regular` | `normal`   |
| [[/assets/typography/open-sans-regular-italic-font.png\|height=40px]]  | `Open Sans`           | `400 // regular` | `italic`   |
|      [[/assets/typography/open-sans-bold-font.png\|height=40px]]       | `Open Sans`           | `700 // bold`    | `normal`   |
| [[/assets/typography/open-sans-condensed-light-font.png\|height=40px]] | `Open Sans Condensed` | `300 // light`   | `normal`   |
| [[/assets/typography/open-sans-condensed-bold-font.png\|height=40px]]  | `Open Sans Condensed` | `700 // bold`    | `normal`   |
|     [[/assets/typography/inconsolata-bold-font.png\|height=40px]]      | `Inconsolata`         | `700 // bold`    | `normal`   |

### Example usage

```scss
// SCSS declarations
.foo {
  font-family: font(Open Sans);
}
.bar {
  font-family: font(Open Sans Condensed);
}
.baz {
  font-family: font(Inconsolata);
}
```

### Font stack

Below is a list of variables that contain our font stack and relevant system fallbacks:

```scss
// font stack
$font: (
  open-sans: 'Open Sans',
  Helvetica,
  sans-serif; open-sans-condensed: 'Open Sans Condensed',
  Helvetica,
  sans-serif; inconsolata: 'Inconsolata',
  Consolas,
  monospace;
);
```

## Typographic scale

### Small contexts

| Font                                                      | Element      | font-size           | line-height       |
| :-------------------------------------------------------- | :----------- | :------------------ | :---------------- |
| [[/assets/typography/h1-mobile.png\|height=40px]]         | `h1`         | `1.875rem // 30px`  | `2.5rem // 40px`  |
| [[/assets/typography/h2-mobile.png\|height=40px]]         | `h2`         | `1.625rem // 26px`  | `2.5rem // 40px`  |
| [[/assets/typography/h3-mobile.png\|height=32px]]         | `h3`         | `1.375rem // 22px`  | `2rem; // 32px`   |
| [[/assets/typography/h4-mobile.png\|height=32px]]         | `h4`         | `1.25rem // 20px`   | `2rem; // 32px`   |
| [[/assets/typography/h5-mobile.png\|height=24px]]         | `h5`         | `1rem // 16px`      | `1.5rem; // 24px` |
| [[/assets/typography/h6-mobile.png\|height=24px]]         | `h6`         | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/p-mobile.png\|height=24px]]          | `p`          | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/li-mobile.png\|height=24px]]         | `li`         | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/th-mobile.png\|height=24px]]         | `th`         | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/td-mobile.png\|height=24px]]         | `td`         | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/label-mobile.png\|height=24px]]      | `label`      | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/blockquote-mobile.png\|height=32px]] | `blockquote` | `1.375rem // 22px`  | `2rem; // 32px`   |
| [[/assets/typography/pre-mobile.png\|height=56px]]        | `pre`        | `0.8125rem // 13px` | `1.5rem; // 24px` |
| [[/assets/typography/strong-mobile.png\|height=24px]]     | `strong`     | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/em-mobile.png\|height=24px]]         | `em`         | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/a-mobile.png\|height=24px]]          | `a`          | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/small-mobile.png\|height=16px]]      | `small`      | `0.6875rem // 11px` | `inherit`         |
| [[/assets/typography/sub-mobile.png\|height=24px]]        | `sub`        | `0.625rem // 10px`  | `inherit`         |
| [[/assets/typography/sup-mobile.png\|height=24px]]        | `sup`        | `0.625rem // 10px`  | `inherit`         |
| [[/assets/typography/code-mobile.png\|height=17px]]       | `code`       | `0.8125rem // 13px` | `inherit`         |
| [[/assets/typography/kbd-mobile.png\|height=22px]]        | `kbd`        | `0.8125rem // 13px` | `inherit`         |
| [[/assets/typography/abbr-mobile.png\|height=24px]]       | `abbr`       | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/mark-mobile.png\|height=23px]]       | `mark`       | `0.875rem // 14px`  | `inherit`         |

### Medium contexts

| Font                                                      | Element      | font-size           | line-height       |
| :-------------------------------------------------------- | :----------- | :------------------ | :---------------- |
| [[/assets/typography/h1-tablet.png\|height=48px]]         | `h1`         | `2.125rem // 34px`  | `3rem // 48px`    |
| [[/assets/typography/h2-tablet.png\|height=40px]]         | `h2`         | `1.875rem // 30px`  | `2.5rem // 40px`  |
| [[/assets/typography/h3-tablet.png\|height=40px]]         | `h3`         | `1.625rem // 26px`  | `2.5rem; // 40px` |
| [[/assets/typography/h4-tablet.png\|height=32px]]         | `h4`         | `1.375rem // 22px`  | `2rem; // 32px`   |
| [[/assets/typography/h5-tablet.png\|height=32px]]         | `h5`         | `1.25rem // 20px`   | `2rem; // 32px`   |
| [[/assets/typography/h6-tablet.png\|height=32px]]         | `h6`         | `1rem // 16px`      | `2rem; // 32px`   |
| [[/assets/typography/p-tablet.png\|height=32px]]          | `p`          | `0.9375rem // 15px` | `2rem; // 32px`   |
| [[/assets/typography/li-tablet.png\|height=32px]]         | `li`         | `0.9375rem // 15px` | `2rem; // 32px`   |
| [[/assets/typography/th-tablet.png\|height=24px]]         | `th`         | `0.9375rem // 15px` | `1.5rem; // 24px` |
| [[/assets/typography/td-tablet.png\|height=24px]]         | `td`         | `0.9375rem // 15px` | `1.5rem; // 24px` |
| [[/assets/typography/label-tablet.png\|height=32px]]      | `label`      | `0.9375rem // 15px` | `2rem; // 32px`   |
| [[/assets/typography/blockquote-tablet.png\|height=40px]] | `blockquote` | `1.625rem // 26px`  | `2.5rem; // 40px` |
| [[/assets/typography/pre-tablet.png\|height=56px]]        | `pre`        | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/strong-tablet.png\|height=32px]]     | `strong`     | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/em-tablet.png\|height=32px]]         | `em`         | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/a-tablet.png\|height=32px]]          | `a`          | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/small-tablet.png\|height=24px]]      | `small`      | `0.75rem // 12px`   | `inherit`         |
| [[/assets/typography/sub-tablet.png\|height=32px]]        | `sub`        | `0.6875rem // 11px` | `inherit`         |
| [[/assets/typography/sup-tablet.png\|height=32px]]        | `sup`        | `0.6875rem // 11px` | `inherit`         |
| [[/assets/typography/code-tablet.png\|height=19px]]       | `code`       | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/kbd-tablet.png\|height=23px]]        | `kbd`        | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/abbr-tablet.png\|height=32px]]       | `abbr`       | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/mark-tablet.png\|height=24px]]       | `mark`       | `0.9375rem // 15px` | `inherit`         |

### Large contexts

| Font                                                       | Element      | font-size           | line-height       |
| :--------------------------------------------------------- | :----------- | :------------------ | :---------------- |
| [[/assets/typography/h1-desktop.png\|height=48px]]         | `h1`         | `2.375rem // 38px`  | `3rem // 48px`    |
| [[/assets/typography/h2-desktop.png\|height=48px]]         | `h2`         | `2.125rem // 34px`  | `3rem // 48px`    |
| [[/assets/typography/h3-desktop.png\|height=40px]]         | `h3`         | `1.875rem // 30px`  | `2.5rem; // 40px` |
| [[/assets/typography/h4-desktop.png\|height=40px]]         | `h4`         | `1.625rem // 26px`  | `2.5rem; // 40px` |
| [[/assets/typography/h5-desktop.png\|height=32px]]         | `h5`         | `1.375rem // 22px`  | `2rem; // 32px`   |
| [[/assets/typography/h6-desktop.png\|height=32px]]         | `h6`         | `1.25rem // 20px`   | `2rem; // 32px`   |
| [[/assets/typography/p-desktop.png\|height=32px]]          | `p`          | `1rem // 16px`      | `2rem; // 32px`   |
| [[/assets/typography/li-desktop.png\|height=32px]]         | `li`         | `1rem // 16px`      | `2rem; // 32px`   |
| [[/assets/typography/th-desktop.png\|height=24px]]         | `th`         | `1rem // 16px`      | `1.5rem; // 24px` |
| [[/assets/typography/td-desktop.png\|height=24px]]         | `td`         | `1rem // 16px`      | `1.5rem; // 24px` |
| [[/assets/typography/label-desktop.png\|height=32px]]      | `label`      | `1rem // 16px`      | `2rem; // 32px`   |
| [[/assets/typography/blockquote-desktop.png\|height=40px]] | `blockquote` | `1.875rem // 30px`  | `2.5rem; // 40px` |
| [[/assets/typography/pre-desktop.png\|height=56px]]        | `pre`        | `0.9375rem // 15px` | `1.5rem; // 24px` |
| [[/assets/typography/strong-desktop.png\|height=32px]]     | `strong`     | `1rem // 16px`      | `inherit`         |
| [[/assets/typography/em-desktop.png\|height=32px]]         | `em`         | `1rem // 16px`      | `inherit`         |
| [[/assets/typography/a-desktop.png\|height=32px]]          | `a`          | `1rem // 16px`      | `inherit`         |
| [[/assets/typography/small-desktop.png\|height=24px]]      | `small`      | `0.8125rem // 13px` | `inherit`         |
| [[/assets/typography/sub-desktop.png\|height=32px]]        | `sub`        | `0.75rem // 12px`   | `inherit`         |
| [[/assets/typography/sup-desktop.png\|height=32px]]        | `sup`        | `0.75rem // 12px`   | `inherit`         |
| [[/assets/typography/code-desktop.png\|height=20px]]       | `code`       | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/kbd-desktop.png\|height=24px]]        | `kbd`        | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/abbr-desktop.png\|height=32px]]       | `abbr`       | `1rem // 16px`      | `inherit`         |
| [[/assets/typography/mark-desktop.png\|height=26px]]       | `mark`       | `1rem // 16px`      | `inherit`         |

## Overrides

### Heading 1

[[/assets/typography/h1-default.png|height=166px]]

#### Declaration

```jsx
<OCHeading>Heading 1</OCHeading>
```

#### Output

```html
<h1 class="oc-h1">Heading 1</h1>
```

[[/assets/typography/h1-center.png|height=166px]]

#### Declaration

```jsx
<OCHeading modifiers="h1--center">Heading 1</OCHeading>
```

#### Output

```html
<h1 class="oc-h1 oc-h1--center">Heading 1</h1>
```

[[/assets/typography/h1-right.png|height=166px]]

#### Declaration

```jsx
<OCHeading modifiers="h1--right">Heading 1</OCHeading>
```

#### Output

```html
<h1 class="oc-h1 oc-h1--right">Heading 1</h1>
```

[[/assets/typography/h1-reversed.png|height=230px]]

#### Declaration

```jsx
<OCHeading modifiers="h1--reversed">Heading 1</OCHeading>
```

#### Output

```html
<h1 class="oc-h1 oc-h1--reversed">Heading 1</h1>
```

### Heading 2

[[/assets/typography/h2-default.png|height=150px]]

#### Declaration

```jsx
<OCHeading level={2}>Heading 2</OCHeading>
```

#### Output

```html
<h2 class="oc-h2">Heading 2</h2>
```

[[/assets/typography/h2-center.png|height=150px]]

#### Declaration

```jsx
<OCHeading level={2} modifiers="h2--center">
  Heading 2
</OCHeading>
```

#### Output

```html
<h2 class="oc-h2 oc-h2--center">Heading 2</h2>
```

[[/assets/typography/h2-right.png|height=150px]]

#### Declaration

```jsx
<OCHeading level={2} modifiers="h2--right">
  Heading 2
</OCHeading>
```

#### Output

```html
<h2 class="oc-h2 oc-h2--right">Heading 2</h2>
```

[[/assets/typography/h2-reversed.png|height=214px]]

#### Declaration

```jsx
<OCHeading level={2} modifiers="h2--reversed">
  Heading 2
</OCHeading>
```

#### Output

```html
<h2 class="oc-h2 oc-h2--reversed">Heading 2</h2>
```

### Heading 3

[[/assets/typography/h3-default.png|height=150px]]

#### Declaration

```jsx
<OCHeading level={3}>Heading 3</OCHeading>
```

#### Output

```html
<h3 class="oc-h3">Heading 3</h3>
```

[[/assets/typography/h3-center.png|height=150px]]

#### Declaration

```jsx
<OCHeading level={3} modifiers="h3--center">
  Heading 3
</OCHeading>
```

#### Output

```html
<h3 class="oc-h3 oc-h3--center">Heading 3</h3>
```

[[/assets/typography/h3-right.png|height=150px]]

#### Declaration

```jsx
<OCHeading level={3} modifiers="h3--right">
  Heading 3
</OCHeading>
```

#### Output

```html
<h3 class="oc-h3 oc-h3--right">Heading 3</h3>
```

[[/assets/typography/h3-reversed.png|height=214px]]

#### Declaration

```jsx
<OCHeading level={3} modifiers="h3--reversed">
  Heading 3
</OCHeading>
```

#### Output

```html
<h3 class="oc-h3 oc-h3--reversed">Heading 3</h3>
```

### Heading 4

[[/assets/typography/h4-default.png|height=134px]]

#### Declaration

```jsx
<OCHeading level={4}>Heading 4</OCHeading>
```

#### Output

```html
<h4 class="oc-h4">Heading 4</h4>
```

[[/assets/typography/h4-center.png|height=134px]]

#### Declaration

```jsx
<OCHeading level={4} modifiers="h4--center">
  Heading 4
</OCHeading>
```

#### Output

```html
<h4 class="oc-h4 oc-h4--center">Heading 4</h4>
```

[[/assets/typography/h4-right.png|height=134px]]

#### Declaration

```jsx
<OCHeading level={4} modifiers="h4--right">
  Heading 4
</OCHeading>
```

#### Output

```html
<h4 class="oc-h4 oc-h4--right">Heading 4</h4>
```

[[/assets/typography/h4-reversed.png|height=198px]]

#### Declaration

```jsx
<OCHeading level={4} modifiers="h4--reversed">
  Heading 4
</OCHeading>
```

#### Output

```html
<h4 class="oc-h4 oc-h4--reversed">Heading 4</h4>
```

### Heading 5

[[/assets/typography/h5-default.png|height=134px]]

#### Declaration

```jsx
<OCHeading level={5}>Heading 5</OCHeading>
```

#### Output

```html
<h5 class="oc-h5">Heading 5</h5>
```

[[/assets/typography/h5-center.png|height=134px]]

#### Declaration

```jsx
<OCHeading level={5} modifiers="h5--center">
  Heading 5
</OCHeading>
```

#### Output

```html
<h5 class="oc-h5 oc-h5--center">Heading 5</h5>
```

[[/assets/typography/h5-right.png|height=134px]]

#### Declaration

```jsx
<OCHeading level={5} modifiers="h5--right">
  Heading 5
</OCHeading>
```

#### Output

```html
<h5 class="oc-h5 oc-h5--right">Heading 5</h5>
```

[[/assets/typography/h5-reversed.png|height=198px]]

#### Declaration

```jsx
<OCHeading level={5} modifiers="h5--reversed">
  Heading 5
</OCHeading>
```

#### Output

```html
<h5 class="oc-h5 oc-h5--reversed">Heading 5</h5>
```

### Heading 6

[[/assets/typography/h6-default.png|height=134px]]

#### Declaration

```jsx
<OCHeading level={6}>Heading 6</OCHeading>
```

#### Output

```html
<h6 class="oc-h6">Heading 6</h6>
```

[[/assets/typography/h6-center.png|height=134px]]

#### Declaration

```jsx
<OCHeading level={6} modifiers="h6--center">
  Heading 6
</OCHeading>
```

#### Output

```html
<h6 class="oc-h6 oc-h6--center">Heading 6</h6>
```

[[/assets/typography/h6-right.png|height=134px]]

#### Declaration

```jsx
<OCHeading level={6} modifiers="h6--right">
  Heading 6
</OCHeading>
```

#### Output

```html
<h6 class="oc-h6 oc-h6--right">Heading 6</h6>
```

[[/assets/typography/h6-reversed.png|height=198px]]

#### Declaration

```jsx
<OCHeading level={6} modifiers="h6--reversed">
  Heading 6
</OCHeading>
```

#### Output

```html
<h6 class="oc-h6 oc-h6--reversed">Heading 6</h6>
```
