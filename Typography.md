##### Table of Contents

[Typefaces](#typefaces 'Typefaces')  
[Typographic scale](#typographic-scale 'Typographic scale')  
[Overrides](#overrides 'Overrides')

# Typography

Below is the OpenSpace typographic system. All our typefaces are available through [Google Fonts](https://fonts.google.com 'Google Fonts').

## Typefaces

[[/assets/typography/typefaces.png|height=397px]]

### Imports

```html
<!-- font stack import -->
<link href="https://fonts.googleapis.com/css?family=Open+Sans:300,400,400i,700|Open+Sans+Condensed:300,700|Inconsolata:700" rel="stylesheet">

<!-- font imports -->
<link href="https://fonts.googleapis.com/css?family=Open+Sans:300,400,400i,700" rel="stylesheet">
<link href="https://fonts.googleapis.com/css?family=Open+Sans+Condensed:300,700" rel="stylesheet">
<link href="https://fonts.googleapis.com/css?family=Inconsolata:700" rel="stylesheet">
```

### Values

|                               Font                                | Name                  | font-weight      | font-style |
| :---------------------------------------------------------------: | :-------------------- | :--------------- | :--------- |
|      [[/assets/typography/open-sans-light.png\|height=40px]]      | `Open Sans`           | `300 // light`   | `normal`   |
|     [[/assets/typography/open-sans-regular.png\|height=40px]]     | `Open Sans`           | `400 // regular` | `normal`   |
| [[/assets/typography/open-sans-regular-italic.png\|height=40px]]  | `Open Sans`           | `400 // regular` | `italic`   |
|      [[/assets/typography/open-sans-bold.png\|height=40px]]       | `Open Sans`           | `700 // bold`    | `normal`   |
| [[/assets/typography/open-sans-condensed-light.png\|height=40px]] | `Open Sans Condensed` | `300 // light`   | `normal`   |
| [[/assets/typography/open-sans-condensed-bold.png\|height=40px]]  | `Open Sans Condensed` | `700 // bold`    | `normal`   |
|     [[/assets/typography/inconsolata-bold.png\|height=40px]]      | `Inconsolata`         | `700 // bold`    | `normal`   |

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
  open-sans: 'Open Sans', Helvetica, sans-serif;
  open-sans-condensed: 'Open Sans Condensed', Helvetica, sans-serif;
  inconsolata: 'Inconsolata', Consolas, monospace;
);
```

## Typographic scale

### Small contexts

| Font                                                         | Element      | font-size           | line-height       |
| :----------------------------------------------------------- | :----------- | :------------------ | :---------------- |
| [[/assets/typography/@media(s)-h1.png\|height=40px]]         | `h1`         | `1.875rem // 30px`  | `2.5rem // 40px`  |
| [[/assets/typography/@media(s)-h2.png\|height=40px]]         | `h2`         | `1.625rem // 26px`  | `2.5rem // 40px`  |
| [[/assets/typography/@media(s)-h3.png\|height=32px]]         | `h3`         | `1.375rem // 22px`  | `2rem; // 32px`   |
| [[/assets/typography/@media(s)-h4.png\|height=32px]]         | `h4`         | `1.25rem // 20px`   | `2rem; // 32px`   |
| [[/assets/typography/@media(s)-h5.png\|height=24px]]         | `h5`         | `1rem // 16px`      | `1.5rem; // 24px` |
| [[/assets/typography/@media(s)-h6.png\|height=24px]]         | `h6`         | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/@media(s)-p.png\|height=24px]]          | `p`          | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/@media(s)-li.png\|height=24px]]         | `li`         | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/@media(s)-th.png\|height=24px]]         | `th`         | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/@media(s)-td.png\|height=24px]]         | `td`         | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/@media(s)-label.png\|height=24px]]      | `label`      | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/@media(s)-blockquote.png\|height=32px]] | `blockquote` | `1.375rem // 22px`  | `2rem; // 32px`   |
| [[/assets/typography/@media(s)-pre.png\|height=56px]]        | `pre`        | `0.8125rem // 13px` | `1.5rem; // 24px` |
| [[/assets/typography/@media(s)-strong.png\|height=24px]]     | `strong`     | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/@media(s)-em.png\|height=24px]]         | `em`         | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/@media(s)-a.png\|height=24px]]          | `a`          | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/@media(s)-small.png\|height=16px]]      | `small`      | `0.6875rem // 11px` | `inherit`         |
| [[/assets/typography/@media(s)-sub.png\|height=24px]]        | `sub`        | `0.625rem // 10px`  | `inherit`         |
| [[/assets/typography/@media(s)-sup.png\|height=24px]]        | `sup`        | `0.625rem // 10px`  | `inherit`         |
| [[/assets/typography/@media(s)-code.png\|height=17px]]       | `code`       | `0.8125rem // 13px` | `inherit`         |
| [[/assets/typography/@media(s)-kbd.png\|height=22px]]        | `kbd`        | `0.8125rem // 13px` | `inherit`         |
| [[/assets/typography/@media(s)-abbr.png\|height=24px]]       | `abbr`       | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/@media(s)-mark.png\|height=23px]]       | `mark`       | `0.875rem // 14px`  | `inherit`         |

### Medium contexts

| Font                                                         | Element      | font-size           | line-height       |
| :----------------------------------------------------------- | :----------- | :------------------ | :---------------- |
| [[/assets/typography/@media(m)-h1.png\|height=48px]]         | `h1`         | `2.125rem // 34px`  | `3rem // 48px`    |
| [[/assets/typography/@media(m)-h2.png\|height=40px]]         | `h2`         | `1.875rem // 30px`  | `2.5rem // 40px`  |
| [[/assets/typography/@media(m)-h3.png\|height=40px]]         | `h3`         | `1.625rem // 26px`  | `2.5rem; // 40px` |
| [[/assets/typography/@media(m)-h4.png\|height=32px]]         | `h4`         | `1.375rem // 22px`  | `2rem; // 32px`   |
| [[/assets/typography/@media(m)-h5.png\|height=32px]]         | `h5`         | `1.25rem // 20px`   | `2rem; // 32px`   |
| [[/assets/typography/@media(m)-h6.png\|height=32px]]         | `h6`         | `1rem // 16px`      | `2rem; // 32px`   |
| [[/assets/typography/@media(m)-p.png\|height=32px]]          | `p`          | `0.9375rem // 15px` | `2rem; // 32px`   |
| [[/assets/typography/@media(m)-li.png\|height=32px]]         | `li`         | `0.9375rem // 15px` | `2rem; // 32px`   |
| [[/assets/typography/@media(m)-th.png\|height=24px]]         | `th`         | `0.9375rem // 15px` | `1.5rem; // 24px` |
| [[/assets/typography/@media(m)-td.png\|height=24px]]         | `td`         | `0.9375rem // 15px` | `1.5rem; // 24px` |
| [[/assets/typography/@media(m)-label.png\|height=32px]]      | `label`      | `0.9375rem // 15px` | `2rem; // 32px`   |
| [[/assets/typography/@media(m)-blockquote.png\|height=40px]] | `blockquote` | `1.625rem // 26px`  | `2.5rem; // 40px` |
| [[/assets/typography/@media(m)-pre.png\|height=56px]]        | `pre`        | `0.875rem // 14px`  | `1.5rem; // 24px` |
| [[/assets/typography/@media(m)-strong.png\|height=32px]]     | `strong`     | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/@media(m)-em.png\|height=32px]]         | `em`         | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/@media(m)-a.png\|height=32px]]          | `a`          | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/@media(m)-small.png\|height=24px]]      | `small`      | `0.75rem // 12px`   | `inherit`         |
| [[/assets/typography/@media(m)-sub.png\|height=32px]]        | `sub`        | `0.6875rem // 11px` | `inherit`         |
| [[/assets/typography/@media(m)-sup.png\|height=32px]]        | `sup`        | `0.6875rem // 11px` | `inherit`         |
| [[/assets/typography/@media(m)-code.png\|height=19px]]       | `code`       | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/@media(m)-kbd.png\|height=23px]]        | `kbd`        | `0.875rem // 14px`  | `inherit`         |
| [[/assets/typography/@media(m)-abbr.png\|height=32px]]       | `abbr`       | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/@media(m)-mark.png\|height=24px]]       | `mark`       | `0.9375rem // 15px` | `inherit`         |

### Large contexts

| Font                                                         | Element      | font-size           | line-height       |
| :----------------------------------------------------------- | :----------- | :------------------ | :---------------- |
| [[/assets/typography/@media(l)-h1.png\|height=48px]]         | `h1`         | `2.375rem // 38px`  | `3rem // 48px`    |
| [[/assets/typography/@media(l)-h2.png\|height=48px]]         | `h2`         | `2.125rem // 34px`  | `3rem // 48px`    |
| [[/assets/typography/@media(l)-h3.png\|height=40px]]         | `h3`         | `1.875rem // 30px`  | `2.5rem; // 40px` |
| [[/assets/typography/@media(l)-h4.png\|height=40px]]         | `h4`         | `1.625rem // 26px`  | `2.5rem; // 40px` |
| [[/assets/typography/@media(l)-h5.png\|height=32px]]         | `h5`         | `1.375rem // 22px`  | `2rem; // 32px`   |
| [[/assets/typography/@media(l)-h6.png\|height=32px]]         | `h6`         | `1.25rem // 20px`   | `2rem; // 32px`   |
| [[/assets/typography/@media(l)-p.png\|height=32px]]          | `p`          | `1rem // 16px`      | `2rem; // 32px`   |
| [[/assets/typography/@media(l)-li.png\|height=32px]]         | `li`         | `1rem // 16px`      | `2rem; // 32px`   |
| [[/assets/typography/@media(l)-th.png\|height=24px]]         | `th`         | `1rem // 16px`      | `1.5rem; // 24px` |
| [[/assets/typography/@media(l)-td.png\|height=24px]]         | `td`         | `1rem // 16px`      | `1.5rem; // 24px` |
| [[/assets/typography/@media(l)-label.png\|height=32px]]      | `label`      | `1rem // 16px`      | `2rem; // 32px`   |
| [[/assets/typography/@media(l)-blockquote.png\|height=40px]] | `blockquote` | `1.875rem // 30px`  | `2.5rem; // 40px` |
| [[/assets/typography/@media(l)-pre.png\|height=56px]]        | `pre`        | `0.9375rem // 15px` | `1.5rem; // 24px` |
| [[/assets/typography/@media(l)-strong.png\|height=32px]]     | `strong`     | `1rem // 16px`      | `inherit`         |
| [[/assets/typography/@media(l)-em.png\|height=32px]]         | `em`         | `1rem // 16px`      | `inherit`         |
| [[/assets/typography/@media(l)-a.png\|height=32px]]          | `a`          | `1rem // 16px`      | `inherit`         |
| [[/assets/typography/@media(l)-small.png\|height=24px]]      | `small`      | `0.8125rem // 13px` | `inherit`         |
| [[/assets/typography/@media(l)-sub.png\|height=32px]]        | `sub`        | `0.75rem // 12px`   | `inherit`         |
| [[/assets/typography/@media(l)-sup.png\|height=32px]]        | `sup`        | `0.75rem // 12px`   | `inherit`         |
| [[/assets/typography/@media(l)-code.png\|height=20px]]       | `code`       | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/@media(l)-kbd.png\|height=24px]]        | `kbd`        | `0.9375rem // 15px` | `inherit`         |
| [[/assets/typography/@media(l)-abbr.png\|height=32px]]       | `abbr`       | `1rem // 16px`      | `inherit`         |
| [[/assets/typography/@media(l)-mark.png\|height=26px]]       | `mark`       | `1rem // 16px`      | `inherit`         |

## Overrides

### Heading 1

[[/assets/typography/h1s.png|height=503px]]

```scss
h1 {
  // ...
  @include rem(margin, space(m) 0 space(xs));

  // overrides
  &.#{$pre}-compact {
    @include rem(margin, space(s) 0 0);
  }

  &.#{$pre}-reversed {
    color: palette(blizzard);
    @include rem(text-shadow, 0 1px 2px rgba(palette(saddle), 0.21));
  }

  &.#{$pre}-left {
    text-align: left;
  }
  &.#{$pre}-center {
    text-align: center;
  }
  &.#{$pre}-right {
    text-align: right;
  }
}
```

### Heading 2

[[/assets/typography/h2s.png|height=463px]]

```scss
h2 {
  // ...
  @include rem(margin, space(m) 0 space(xs));

  // overrides
  &.#{$pre}-compact {
    @include rem(margin, space(s) 0 0);
  }

  &.#{$pre}-reversed {
    color: palette(blizzard);
    @include rem(text-shadow, 0 1px 2px rgba(palette(saddle), 0.21));
  }

  &.#{$pre}-left {
    text-align: left;
  }
  &.#{$pre}-center {
    text-align: center;
  }
  &.#{$pre}-right {
    text-align: right;
  }
}
```

### Heading 3

[[/assets/typography/h3s.png|height=463px]]

```scss
h3 {
  // ...
  @include rem(margin, space(m) 0 space(xs));

  // overrides
  &.#{$pre}-compact {
    @include rem(margin, space(s) 0 0);
  }

  &.#{$pre}-reversed {
    color: palette(blizzard);
    @include rem(text-shadow, 0 1px 2px rgba(palette(saddle), 0.21));
  }

  &.#{$pre}-left {
    text-align: left;
  }
  &.#{$pre}-center {
    text-align: center;
  }
  &.#{$pre}-right {
    text-align: right;
  }
}
```

### Heading 4

[[/assets/typography/h4s.png|height=423px]]

```scss
h4 {
  // ...
  @include rem(margin, space(m) 0 space(xs));

  // overrides
  &.#{$pre}-compact {
    @include rem(margin, space(s) 0 0);
  }

  &.#{$pre}-reversed {
    color: palette(blizzard);
    @include rem(text-shadow, 0 1px 2px rgba(palette(saddle), 0.21));
  }

  &.#{$pre}-left {
    text-align: left;
  }
  &.#{$pre}-center {
    text-align: center;
  }
  &.#{$pre}-right {
    text-align: right;
  }
}
```

### Heading 5

[[/assets/typography/h5s.png|height=423px]]

```scss
h5 {
  // ...
  @include rem(margin, space(m) 0 space(xs));

  // overrides
  &.#{$pre}-compact {
    @include rem(margin, space(s) 0 0);
  }

  &.#{$pre}-reversed {
    color: palette(blizzard);
    @include rem(text-shadow, 0 1px 2px rgba(palette(saddle), 0.21));
  }

  &.#{$pre}-left {
    text-align: left;
  }
  &.#{$pre}-center {
    text-align: center;
  }
  &.#{$pre}-right {
    text-align: right;
  }
}
```

### Heading 6

[[/assets/typography/h6s.png|height=423px]]

```scss
h6 {
  // ...
  @include rem(margin, space(m) 0 space(xs));

  // overrides
  &.#{$pre}-compact {
    @include rem(margin, space(s) 0 0);
  }

  &.#{$pre}-reversed {
    color: palette(blizzard);
    @include rem(text-shadow, 0 1px 2px rgba(palette(saddle), 0.21));
  }

  &.#{$pre}-left {
    text-align: left;
  }
  &.#{$pre}-center {
    text-align: center;
  }
  &.#{$pre}-right {
    text-align: right;
  }
}
```

### Paragraph

[[/assets/typography/ps.png|height=423px]]

```scss
p {
  // ...
  @include rem(margin, 0 0 space(s));

  // overrides
  &.#{$pre}-compact {
    @include rem(margin, 0 0 space(xs));
  }

  &.#{$pre}-reversed {
    color: palette(blizzard);
  }

  &.#{$pre}-left {
    text-align: left;
  }
  &.#{$pre}-center {
    text-align: center;
  }
  &.#{$pre}-right {
    text-align: right;
  }
}
```
