# Color Blind Helper - Prototype

A web-based tool that helps color-blind users by creating personalized color adjustments based on their specific vision patterns.

## Features

### 🎯 Core Functionality
- **Personalized Color Discrimination Test**: Learn your specific color confusion patterns
- **Adaptive Color Projection**: Automatically adjust problematic colors to be more distinguishable
- **Ishihara Validation Tests**: Verify the effectiveness of color adjustments using test patterns
- **Real-time Image Processing**: Apply color corrections to uploaded images

### 🧬 Advanced Color Science
- **Multiple Color Spaces**: Choose between LAB (recommended), HSV, and RGB color spaces
- **Color Blindness Type Detection**: Automatically detect Protanopia, Deuteranopia, or Tritanopia
- **Perceptually Uniform Adjustments**: Use LAB color space for more natural-looking corrections

### ⚙️ User Experience
- **Display Calibration**: Optional calibration step for accurate testing
- **Real-time Preview**: See adjustments update live as you change settings
- **Adjustable Strength**: Control how strong the color corrections are (0-100%)
- **Profile Management**: Export/import your personalized settings across devices

## How to Use

### Step 1: Open the WebUI
1. Open `index.html` in your web browser
2. The application works entirely in the browser - no server required

### Step 2: Calibration (Optional)
1. Adjust your monitor brightness/contrast if needed
2. Ensure you can distinguish the gradient from black to white
3. Click "Calibration OK" or "Skip Calibration"

### Step 3: Color Discrimination Test
1. Take the 5-question color discrimination test
2. For each pair, click the different color or indicate you can't see a difference
3. The system will detect your color blindness type and create personalized adjustments

### Step 4: Validation Testing
1. Click "Generate Test Patterns" to create Ishihara-style dot patterns
2. Try to identify numbers in both original and color-adjusted versions
3. Enter what you see and evaluate the results
4. This proves whether the color adjustments actually help you

### Step 5: Image Processing
1. Upload any image using the file input
2. Click "Apply Color Adjustment" to see the corrected version
3. Adjust the strength slider to fine-tune the corrections
4. Enable "Real-time Preview" for instant updates

## Testing the Hypothesis

The core hypothesis is that **personalized color projection can help color-blind users distinguish previously confusing colors**.

### Test Cases to Try:

1. **Basic Validation**: 
   - Complete the discrimination test
   - Generate validation patterns
   - Check if you can see numbers in adjusted versions that you couldn't see in originals

2. **Image Testing**:
   - Upload images with problematic color combinations (red/green charts, traffic lights, etc.)
   - Compare original vs adjusted versions
   - Test with different strength settings

3. **Settings Experimentation**:
   - Try different color space methods (LAB vs HSV vs RGB)
   - Test various adjustment strengths
   - Enable/disable real-time preview

4. **Profile Management**:
   - Export your profile after completing tests
   - Reset and import the profile to verify it works
   - Share profiles between different browsers/devices

## Technical Implementation

### Color Spaces Used
- **RGB**: Standard computer color representation
- **LAB**: Perceptually uniform color space (recommended)
- **HSV**: Hue, Saturation, Value representation

### Adjustment Algorithm
1. **Pattern Detection**: Identify which color pairs you cannot distinguish
2. **Color Space Analysis**: Calculate perceptual distance between confusing colors
3. **Adaptive Projection**: Move similar colors further apart in color space
4. **Type-specific Optimization**: Use stronger adjustments for red-green vs blue-yellow issues

### Validation Method
- **Ishihara-style Patterns**: Generate dot patterns with hidden numbers
- **Before/After Comparison**: Test the same patterns with and without adjustments
- **Quantitative Results**: Track improvement in number recognition

## Browser Compatibility

- ✅ Chrome/Chromium (recommended)
- ✅ Firefox 
- ✅ Safari
- ✅ Edge

**Requirements**: Modern browser with HTML5 Canvas and File API support.

## Troubleshooting

### Common Issues:
1. **Can't see validation numbers**: Try increasing adjustment strength or retaking the initial test
2. **No improvement**: Your color vision may be normal, or you may need a different adjustment approach
3. **Profile won't import**: Check that the JSON file is valid and from this application

### Tips for Best Results:
- Use the application in good lighting conditions
- Calibrate your monitor brightness appropriately  
- Take the discrimination test carefully and honestly
- Try different color space methods if LAB doesn't work well

## Future Enhancements

- Camera input for real-world testing
- More sophisticated LAB ↔ RGB conversion
- AR/VR integration for live color correction
- Machine learning for automatic pattern detection
- Accessibility improvements