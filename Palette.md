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

[[/assets/palette/palette-base.png|height=149px]]

### Values

|                          Swatch                           | Name          | rgb()               | #hex      |
| :-------------------------------------------------------: | :------------ | :------------------ | :-------- |
|  [[/assets/palette/swatch-amethyst.png \| height=16px]]   | `amethyst`    | `rgb(129, 67, 191)` | `#8143bf` |
|   [[/assets/palette/swatch-viking.png \| height=16px]]    | `viking`      | `rgb(17, 160, 173)` | `#11a0ad` |
|   [[/assets/palette/swatch-christi.png \| height=16px]]   | `christi`     | `rgb(49, 188, 6)`   | `#31bc06` |
| [[/assets/palette/swatch-candlelight.png \| height=16px]] | `candlelight` | `rgb(250, 218, 10)` | `#fada0a` |
|   [[/assets/palette/swatch-crusta.png \| height=16px]]    | `crusta`      | `rgb(253, 120, 71)` | `#fd7847` |
|  [[/assets/palette/swatch-cinnabar.png \| height=16px]]   | `cinnabar`    | `rgb(237, 74, 74)`  | `#ed4a4a` |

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

[[/assets/palette/palette-viking.png|height=149px]]

#### Values

|                           Swatch                           | Name    | rgb()               | #hex      |
| :--------------------------------------------------------: | :------ | :------------------ | :-------- |
| [[/assets/palette/swatch-viking-shade.png \| height=16px]] | `shade` | `rgb(5, 104, 120)`  | `#056878` |
|    [[/assets/palette/swatch-viking.png \| height=16px]]    | `base`  | `rgb(17, 160, 173)` | `#11a0ad` |
| [[/assets/palette/swatch-viking-tint.png \| height=16px]]  | `tint`  | `rgb(33, 208, 217)` | `#21d0d9` |

### Christi

[[/assets/palette/palette-christi.png|height=149px]]

#### Values

|                           Swatch                            | Name    | rgb()              | #hex      |
| :---------------------------------------------------------: | :------ | :----------------- | :-------- |
| [[/assets/palette/swatch-christi-shade.png \| height=16px]] | `shade` | `rgb(5, 104, 120)` | `#128c01` |
|    [[/assets/palette/swatch-christi.png \| height=16px]]    | `base`  | `rgb(49, 188, 6)`  | `#31bc06` |
| [[/assets/palette/swatch-christi-tint.png \| height=16px]]  | `tint`  | `rgb(88, 226, 11)` | `#58e20b` |

### Cinnabar

[[/assets/palette/palette-cinnabar.png|height=149px]]

#### Values

|                            Swatch                            | Name    | rgb()                | #hex      |
| :----------------------------------------------------------: | :------ | :------------------- | :-------- |
| [[/assets/palette/swatch-cinnabar-shade.png \| height=16px]] | `shade` | `rgb(218, 32, 32)`   | `#da2020` |
|    [[/assets/palette/swatch-cinnabar.png \| height=16px]]    | `base`  | `rgb(237, 74, 74)`   | `#ed4a4a` |
| [[/assets/palette/swatch-cinnabar-tint.png \| height=16px]]  | `tint`  | `rgb(248, 124, 124)` | `#f87c7c` |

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

[[/assets/palette/palette-charcoal.png|height=149px]]

#### Values

|                             Swatch                             | Name      | rgb()                 | #hex      |
| :------------------------------------------------------------: | :-------- | :-------------------- | :-------- |
|     [[/assets/palette/swatch-charcoal.png \| height=16px]]     | `base`    | `rgb(28, 28, 28)`     | `#1c1c1c` |
| [[/assets/palette/swatch-charcoal-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0.89)` | n/a       |

### Gunmetal

[[/assets/palette/palette-gunmetal.png|height=149px]]

#### Values

|                             Swatch                             | Name      | rgb()                 | #hex      |
| :------------------------------------------------------------: | :-------- | :-------------------- | :-------- |
|     [[/assets/palette/swatch-gunmetal.png \| height=16px]]     | `base`    | `rgb(115, 115, 115)`  | `#737373` |
| [[/assets/palette/swatch-gunmetal-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0.55)` | n/a       |

### Hurricane

[[/assets/palette/palette-hurricane.png|height=149px]]

#### Values

|                             Swatch                              | Name      | rgb()                 | #hex      |
| :-------------------------------------------------------------: | :-------- | :-------------------- | :-------- |
|     [[/assets/palette/swatch-hurricane.png \| height=16px]]     | `base`    | `rgb(168, 168, 168)`  | `#a8a8a8` |
| [[/assets/palette/swatch-hurricane-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0.34)` | n/a       |

### Fossil

[[/assets/palette/palette-fossil.png|height=149px]]

#### Values

|                            Swatch                            | Name      | rgb()                 | #hex      |
| :----------------------------------------------------------: | :-------- | :-------------------- | :-------- |
|     [[/assets/palette/swatch-fossil.png \| height=16px]]     | `base`    | `rgb(201, 201, 201)`  | `#c9c9c9` |
| [[/assets/palette/swatch-fossil-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0.21)` | n/a       |

### Alto

[[/assets/palette/palette-alto.png|height=149px]]

#### Values

|                           Swatch                           | Name      | rgb()                 | #hex      |
| :--------------------------------------------------------: | :-------- | :-------------------- | :-------- |
|     [[/assets/palette/swatch-alto.png \| height=16px]]     | `base`    | `rgb(222, 222, 222)`  | `#dedede` |
| [[/assets/palette/swatch-alto-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0.13)` | n/a       |

### Gallery

[[/assets/palette/palette-gallery.png|height=149px]]

#### Values

|                            Swatch                             | Name      | rgb()                 | #hex      |
| :-----------------------------------------------------------: | :-------- | :-------------------- | :-------- |
|     [[/assets/palette/swatch-gallery.png \| height=16px]]     | `base`    | `rgb(235, 235, 235)`  | `#ebebeb` |
| [[/assets/palette/swatch-gallery-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0.08)` | n/a       |

### Concrete

[[/assets/palette/palette-concrete.png|height=149px]]

#### Values

|                             Swatch                             | Name      | rgb()                 | #hex      |
| :------------------------------------------------------------: | :-------- | :-------------------- | :-------- |
|     [[/assets/palette/swatch-concrete.png \| height=16px]]     | `base`    | `rgb(242, 242, 242)`  | `#f2f2f2` |
| [[/assets/palette/swatch-concrete-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0.05)` | n/a       |

### Cotton

[[/assets/palette/palette-cotton.png|height=149px]]

#### Values

|                            Swatch                            | Name      | rgb()                 | #hex      |
| :----------------------------------------------------------: | :-------- | :-------------------- | :-------- |
|     [[/assets/palette/swatch-cotton.png \| height=16px]]     | `base`    | `rgb(247, 247, 247)`  | `#f7f7f7` |
| [[/assets/palette/swatch-cotton-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0.03)` | n/a       |

### Powder

[[/assets/palette/palette-powder.png|height=149px]]

#### Values

|                            Swatch                            | Name      | rgb()                 | #hex      |
| :----------------------------------------------------------: | :-------- | :-------------------- | :-------- |
|     [[/assets/palette/swatch-powder.png \| height=16px]]     | `base`    | `rgb(250, 250, 250)`  | `#fafafa` |
| [[/assets/palette/swatch-powder-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0.02)` | n/a       |

### Daisy

[[/assets/palette/palette-daisy.png|height=149px]]

#### Values

|                           Swatch                            | Name      | rgb()                 | #hex      |
| :---------------------------------------------------------: | :-------- | :-------------------- | :-------- |
|     [[/assets/palette/swatch-daisy.png \| height=16px]]     | `base`    | `rgb(252, 252, 252)`  | `#fcfcfc` |
| [[/assets/palette/swatch-daisy-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0.01)` | n/a       |

### Blizzard

[[/assets/palette/palette-blizzard.png|height=149px]]

#### Values

|                             Swatch                             | Name      | rgb()                | #hex   |
| :------------------------------------------------------------: | :-------- | :------------------- | :----- |
|     [[/assets/palette/swatch-blizzard.png \| height=16px]]     | `base`    | `rgb(255, 255, 255)` | `#fff` |
| [[/assets/palette/swatch-blizzard-overlay.png \| height=16px]] | `overlay` | `rgba(0, 0, 0, 0)`   | n/a    |

### Example usage

```scss
// SCSS declarations
.foo {
  color: palette(charcoal);
}
.bar {
  border-color: palette(alto, overlay);
}
.baz {
  background-color: palette(powder, overlay);
}
```

## Utility

[[/assets/palette/palette-utility.png|height=149px]]

### Values

|                         Swatch                          | Name        | rgb()                | #hex      |
| :-----------------------------------------------------: | :---------- | :------------------- | :-------- |
|  [[/assets/palette/swatch-saddle.png \| height=16px]]   | `saddle`    | `rgb(83, 38, 38)`    | `#532626` |
| [[/assets/palette/swatch-alabaster.png \| height=16px]] | `alabaster` | `rgb(249, 248, 248)` | `#f9f8f8` |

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
|    [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-alabaster.png \| height=16px]]    | `charcoal` + `alabaster`        |  ✓  |  ✓  |    16.08 |
|    [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-blizzard.png \| height=16px]]     | `charcoal` + `blizzard`         |  ✓  |  ✓  |    17.04 |
|      [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-daisy.png \| height=16px]]      | `charcoal` + `daisy`            |  ✓  |  ✓  |    16.61 |
|     [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-powder.png \| height=16px]]      | `charcoal` + `powder`           |  ✓  |  ✓  |    16.33 |
|     [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-cotton.png \| height=16px]]      | `charcoal` + `cotton`           |  ✓  |  ✓  |    15.91 |
|    [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-concrete.png \| height=16px]]     | `charcoal` + `concrete`         |  ✓  |  ✓  |    15.22 |
|     [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-gallery.png \| height=16px]]     | `charcoal` + `gallery`          |  ✓  |  ✓  |     14.3 |
|      [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-alto.png \| height=16px]]       | `charcoal` + `alto`             |  ✓  |  ✓  |    12.67 |
|     [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-fossil.png \| height=16px]]      | `charcoal` + `fossil`           |  ✓  |  ✓  |    10.29 |
|    [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-hurricane.png \| height=16px]]    | `charcoal` + `hurricane`        |  ✓  |  ✓  |     7.17 |
|    [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-gunmetal.png \| height=16px]]     | `charcoal` + `gunmetal`         |     |     | **3.59** |
|    [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-amethyst.png \| height=16px]]     | `charcoal` + `amethyst`         |     |     | **2.83** |
|   [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-viking-tint.png \| height=16px]]   | `charcoal` + `viking, tint`     |  ✓  |  ✓  |        9 |
|     [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-viking.png \| height=16px]]      | `charcoal` + `viking`           |  ✓  |     |      5.4 |
|  [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-viking-shade.png \| height=16px]]   | `charcoal` + `viking, shade`    |     |     | **2.64** |
|  [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-christi-tint.png \| height=16px]]   | `charcoal` + `christi, tint`    |  ✓  |  ✓  |     9.98 |
|     [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-christi.png \| height=16px]]     | `charcoal` + `christi`          |  ✓  |     |     6.76 |
|  [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-christi-shade.png \| height=16px]]  | `charcoal` + `christi, shade`   |     |     | **3.88** |
|   [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-candlelight.png \| height=16px]]   | `charcoal` + `candlelight`      |  ✓  |  ✓  |    12.25 |
|     [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-crusta.png \| height=16px]]      | `charcoal` + `crusta`           |  ✓  |     |     6.45 |
|  [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-cinnabar-tint.png \| height=16px]]  | `charcoal` + `cinnabar, tint`   |  ✓  |     |     6.63 |
|    [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-cinnabar.png \| height=16px]]     | `charcoal` + `cinnabar`         |  ✓  |     |     4.61 |
| [[/assets/palette/swatch-charcoal.png \| height=16px]] [[/assets/palette/swatch-cinnabar-shade.png \| height=16px]]  | `charcoal` + `cinnabar, shade`  |     |     | **3.42** |
| [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-cinnabar-shade.png \| height=16px]]  | `blizzard` + `cinnabar, shade`  |  ✓  |     |     4.99 |
|    [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-cinnabar.png \| height=16px]]     | `blizzard` + `cinnabar`         |     |     |  **3.7** |
|  [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-cinnabar-tint.png \| height=16px]]  | `blizzard` + `cinnabar, tint`   |     |     | **2.57** |
|     [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-crusta.png \| height=16px]]      | `blizzard` + `crusta`           |     |     | **2.64** |
|   [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-candlelight.png \| height=16px]]   | `blizzard` + `candlelight`      |     |     | **1.39** |
|  [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-christi-shade.png \| height=16px]]  | `blizzard` + `christi, shade`   |     |     |  **4.4** |
|     [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-christi.png \| height=16px]]     | `blizzard` + `christi`          |     |     | **2.52** |
|  [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-christi-tint.png \| height=16px]]   | `blizzard` + `christi, tint`    |     |     | **1.71** |
|  [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-viking-shade.png \| height=16px]]   | `blizzard` + `viking, shade`    |  ✓  |     |     6.45 |
|     [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-viking.png \| height=16px]]      | `blizzard` + `viking`           |     |     | **3.16** |
|   [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-viking-tint.png \| height=16px]]   | `blizzard` + `viking, tint`     |     |     | **1.89** |
|    [[/assets/palette/swatch-blizzard.png \| height=16px]] [[/assets/palette/swatch-amethyst.png \| height=16px]]     | `blizzard` + `amethyst`         |  ✓  |     |     6.02 |
|  [[/assets/palette/swatch-viking-shade.png \| height=16px]] [[/assets/palette/swatch-alabaster.png \| height=16px]]  | `viking, shade` + `alabaster`   |  ✓  |     |     6.08 |
|    [[/assets/palette/swatch-viking-shade.png \| height=16px]] [[/assets/palette/swatch-daisy.png \| height=16px]]    | `viking, shade` + `daisy`       |  ✓  |     |     6.28 |
|   [[/assets/palette/swatch-viking-shade.png \| height=16px]] [[/assets/palette/swatch-powder.png \| height=16px]]    | `viking, shade` + `powder`      |  ✓  |     |     6.18 |
|   [[/assets/palette/swatch-viking-shade.png \| height=16px]] [[/assets/palette/swatch-cotton.png \| height=16px]]    | `viking, shade` + `cotton`      |  ✓  |     |     6.02 |
|  [[/assets/palette/swatch-viking-shade.png \| height=16px]] [[/assets/palette/swatch-concrete.png \| height=16px]]   | `viking, shade` + `concrete`    |  ✓  |     |     5.76 |
|   [[/assets/palette/swatch-viking-shade.png \| height=16px]] [[/assets/palette/swatch-gallery.png \| height=16px]]   | `viking, shade` + `gallery`     |  ✓  |     |     5.41 |
|    [[/assets/palette/swatch-viking-shade.png \| height=16px]] [[/assets/palette/swatch-alto.png \| height=16px]]     | `viking, shade` + `alto`        |  ✓  |     |     4.79 |
|   [[/assets/palette/swatch-viking-shade.png \| height=16px]] [[/assets/palette/swatch-fossil.png \| height=16px]]    | `viking, shade` + `fossil`      |     |     | **3.89** |
| [[/assets/palette/swatch-christi-shade.png \| height=16px]] [[/assets/palette/swatch-alabaster.png \| height=16px]]  | `christi, shade` + `alabaster`  |     |     | **4.15** |
| [[/assets/palette/swatch-cinnabar-shade.png \| height=16px]] [[/assets/palette/swatch-alabaster.png \| height=16px]] | `cinnabar, shade` + `alabaster` |  ✓  |     |     4.71 |
|   [[/assets/palette/swatch-cinnabar-shade.png \| height=16px]] [[/assets/palette/swatch-daisy.png \| height=16px]]   | `cinnabar, shade` + `daisy`     |  ✓  |     |     4.86 |
|  [[/assets/palette/swatch-cinnabar-shade.png \| height=16px]] [[/assets/palette/swatch-powder.png \| height=16px]]   | `cinnabar, shade` + `powder`    |  ✓  |     |     4.78 |
|  [[/assets/palette/swatch-cinnabar-shade.png \| height=16px]] [[/assets/palette/swatch-cotton.png \| height=16px]]   | `cinnabar, shade` + `cotton`    |  ✓  |     |     4.66 |
| [[/assets/palette/swatch-cinnabar-shade.png \| height=16px]] [[/assets/palette/swatch-concrete.png \| height=16px]]  | `cinnabar, shade` + `concrete`  |     |     | **4.46** |
|    [[/assets/palette/swatch-gunmetal.png \| height=16px]] [[/assets/palette/swatch-blizzard.png \| height=16px]]     | `gunmetal` + `blizzard`         |  ✓  |     |     4.74 |
|    [[/assets/palette/swatch-gunmetal.png \| height=16px]] [[/assets/palette/swatch-alabaster.png \| height=16px]]    | `gunmetal` + `alabaster`        |     |     | **4.47** |
|    [[/assets/palette/swatch-hurricane.png \| height=16px]] [[/assets/palette/swatch-blizzard.png \| height=16px]]    | `hurricane` + `blizzard`        |     |     | **2.38** |
|   [[/assets/palette/swatch-hurricane.png \| height=16px]] [[/assets/palette/swatch-alabaster.png \| height=16px]]    | `hurricane` + `alabaster`       |     |     | **2.24** |
