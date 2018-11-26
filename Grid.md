##### Table of Contents

# Grid

The Open Colleges grid system is a 12 column grid. Designed to work within the bounds of an 8px grid. 

[[/assets/grid/default.png|height=659px]]
[[/assets/grid/compact.png|height=467px]]

**Note**: `1*` represents `.oc-1-col`.

```html
<!-- example snippet -->
<div class="oc-grid oc-compact">
  <div class="oc-row">
    <div class="oc-s-12-col oc-m-6-col oc-l-4-col">
      <!-- ... -->
    </div>
    <div class="oc-s-12-col oc-m-6-col oc-l-4-col">
      <!-- ... -->
    </div>
    <div class="oc-s-12-col oc-m-6-col oc-l-4-col">
      <!-- ... -->
    </div>
  </div>
</div>
```

```xml
<!-- add the following artboards to your 'Custom' presets array -->
<dict>
  <key>allowResizedMatching</key>
  <false/>
  <key>height</key>
  <integer>1024</integer>
  <key>name</key>
  <string>@media(s)</string>
  <key>offersLandscapeVariant</key>
  <false/>
  <key>width</key>
  <integer>320</integer>
</dict>
<dict>
  <key>allowResizedMatching</key>
  <false/>
  <key>height</key>
  <integer>1024</integer>
  <key>name</key>
  <string>@media(m)</string>
  <key>offersLandscapeVariant</key>
  <false/>
  <key>width</key>
  <integer>640</integer>
</dict>
<dict>
  <key>allowResizedMatching</key>
  <false/>
  <key>height</key>
  <integer>1024</integer>
  <key>name</key>
  <string>@media(l)</string>
  <key>offersLandscapeVariant</key>
  <false/>
  <key>width</key>
  <integer>1024</integer>
</dict>
```
