##### Table of Contents

[Base](#base 'Base')  
[Extended](#extended 'Extended')  
[Neutral](#neutral 'Neutral')  
[Utility](#utility 'Utility')  
[Contrast ratios](#contrast-ratios 'Contrast ratios')

# Palette

Below is the OpenSpace brand palette. We are endeavouring to comply with [Web Content Accessibility Guidelines (WCAG) 2.1 A standard](https://www.w3.org/TR/WCAG/#label-in-name 'Web Content Accessibility Guidelines (WCAG) 2.1') contrast ratios, with a view to comply with WCAG 2.1 AA standard in the future.

Resources pertaining to the OpenSpace brand palette:

- [oc-ui-palette.sketchpalette](https://github.com/opencolleges/oc-ui-library-master/wiki/downloads/oc-ui-palette.sketchpalette.zip 'oc-ui-palette.sketchpalette') for Sketch
- [oc-ui-library.ase](https://github.com/opencolleges/oc-ui-library-master/wiki/downloads/oc-ui-palette.ase.zip 'oc-ui-palette.ase') for Adobe Creative Cloud

## Base

[[/assets/palette/base.png|height=140px]]

### Values

|                          Swatch                           | Name          | rgb()               | #hex      |
| :-------------------------------------------------------: | :------------ | :------------------ | :-------- |
|  [[/assets/palette/amethyst-swatch.png \| height=16px]]   | `amethyst`    | `rgb(129, 67, 191)` | `#8143bf` |
|   [[/assets/palette/viking-swatch.png \| height=16px]]    | `viking`      | `rgb(17, 160, 173)` | `#11a0ad` |
|   [[/assets/palette/christi-swatch.png \| height=16px]]   | `christi`     | `rgb(49, 188, 6)`   | `#31bc06` |
| [[/assets/palette/candlelight-swatch.png \| height=16px]] | `candlelight` | `rgb(250, 218, 10)` | `#fada0a` |
|   [[/assets/palette/crusta-swatch.png \| height=16px]]    | `crusta`      | `rgb(253, 120, 71)` | `#fd7847` |
|  [[/assets/palette/cinnabar-swatch.png \| height=16px]]   | `cinnabar`    | `rgb(237, 74, 74)`  | `#ed4a4a` |

### Example usage

```scss
// SCSS declarations
.foo {
  color: palette(amethyst);
}
.bar {
  border-color: palette(crusta);
}
.baz {
  background-color: palette(candlelight);
}
```

## Extended

### Viking

[[/assets/palette/viking.png|height=140px]]

#### Values

|                           Swatch                           | Name    | rgb()               | #hex      |
| :--------------------------------------------------------: | :------ | :------------------ | :-------- |
| [[/assets/palette/viking-shade-swatch.png \| height=16px]] | `shade` | `rgb(5, 104, 120)`  | `#056878` |
|    [[/assets/palette/viking-swatch.png \| height=16px]]    | `base`  | `rgb(17, 160, 173)` | `#11a0ad` |
| [[/assets/palette/viking-tint-swatch.png \| height=16px]]  | `tint`  | `rgb(33, 208, 217)` | `#21d0d9` |

### Christi

[[/assets/palette/christi.png|height=140px]]

#### Values

|                           Swatch                            | Name    | rgb()              | #hex      |
| :---------------------------------------------------------: | :------ | :----------------- | :-------- |
| [[/assets/palette/christi-shade-swatch.png \| height=16px]] | `shade` | `rgb(5, 104, 120)` | `#128c01` |
|    [[/assets/palette/christi-swatch.png \| height=16px]]    | `base`  | `rgb(49, 188, 6)`  | `#31bc06` |
| [[/assets/palette/christi-tint-swatch.png \| height=16px]]  | `tint`  | `rgb(88, 226, 11)` | `#58e20b` |

### Cinnabar

[[/assets/palette/cinnabar.png|height=140px]]

#### Values

|                            Swatch                            | Name    | rgb()                | #hex      |
| :----------------------------------------------------------: | :------ | :------------------- | :-------- |
| [[/assets/palette/cinnabar-shade-swatch.png \| height=16px]] | `shade` | `rgb(218, 32, 32)`   | `#da2020` |
|    [[/assets/palette/cinnabar-swatch.png \| height=16px]]    | `base`  | `rgb(237, 74, 74)`   | `#ed4a4a` |
| [[/assets/palette/cinnabar-tint-swatch.png \| height=16px]]  | `tint`  | `rgb(248, 124, 124)` | `#f87c7c` |

### Example usage

```scss
// SCSS declarations
.foo {
  color: palette(christi);
}
.bar {
  border-color: palette(cinnabar, tint);
}
.baz {
  background-color: palette(viking, shade);
}
```

## Neutral

### Charcoal

[[/assets/palette/charcoal.png|height=140px]]

#### Values

|                               Swatch                               | Name          | rgb()                 | #hex      |
| :----------------------------------------------------------------: | :------------ | :-------------------- | :-------- |
|       [[/assets/palette/charcoal-swatch.png \| height=16px]]       | `base`        | `rgb(28, 28, 28)`     | `#1c1c1c` |
| [[/assets/palette/charcoal-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0.89)` | n/a       |

### Gunmetal

[[/assets/palette/gunmetal.png|height=140px]]

#### Values

|                               Swatch                               | Name          | rgb()                 | #hex      |
| :----------------------------------------------------------------: | :------------ | :-------------------- | :-------- |
|       [[/assets/palette/gunmetal-swatch.png \| height=16px]]       | `base`        | `rgb(115, 115, 115)`  | `#737373` |
| [[/assets/palette/gunmetal-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0.55)` | n/a       |

### Hurricane

[[/assets/palette/hurricane.png|height=140px]]

#### Values

|                               Swatch                                | Name          | rgb()                 | #hex      |
| :-----------------------------------------------------------------: | :------------ | :-------------------- | :-------- |
|       [[/assets/palette/hurricane-swatch.png \| height=16px]]       | `base`        | `rgb(168, 168, 168)`  | `#a8a8a8` |
| [[/assets/palette/hurricane-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0.34)` | n/a       |

### Fossil

[[/assets/palette/fossil.png|height=140px]]

#### Values

|                              Swatch                              | Name          | rgb()                 | #hex      |
| :--------------------------------------------------------------: | :------------ | :-------------------- | :-------- |
|       [[/assets/palette/fossil-swatch.png \| height=16px]]       | `base`        | `rgb(201, 201, 201)`  | `#c9c9c9` |
| [[/assets/palette/fossil-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0.21)` | n/a       |

### Alto

[[/assets/palette/alto.png|height=140px]]

#### Values

|                             Swatch                             | Name          | rgb()                 | #hex      |
| :------------------------------------------------------------: | :------------ | :-------------------- | :-------- |
|       [[/assets/palette/alto-swatch.png \| height=16px]]       | `base`        | `rgb(222, 222, 222)`  | `#dedede` |
| [[/assets/palette/alto-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0.13)` | n/a       |

### Gallery

[[/assets/palette/gallery.png|height=140px]]

#### Values

|                              Swatch                               | Name          | rgb()                 | #hex      |
| :---------------------------------------------------------------: | :------------ | :-------------------- | :-------- |
|       [[/assets/palette/gallery-swatch.png \| height=16px]]       | `base`        | `rgb(235, 235, 235)`  | `#ebebeb` |
| [[/assets/palette/gallery-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0.08)` | n/a       |

### Concrete

[[/assets/palette/concrete.png|height=140px]]

#### Values

|                               Swatch                               | Name          | rgb()                 | #hex      |
| :----------------------------------------------------------------: | :------------ | :-------------------- | :-------- |
|       [[/assets/palette/concrete-swatch.png \| height=16px]]       | `base`        | `rgb(242, 242, 242)`  | `#f2f2f2` |
| [[/assets/palette/concrete-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0.05)` | n/a       |

### Cotton

[[/assets/palette/cotton.png|height=140px]]

#### Values

|                              Swatch                              | Name          | rgb()                 | #hex      |
| :--------------------------------------------------------------: | :------------ | :-------------------- | :-------- |
|       [[/assets/palette/cotton-swatch.png \| height=16px]]       | `base`        | `rgb(247, 247, 247)`  | `#f7f7f7` |
| [[/assets/palette/cotton-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0.03)` | n/a       |

### Powder

[[/assets/palette/powder.png|height=140px]]

#### Values

|                              Swatch                              | Name          | rgb()                 | #hex      |
| :--------------------------------------------------------------: | :------------ | :-------------------- | :-------- |
|       [[/assets/palette/powder-swatch.png \| height=16px]]       | `base`        | `rgb(250, 250, 250)`  | `#fafafa` |
| [[/assets/palette/powder-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0.02)` | n/a       |

### Daisy

[[/assets/palette/daisy.png|height=140px]]

#### Values

|                             Swatch                              | Name          | rgb()                 | #hex      |
| :-------------------------------------------------------------: | :------------ | :-------------------- | :-------- |
|       [[/assets/palette/daisy-swatch.png \| height=16px]]       | `base`        | `rgb(252, 252, 252)`  | `#fcfcfc` |
| [[/assets/palette/daisy-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0.01)` | n/a       |

### Blizzard

[[/assets/palette/blizzard.png|height=140px]]

#### Values

|                               Swatch                               | Name          | rgb()                | #hex   |
| :----------------------------------------------------------------: | :------------ | :------------------- | :----- |
|       [[/assets/palette/blizzard-swatch.png \| height=16px]]       | `base`        | `rgb(255, 255, 255)` | `#fff` |
| [[/assets/palette/blizzard-transparent-swatch.png \| height=16px]] | `transparent` | `rgba(0, 0, 0, 0)`   | n/a    |

### Example usage

```scss
// SCSS declarations
.foo {
  color: palette(charcoal);
}
.bar {
  border-color: palette(alto, transparent);
}
.baz {
  background-color: palette(powder, transparent);
}
```

## Utility

[[/assets/palette/utility.png|height=140px]]

### Values

|                         Swatch                          | Name        | rgb()                | #hex      |
| :-----------------------------------------------------: | :---------- | :------------------- | :-------- |
|  [[/assets/palette/saddle-swatch.png \| height=16px]]   | `saddle`    | `rgb(83, 38, 38)`    | `#532626` |
| [[/assets/palette/alabaster-swatch.png \| height=16px]] | `alabaster` | `rgb(249, 248, 248)` | `#f9f8f8` |

### Example usage

```scss
// SCSS declarations
.foo {
  color: palette(saddle);
}
.bar {
  border-color: palette(alabaster);
}
```

## Contrast ratios

Below is a table that outlines contrast ratios of various swatch pairings from within our palette. When designing, it's important to ensure that the pairings adhere to the WCAG 2.1 AA standard:

|                                                       Swatches                                                       | Names                           | AA  | AAA |    Ratio |
| :------------------------------------------------------------------------------------------------------------------: | :------------------------------ | :-: | :-: | -------: |
|    [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/alabaster-swatch.png \| height=16px]]    | `charcoal` + `alabaster`        |  ✓  |  ✓  |    16.08 |
|    [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/blizzard-swatch.png \| height=16px]]     | `charcoal` + `blizzard`         |  ✓  |  ✓  |    17.04 |
|      [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/daisy-swatch.png \| height=16px]]      | `charcoal` + `daisy`            |  ✓  |  ✓  |    16.61 |
|     [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/powder-swatch.png \| height=16px]]      | `charcoal` + `powder`           |  ✓  |  ✓  |    16.33 |
|     [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/cotton-swatch.png \| height=16px]]      | `charcoal` + `cotton`           |  ✓  |  ✓  |    15.91 |
|    [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/concrete-swatch.png \| height=16px]]     | `charcoal` + `concrete`         |  ✓  |  ✓  |    15.22 |
|     [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/gallery-swatch.png \| height=16px]]     | `charcoal` + `gallery`          |  ✓  |  ✓  |     14.3 |
|      [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/alto-swatch.png \| height=16px]]       | `charcoal` + `alto`             |  ✓  |  ✓  |    12.67 |
|     [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/fossil-swatch.png \| height=16px]]      | `charcoal` + `fossil`           |  ✓  |  ✓  |    10.29 |
|    [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/hurricane-swatch.png \| height=16px]]    | `charcoal` + `hurricane`        |  ✓  |  ✓  |     7.17 |
|    [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/gunmetal-swatch.png \| height=16px]]     | `charcoal` + `gunmetal`         |     |     | **3.59** |
|    [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/amethyst-swatch.png \| height=16px]]     | `charcoal` + `amethyst`         |     |     | **2.83** |
|   [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/viking-tint-swatch.png \| height=16px]]   | `charcoal` + `viking, tint`     |  ✓  |  ✓  |        9 |
|     [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/viking-swatch.png \| height=16px]]      | `charcoal` + `viking`           |  ✓  |     |      5.4 |
|  [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/viking-shade-swatch.png \| height=16px]]   | `charcoal` + `viking, shade`    |     |     | **2.64** |
|  [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/christi-tint-swatch.png \| height=16px]]   | `charcoal` + `christi, tint`    |  ✓  |  ✓  |     9.98 |
|     [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/christi-swatch.png \| height=16px]]     | `charcoal` + `christi`          |  ✓  |     |     6.76 |
|  [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/christi-shade-swatch.png \| height=16px]]  | `charcoal` + `christi, shade`   |     |     | **3.88** |
|   [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/candlelight-swatch.png \| height=16px]]   | `charcoal` + `candlelight`      |  ✓  |  ✓  |    12.25 |
|     [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/crusta-swatch.png \| height=16px]]      | `charcoal` + `crusta`           |  ✓  |     |     6.45 |
|  [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/cinnabar-tint-swatch.png \| height=16px]]  | `charcoal` + `cinnabar, tint`   |  ✓  |     |     6.63 |
|    [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/cinnabar-swatch.png \| height=16px]]     | `charcoal` + `cinnabar`         |  ✓  |     |     4.61 |
| [[/assets/palette/charcoal-swatch.png \| height=16px]] [[/assets/palette/cinnabar-shade-swatch.png \| height=16px]]  | `charcoal` + `cinnabar, shade`  |     |     | **3.42** |
| [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/cinnabar-shade-swatch.png \| height=16px]]  | `blizzard` + `cinnabar, shade`  |  ✓  |     |     4.99 |
|    [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/cinnabar-swatch.png \| height=16px]]     | `blizzard` + `cinnabar`         |     |     |  **3.7** |
|  [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/cinnabar-tint-swatch.png \| height=16px]]  | `blizzard` + `cinnabar, tint`   |     |     | **2.57** |
|     [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/crusta-swatch.png \| height=16px]]      | `blizzard` + `crusta`           |     |     | **2.64** |
|   [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/candlelight-swatch.png \| height=16px]]   | `blizzard` + `candlelight`      |     |     | **1.39** |
|  [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/christi-shade-swatch.png \| height=16px]]  | `blizzard` + `christi, shade`   |     |     |  **4.4** |
|     [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/christi-swatch.png \| height=16px]]     | `blizzard` + `christi`          |     |     | **2.52** |
|  [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/christi-tint-swatch.png \| height=16px]]   | `blizzard` + `christi, tint`    |     |     | **1.71** |
|  [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/viking-shade-swatch.png \| height=16px]]   | `blizzard` + `viking, shade`    |  ✓  |     |     6.45 |
|     [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/viking-swatch.png \| height=16px]]      | `blizzard` + `viking`           |     |     | **3.16** |
|   [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/viking-tint-swatch.png \| height=16px]]   | `blizzard` + `viking, tint`     |     |     | **1.89** |
|    [[/assets/palette/blizzard-swatch.png \| height=16px]] [[/assets/palette/amethyst-swatch.png \| height=16px]]     | `blizzard` + `amethyst`         |  ✓  |     |     6.02 |
|  [[/assets/palette/viking-shade-swatch.png \| height=16px]] [[/assets/palette/alabaster-swatch.png \| height=16px]]  | `viking, shade` + `alabaster`   |  ✓  |     |     6.08 |
|    [[/assets/palette/viking-shade-swatch.png \| height=16px]] [[/assets/palette/daisy-swatch.png \| height=16px]]    | `viking, shade` + `daisy`       |  ✓  |     |     6.28 |
|   [[/assets/palette/viking-shade-swatch.png \| height=16px]] [[/assets/palette/powder-swatch.png \| height=16px]]    | `viking, shade` + `powder`      |  ✓  |     |     6.18 |
|   [[/assets/palette/viking-shade-swatch.png \| height=16px]] [[/assets/palette/cotton-swatch.png \| height=16px]]    | `viking, shade` + `cotton`      |  ✓  |     |     6.02 |
|  [[/assets/palette/viking-shade-swatch.png \| height=16px]] [[/assets/palette/concrete-swatch.png \| height=16px]]   | `viking, shade` + `concrete`    |  ✓  |     |     5.76 |
|   [[/assets/palette/viking-shade-swatch.png \| height=16px]] [[/assets/palette/gallery-swatch.png \| height=16px]]   | `viking, shade` + `gallery`     |  ✓  |     |     5.41 |
|    [[/assets/palette/viking-shade-swatch.png \| height=16px]] [[/assets/palette/alto-swatch.png \| height=16px]]     | `viking, shade` + `alto`        |  ✓  |     |     4.79 |
|   [[/assets/palette/viking-shade-swatch.png \| height=16px]] [[/assets/palette/fossil-swatch.png \| height=16px]]    | `viking, shade` + `fossil`      |     |     | **3.89** |
| [[/assets/palette/christi-shade-swatch.png \| height=16px]] [[/assets/palette/alabaster-swatch.png \| height=16px]]  | `christi, shade` + `alabaster`  |     |     | **4.15** |
| [[/assets/palette/cinnabar-shade-swatch.png \| height=16px]] [[/assets/palette/alabaster-swatch.png \| height=16px]] | `cinnabar, shade` + `alabaster` |  ✓  |     |     4.71 |
|   [[/assets/palette/cinnabar-shade-swatch.png \| height=16px]] [[/assets/palette/daisy-swatch.png \| height=16px]]   | `cinnabar, shade` + `daisy`     |  ✓  |     |     4.86 |
|  [[/assets/palette/cinnabar-shade-swatch.png \| height=16px]] [[/assets/palette/powder-swatch.png \| height=16px]]   | `cinnabar, shade` + `powder`    |  ✓  |     |     4.78 |
|  [[/assets/palette/cinnabar-shade-swatch.png \| height=16px]] [[/assets/palette/cotton-swatch.png \| height=16px]]   | `cinnabar, shade` + `cotton`    |  ✓  |     |     4.66 |
| [[/assets/palette/cinnabar-shade-swatch.png \| height=16px]] [[/assets/palette/concrete-swatch.png \| height=16px]]  | `cinnabar, shade` + `concrete`  |     |     | **4.46** |
|    [[/assets/palette/gunmetal-swatch.png \| height=16px]] [[/assets/palette/blizzard-swatch.png \| height=16px]]     | `gunmetal` + `blizzard`         |  ✓  |     |     4.74 |
|    [[/assets/palette/gunmetal-swatch.png \| height=16px]] [[/assets/palette/alabaster-swatch.png \| height=16px]]    | `gunmetal` + `alabaster`        |     |     | **4.47** |
|    [[/assets/palette/hurricane-swatch.png \| height=16px]] [[/assets/palette/blizzard-swatch.png \| height=16px]]    | `hurricane` + `blizzard`        |     |     | **2.38** |
|   [[/assets/palette/hurricane-swatch.png \| height=16px]] [[/assets/palette/alabaster-swatch.png \| height=16px]]    | `hurricane` + `alabaster`       |     |     | **2.24** |
