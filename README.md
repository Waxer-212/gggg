# Arrow Indicator Control

A customizable animated arrow indicator control for TIA Portal HMI applications. This control displays directional arrows with animated glowing dots and supports multiple visual themes.

## 🎯 Features

- **Directional Arrows**: Support for up, down, and hidden (zero) directions
- **Animated Dot**: Glowing dot that travels along the arrow path with sinusoidal scaling animation
- **Multiple Themes**: Blue and yellow color schemes with different arrow images
- **Responsive Design**: Scales appropriately within HMI containers
- **Accessibility Support**: ARIA labels and proper screen reader support
- **Transparent Background**: Seamlessly integrates with any HMI background

## 📁 Project Structure

```
gggg/
├── manifest.json                 # Control definition and API contract
├── control/
│   ├── index.html               # Main control implementation
│   ├── unified.interface.js     # TIA Portal integration layer
│   ├── webcc.min.js            # WebCC framework (TIA Portal dependency)
│   ├── arrow.png               # Yellow theme arrow image
│   └── arrow1.png              # Blue theme arrow image
└── {guid}.zip                  # Packaged control for deployment
```

## 🔧 Properties

### Direction (`directionKey`)
Controls the arrow orientation and visibility:
- **`"up"`**: Arrow points upward (rotated 180°)
- **`"down"`**: Arrow points downward (default)
- **`"zero"`**: Arrow is hidden (display: none)

### Type (`typeKey`)
Controls the visual theme:
- **`"blue"`**: Blue theme with `arrow1.png` and cyan dot (`#b4fff7`)
- **`"yellow"`**: Yellow theme with `arrow.png` and lime dot (`#BDFF2E`)

## 🎨 Animation Details

### Dot Movement
- **Duration**: 3 seconds per cycle
- **Easing**: `ease-in-out` for smooth acceleration/deceleration
- **Path**: Travels from arrow base to arrow tip
- **Direction-aware**: Animation direction changes based on arrow orientation

### Sinusoidal Scaling
The animated dot follows a sinusoidal scaling pattern:
- **0%**: Small size (`scale(0.4)`) and invisible (`opacity: 0`)
- **10%**: Becomes visible and slightly larger (`scale(0.5)`, `opacity: 1`)
- **50%**: Peak size (`scale(1)`) - maximum visibility
- **90%**: Shrinks back (`scale(0.5)`) while remaining visible
- **100%**: Returns to small size (`scale(0.4)`) and fades out

### Glow Effects
- **Box Shadow**: Multi-layered glow effect with theme-appropriate colors
- **Filter Effects**: Complex drop shadow system for enhanced visual depth
- **Color Coordination**: Dot glow matches the selected theme

## 🛠 Technical Implementation

### Core Technologies
- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Advanced animations, transforms, and filter effects
- **Vanilla JavaScript**: No external dependencies for maximum compatibility
- **WebCC Framework**: TIA Portal integration layer

### Architecture
- **Modular Design**: Separate concerns for control logic, UI, and integration
- **Event-Driven**: Responds to property changes from TIA Portal
- **State Management**: Maintains current direction and type state
- **Property Binding**: Two-way communication with HMI runtime

### CSS Architecture
```css
.arrow-control                    /* Main container */
├── .arrow-graphic               /* Arrow positioning container */
│   ├── .arrow-image            /* PNG arrow image */
│   └── .arrow-dot              /* Animated glowing dot */
└── [data-direction="..."]      /* Direction-specific styles */
    └── [data-type="..."]       /* Theme-specific styles */
```

## 📋 API Reference

### Methods
```javascript
// Set arrow direction
ArrowControl.setDirection(direction, options)
// Parameters:
//   direction: "up" | "down" | "zero"
//   options: { propagate: boolean, force: boolean, reason: string }

// Set arrow theme
ArrowControl.setType(type, options)
// Parameters:
//   type: "blue" | "yellow" 
//   options: { propagate: boolean, force: boolean, reason: string }

// Get current values
ArrowControl.getDirection()  // Returns current direction
ArrowControl.getType()       // Returns current type
```

### Property Accessors
```javascript
// Direct property access
ArrowControl.direction = "up";     // Set direction
ArrowControl.type = "yellow";      // Set type
console.log(ArrowControl.direction); // Get direction
console.log(ArrowControl.type);      // Get type
```

### Events
The control integrates with TIA Portal's property change system and responds automatically to runtime property updates.

## 🎯 Usage in TIA Portal

### 1. Import Control
1. Copy the control folder to your HMI project
2. Import via TIA Portal's control management interface
3. Reference the control GUID: `3c723128-39e4-463c-8c9e-016c6d9a322a`

### 2. Configure Properties
```javascript
// In HMI screen scripts
this.ArrowIndicator1.direction = "up";
this.ArrowIndicator1.type = "yellow";
```

### 3. Data Binding
Bind control properties to PLC variables for dynamic updates:
- `direction` ← PLC_Direction (String)
- `type` ← PLC_Theme (String)

## 🎨 Customization

### Adding New Directions
1. Update `VALID_DIRECTIONS` in `index.html`
2. Add CSS rules for new direction
3. Update `normalizeDirection()` in `unified.interface.js`
4. Update manifest.json enum values

### Adding New Themes
1. Add new arrow image files
2. Update `VALID_TYPES` and add CSS color rules
3. Update `applyType()` function logic
4. Update manifest.json enum values

### Modifying Animation
```css
/* Adjust animation duration */
.arrow-dot {
    animation: moveDotUp 2s ease-in-out infinite; /* Changed from 3s */
}

/* Modify scaling values */
@keyframes moveDotUp {
    0% { transform: translateX(-50%) scale(0.2); }   /* Smaller start */
    50% { transform: translateX(-50%) scale(1.2); }  /* Larger peak */
    100% { transform: translateX(-50%) scale(0.2); } /* Smaller end */
}
```

## 🔍 Troubleshooting

### Control Not Visible
- Check that direction is not set to "zero"
- Verify image files exist in control folder
- Check browser console for JavaScript errors

### Animation Not Working
- Ensure CSS animations are supported
- Check for `prefers-reduced-motion` settings
- Verify no CSS conflicts with parent containers

### Property Changes Not Applied
- Check TIA Portal property binding configuration
- Verify unified interface integration
- Look for WebCC initialization errors in console

### Theme Not Switching
- Confirm image files (arrow.png, arrow1.png) exist
- Check browser network tab for loading errors
- Verify type property values match enum exactly

## 📦 Deployment

### Development
1. Edit files directly in the control folder
2. Test in TIA Portal development environment
3. Check browser developer tools for debugging

### Production
1. Package control using TIA Portal's export function
2. Distribute the generated .zip file
3. Import on target HMI systems

## 🔄 Version History

- **v4.0**: Current version with type property and sinusoidal animation
- **v3.x**: Added zero direction support
- **v2.x**: Implemented dual-theme system
- **v1.x**: Basic directional arrow functionality

## 📄 License


*Built for TIA Portal HMI • Requires WebCC Framework • Supports modern browsers*