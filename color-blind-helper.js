class ColorBlindHelper {
    constructor() {
        this.userColorProfile = {
            confusedPairs: [],
            adjustmentMap: new Map(),
            colorBlindnessType: 'unknown' // protanopia, deuteranopia, tritanopia, or mixed
        };
        this.currentTestIndex = 0;
        // Real Ishihara test images - using fallback generation due to CORS issues
        this.validationTests = [
            {
                number: "12",
                name: "Ishihara Plate 1 - Number 12",
                type: "protanopia",
                backgroundColor: {r: 210, g: 120, b: 80},
                numberColor: {r: 80, g: 160, b: 80}
            },
            {
                number: "8", 
                name: "Ishihara Plate 2 - Number 8",
                type: "deuteranopia",
                backgroundColor: {r: 190, g: 100, b: 60},
                numberColor: {r: 60, g: 140, b: 60}
            },
            {
                number: "6",
                name: "Ishihara Plate 3 - Number 6", 
                type: "protanopia",
                backgroundColor: {r: 230, g: 140, b: 40},
                numberColor: {r: 240, g: 200, b: 50}
            },
            {
                number: "29",
                name: "Ishihara Plate 4 - Number 29",
                type: "deuteranopia", 
                backgroundColor: {r: 200, g: 140, b: 140},
                numberColor: {r: 160, g: 160, b: 160}
            },
            {
                number: "5",
                name: "Ishihara Plate 5 - Number 5",
                type: "tritanopia",
                backgroundColor: {r: 120, g: 160, b: 220},
                numberColor: {r: 200, g: 180, b: 40}
            }
        ];
        this.testColors = [
            // Level 1: Basic Color Discrimination Tests
            {
                type: "similarity", 
                name: "Basic Red/Green Test",
                difficulty: 1,
                baseColor: {r: 255, g: 0, b: 0}, // Pure red
                testColors: [
                    {r: 255, g: 0, b: 0},     // Same as base (correct)
                    {r: 0, g: 255, b: 0},     // Pure green
                    {r: 0, g: 0, b: 255},     // Blue
                    {r: 255, g: 255, b: 0}    // Yellow
                ],
                question: "Which color looks MOST SIMILAR to the reference color above?"
            },
            {
                type: "odd_one_out",
                name: "Basic Color Categories", 
                difficulty: 1,
                colors: [
                    {r: 255, g: 0, b: 0},     // Red
                    {r: 255, g: 165, b: 0},   // Orange  
                    {r: 255, g: 69, b: 0},    // Red-orange
                    {r: 0, g: 255, b: 0}      // Green (odd one out)
                ],
                question: "Which color is DIFFERENT from the others?",
                correctAnswer: 3
            },
            
            // Level 2: Moderate Difficulty
            {
                type: "similarity",
                name: "Subtle Red/Green Variants",
                difficulty: 2,
                baseColor: {r: 200, g: 50, b: 50}, // Darker red
                testColors: [
                    {r: 200, g: 50, b: 50},   // Same as base (correct)
                    {r: 50, g: 200, b: 50},   // Green equivalent
                    {r: 180, g: 80, b: 50},   // Red-brown mix
                    {r: 80, g: 180, b: 50}    // Yellow-green mix
                ],
                question: "Which color looks MOST SIMILAR to the reference color above?"
            },
            {
                type: "gradient",
                name: "Red to Green Gradient",
                difficulty: 2,
                startColor: {r: 255, g: 0, b: 0},
                endColor: {r: 0, g: 255, b: 0},
                steps: 7,
                question: "How many distinct color steps can you see in this gradient?"
            },
            {
                type: "odd_one_out",
                name: "Green Shades Detection", 
                difficulty: 2,
                colors: [
                    {r: 34, g: 139, b: 34},   // Forest green
                    {r: 50, g: 205, b: 50},   // Lime green  
                    {r: 107, g: 142, b: 35},  // Olive green
                    {r: 165, g: 42, b: 42}    // Brown-red (odd one out)
                ],
                question: "Which color is DIFFERENT from the others?",
                correctAnswer: 3
            },
            
            // Level 3: Advanced Difficulty
            {
                type: "similarity",
                name: "Brown/Green Confusion Test", 
                difficulty: 3,
                baseColor: {r: 139, g: 69, b: 19}, // Brown
                testColors: [
                    {r: 139, g: 69, b: 19},   // Same as base (correct)
                    {r: 85, g: 107, b: 47},   // Dark olive green
                    {r: 160, g: 82, b: 45},   // Saddle brown
                    {r: 107, g: 142, b: 35}   // Olive drab
                ],
                question: "Which color looks MOST SIMILAR to the reference color above?"
            },
            {
                type: "gradient",
                name: "Orange to Yellow Transition",
                difficulty: 3,
                startColor: {r: 255, g: 140, b: 0},
                endColor: {r: 255, g: 215, b: 0},
                steps: 5,
                question: "How many distinct color steps can you see in this gradient?"
            },
            
            // Level 4: Blue/Purple Tests
            {
                type: "similarity",
                name: "Blue/Purple Similarity Test", 
                difficulty: 3,
                baseColor: {r: 75, g: 0, b: 130}, // Indigo
                testColors: [
                    {r: 75, g: 0, b: 130},    // Same as base (correct)
                    {r: 0, g: 0, b: 255},     // Pure blue
                    {r: 138, g: 43, b: 226},  // Blue violet
                    {r: 148, g: 0, b: 211}    // Dark violet
                ],
                question: "Which color looks MOST SIMILAR to the reference color above?"
            },
            {
                type: "odd_one_out",
                name: "Blue Variants vs Yellow", 
                difficulty: 3,
                colors: [
                    {r: 100, g: 149, b: 237}, // Cornflower blue
                    {r: 70, g: 130, b: 180},  // Steel blue
                    {r: 30, g: 144, b: 255},  // Dodger blue
                    {r: 255, g: 255, b: 0}    // Yellow (odd one out)
                ],
                question: "Which color is DIFFERENT from the others?",
                correctAnswer: 3
            },
            
            // Level 5: Very Difficult Tests
            {
                type: "similarity",
                name: "Subtle Pink/Gray Test",
                difficulty: 4,
                baseColor: {r: 255, g: 182, b: 193}, // Light pink
                testColors: [
                    {r: 255, g: 182, b: 193}, // Same as base (correct)
                    {r: 211, g: 211, b: 211}, // Light gray
                    {r: 255, g: 160, b: 122}, // Light salmon
                    {r: 230, g: 230, b: 250}  // Lavender
                ],
                question: "Which color looks MOST SIMILAR to the reference color above?"
            },
            {
                type: "gradient",
                name: "Subtle Green Variants",
                difficulty: 4,
                startColor: {r: 50, g: 180, b: 50},
                endColor: {r: 180, g: 50, b: 50},
                steps: 8,
                question: "How many distinct color steps can you see in this gradient?"
            },
            {
                type: "naming",
                name: "Ambiguous Color Naming",
                difficulty: 4,
                color: {r: 165, g: 42, b: 42},
                options: ["Red", "Brown", "Orange", "Green"],
                question: "What color is this?",
                correctAnswers: ["Red", "Brown"]
            },
            
            // Level 6: Expert Level Edge Cases
            {
                type: "similarity",
                name: "Expert: Desaturated Confusion",
                difficulty: 5,
                baseColor: {r: 128, g: 100, b: 100}, // Grayish red-brown
                testColors: [
                    {r: 128, g: 100, b: 100}, // Same as base (correct)
                    {r: 100, g: 128, b: 100}, // Grayish green-brown
                    {r: 115, g: 115, b: 100}, // Grayish yellow-brown
                    {r: 110, g: 110, b: 110}  // Pure gray
                ],
                question: "Which color looks MOST SIMILAR to the reference color above?"
            },
            {
                type: "odd_one_out",
                name: "Expert: Monochromatic Challenge", 
                difficulty: 5,
                colors: [
                    {r: 100, g: 40, b: 40},   // Dark red
                    {r: 120, g: 48, b: 48},   // Medium dark red
                    {r: 140, g: 56, b: 56},   // Medium red
                    {r: 40, g: 100, b: 40}    // Dark green (odd one out)
                ],
                question: "Which color is DIFFERENT from the others?",
                correctAnswer: 3
            },
            {
                type: "gradient",
                name: "Expert: Micro-transitions",
                difficulty: 5,
                startColor: {r: 150, g: 75, b: 75},
                endColor: {r: 75, g: 150, b: 75},
                steps: 10,
                question: "How many distinct color steps can you see in this gradient?"
            },
            
            // Ishihara-like pattern recognition tests
            {
                type: "ishihara_pattern",
                name: "Pattern Recognition: Red/Green",
                difficulty: 3,
                backgroundColor: {r: 255, g: 0, b: 0},
                numberColor: {r: 0, g: 128, b: 0},
                number: "8",
                question: "What number do you see in this dot pattern? (Enter 0 if you see no number)"
            },
            {
                type: "ishihara_pattern", 
                name: "Pattern Recognition: Brown/Green",
                difficulty: 4,
                backgroundColor: {r: 139, g: 69, b: 19},
                numberColor: {r: 34, g: 139, b: 34},
                number: "12",
                question: "What number do you see in this dot pattern? (Enter 0 if you see no number)"
            },
            {
                type: "ishihara_pattern",
                name: "Pattern Recognition: Orange/Yellow",
                difficulty: 4,
                backgroundColor: {r: 255, g: 140, b: 0},
                numberColor: {r: 255, g: 215, b: 0},
                number: "3",
                question: "What number do you see in this dot pattern? (Enter 0 if you see no number)"
            }
        ];
        
        this.init();
    }
    
    // Color space conversion utilities
    rgbToLab(r, g, b) {
        // Convert RGB to XYZ first
        let rNorm = r / 255.0;
        let gNorm = g / 255.0;
        let bNorm = b / 255.0;
        
        // Apply gamma correction
        rNorm = rNorm > 0.04045 ? Math.pow((rNorm + 0.055) / 1.055, 2.4) : rNorm / 12.92;
        gNorm = gNorm > 0.04045 ? Math.pow((gNorm + 0.055) / 1.055, 2.4) : gNorm / 12.92;
        bNorm = bNorm > 0.04045 ? Math.pow((bNorm + 0.055) / 1.055, 2.4) : bNorm / 12.92;
        
        // Convert to XYZ using sRGB matrix
        let x = rNorm * 0.4124564 + gNorm * 0.3575761 + bNorm * 0.1804375;
        let y = rNorm * 0.2126729 + gNorm * 0.7151522 + bNorm * 0.0721750;
        let z = rNorm * 0.0193339 + gNorm * 0.1191920 + bNorm * 0.9503041;
        
        // Normalize by D65 illuminant
        x = x / 0.95047;
        y = y / 1.00000;
        z = z / 1.08883;
        
        // Convert XYZ to LAB
        x = x > 0.008856 ? Math.pow(x, 1/3) : (7.787 * x + 16/116);
        y = y > 0.008856 ? Math.pow(y, 1/3) : (7.787 * y + 16/116);
        z = z > 0.008856 ? Math.pow(z, 1/3) : (7.787 * z + 16/116);
        
        const L = (116 * y) - 16;
        const a = 500 * (x - y);
        const lab_b = 200 * (y - z);
        
        return { L, a, b: lab_b };
    }
    
    rgbToHsv(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;
        
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const diff = max - min;
        
        let h = 0;
        if (diff !== 0) {
            if (max === r) {
                h = ((g - b) / diff) % 6;
            } else if (max === g) {
                h = (b - r) / diff + 2;
            } else {
                h = (r - g) / diff + 4;
            }
        }
        h = (h * 60 + 360) % 360;
        
        const s = max === 0 ? 0 : diff / max;
        const v = max;
        
        return { h, s, v };
    }
    
    // Improved color distance calculation using Delta E CIE76
    calculateColorDistance(color1, color2, method = 'lab') {
        if (method === 'lab') {
            const lab1 = this.rgbToLab(color1.r, color1.g, color1.b);
            const lab2 = this.rgbToLab(color2.r, color2.g, color2.b);
            
            return Math.sqrt(
                Math.pow(lab2.L - lab1.L, 2) +
                Math.pow(lab2.a - lab1.a, 2) +
                Math.pow(lab2.b - lab1.b, 2)
            );
        } else if (method === 'hsv') {
            const hsv1 = this.rgbToHsv(color1.r, color1.g, color1.b);
            const hsv2 = this.rgbToHsv(color2.r, color2.g, color2.b);
            
            // Circular distance for hue
            const hDiff = Math.min(Math.abs(hsv2.h - hsv1.h), 360 - Math.abs(hsv2.h - hsv1.h));
            
            return Math.sqrt(
                Math.pow(hDiff / 360, 2) +
                Math.pow(hsv2.s - hsv1.s, 2) +
                Math.pow(hsv2.v - hsv1.v, 2)
            );
        } else {
            // Default RGB Euclidean distance
            return Math.sqrt(
                Math.pow(color2.r - color1.r, 2) +
                Math.pow(color2.g - color1.g, 2) +
                Math.pow(color2.b - color1.b, 2)
            );
        }
    }
    
    init() {
        this.setupImageUpload();
        this.setupSettings();
        // Don't setup color test immediately - wait for calibration
    }
    
    skipCalibration() {
        this.startColorTest();
    }
    
    completeCalibration() {
        // Store calibration completion
        this.userColorProfile.calibrated = true;
        this.startColorTest();
    }
    
    startColorTest() {
        document.getElementById('color-test-section').style.display = 'block';
        this.setupColorTest();
    }
    
    setupColorTest() {
        const testArea = document.getElementById('color-test-area');
        this.generateColorTest();
    }
    
    generateColorTest() {
        const testArea = document.getElementById('color-test-area');
        
        if (this.currentTestIndex >= this.testColors.length) {
            this.showTestResults();
            return;
        }
        
        const currentTest = this.testColors[this.currentTestIndex];
        
        const difficultyLabels = {
            1: "🟢 Basic",
            2: "🟡 Moderate", 
            3: "🟠 Advanced",
            4: "🔴 Difficult",
            5: "⚫ Expert"
        };
        
        const difficultyLabel = difficultyLabels[currentTest.difficulty] || "❓ Unknown";
        
        testArea.innerHTML = `
            <h3>Test ${this.currentTestIndex + 1} of ${this.testColors.length}: ${currentTest.name}</h3>
            <div style="margin-bottom: 15px;">
                <span style="background: #f0f0f0; padding: 5px 10px; border-radius: 15px; font-size: 0.9em;">
                    Difficulty: ${difficultyLabel}
                </span>
            </div>
            ${this.generateTestHTML(currentTest)}
        `;
    }
    
    generateTestHTML(test) {
        switch (test.type) {
            case 'similarity':
                return this.generateSimilarityTest(test);
            case 'odd_one_out':
                return this.generateOddOneOutTest(test);
            case 'gradient':
                return this.generateGradientTest(test);
            case 'naming':
                return this.generateNamingTest(test);
            case 'ishihara_pattern':
                return this.generateIshiharaPatternTest(test);
            default:
                return '<p>Unknown test type</p>';
        }
    }
    
    generateSimilarityTest(test) {
        // Randomize the order of test colors
        const shuffledColors = [...test.testColors];
        const correctIndex = 0; // The first color is always identical to base
        const correctColor = shuffledColors[correctIndex];
        
        // Shuffle the array
        for (let i = shuffledColors.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledColors[i], shuffledColors[j]] = [shuffledColors[j], shuffledColors[i]];
        }
        
        // Find where the correct color ended up after shuffling
        const newCorrectIndex = shuffledColors.findIndex(color => 
            color.r === correctColor.r && color.g === correctColor.g && color.b === correctColor.b
        );
        
        // Store the correct answer for later validation
        test._correctAnswer = newCorrectIndex;
        
        let html = `
            <p>${test.question}</p>
            <div style="margin: 20px 0;">
                <h4>Reference Color:</h4>
                <div class="color-patch" style="background: rgb(${test.baseColor.r}, ${test.baseColor.g}, ${test.baseColor.b}); margin-bottom: 20px;">Reference</div>
            </div>
            <div class="color-test">
        `;
        
        shuffledColors.forEach((color, index) => {
            html += `<div class="color-patch" style="background: rgb(${color.r}, ${color.g}, ${color.b})" onclick="colorBlindHelper.recordResponse(${index}, 'similarity')">${String.fromCharCode(65 + index)}</div>`;
        });
        
        html += `</div>`;
        return html;
    }
    
    generateOddOneOutTest(test) {
        // Randomize the order of colors
        const shuffledColors = [...test.colors];
        const originalCorrectIndex = test.correctAnswer;
        const correctColor = shuffledColors[originalCorrectIndex];
        
        // Shuffle the array
        for (let i = shuffledColors.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledColors[i], shuffledColors[j]] = [shuffledColors[j], shuffledColors[i]];
        }
        
        // Find where the correct color ended up after shuffling
        const newCorrectIndex = shuffledColors.findIndex(color => 
            color.r === correctColor.r && color.g === correctColor.g && color.b === correctColor.b
        );
        
        // Store the new correct answer
        test._correctAnswer = newCorrectIndex;
        
        let html = `
            <p>${test.question}</p>
            <div class="color-test">
        `;
        
        shuffledColors.forEach((color, index) => {
            html += `<div class="color-patch" style="background: rgb(${color.r}, ${color.g}, ${color.b})" onclick="colorBlindHelper.recordResponse(${index}, 'odd_one_out')">${String.fromCharCode(65 + index)}</div>`;
        });
        
        html += `</div>`;
        return html;
    }
    
    generateGradientTest(test) {
        let html = `
            <p>${test.question}</p>
            <div style="margin: 20px 0;">
                <div style="display: flex; height: 60px; width: 400px; border: 1px solid #333;">
        `;
        
        for (let i = 0; i < test.steps; i++) {
            const ratio = i / (test.steps - 1);
            const r = Math.round(test.startColor.r + (test.endColor.r - test.startColor.r) * ratio);
            const g = Math.round(test.startColor.g + (test.endColor.g - test.startColor.g) * ratio);
            const b = Math.round(test.startColor.b + (test.endColor.b - test.startColor.b) * ratio);
            
            html += `<div style="background: rgb(${r}, ${g}, ${b}); flex: 1;"></div>`;
        }
        
        html += `
                </div>
            </div>
            <div style="margin: 20px 0;">
                <label>Number of distinct steps I can see: 
                    <select id="gradient-steps" onchange="colorBlindHelper.recordResponse(this.value, 'gradient')">
                        <option value="">Select...</option>
                        <option value="1">1 (looks like one solid color)</option>
        `;
        
        // Generate options up to the actual number of steps + a few extra
        for (let i = 2; i <= Math.max(test.steps + 3, 12); i++) {
            html += `<option value="${i}">${i} distinct colors</option>`;
        }
        
        html += `
                    </select>
                </label>
                <p style="font-size: 0.9em; color: #666; margin-top: 10px;">
                    <strong>Note:</strong> This gradient was designed with ${test.steps} intended steps, but you may see more or fewer depending on your color vision.
                </p>
            </div>
        `;
        return html;
    }
    
    generateNamingTest(test) {
        let html = `
            <p>${test.question}</p>
            <div style="margin: 20px 0;">
                <div class="color-patch" style="background: rgb(${test.color.r}, ${test.color.g}, ${test.color.b}); margin-bottom: 20px;">What color?</div>
            </div>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        `;
        
        test.options.forEach((option, index) => {
            html += `<button onclick="colorBlindHelper.recordResponse('${option}', 'naming')" style="padding: 10px 15px;">${option}</button>`;
        });
        
        html += `</div>`;
        return html;
    }
    
    generateIshiharaPatternTest(test) {
        const canvasId = `ishihara-test-${Date.now()}`;
        
        let html = `
            <p>${test.question}</p>
            <div style="margin: 20px 0; text-align: center;">
                <canvas id="${canvasId}" width="200" height="200" style="border: 1px solid #ccc;"></canvas>
            </div>
            <div style="margin: 20px 0;">
                <label>Number you see: 
                    <input type="text" id="ishihara-input" placeholder="Enter number or 0" style="width: 60px; margin-left: 10px;">
                    <button onclick="colorBlindHelper.recordResponse(document.getElementById('ishihara-input').value, 'ishihara_pattern')" style="margin-left: 10px;">Submit</button>
                </label>
            </div>
        `;
        
        // Generate the pattern after HTML is inserted
        setTimeout(() => {
            this.generateIshiharaPattern(canvasId, test.backgroundColor, test.numberColor, test.number);
        }, 100);
        
        return html;
    }
    
    recordResponse(response, testType) {
        const currentTest = this.testColors[this.currentTestIndex];
        let result = this.analyzeResponse(currentTest, response, testType);
        
        // Store the result
        this.userColorProfile.confusedPairs.push({
            testName: currentTest.name,
            testType: currentTest.type,
            response: response,
            analysis: result,
            colors: this.extractColorsFromTest(currentTest)
        });
        
        // If the test indicates color confusion, create adjustment mappings
        if (result.hasColorConfusion) {
            result.confusedColorPairs.forEach(pair => {
                this.generateAdjustmentForPair(pair);
            });
        }
        
        this.currentTestIndex++;
        this.generateColorTest();
    }
    
    analyzeResponse(test, response, testType) {
        switch (test.type) {
            case 'similarity':
                return this.analyzeSimilarityResponse(test, response);
            case 'odd_one_out':
                return this.analyzeOddOneOutResponse(test, response);
            case 'gradient':
                return this.analyzeGradientResponse(test, response);
            case 'naming':
                return this.analyzeNamingResponse(test, response);
            case 'ishihara_pattern':
                return this.analyzeIshiharaPatternResponse(test, response);
            default:
                return { hasColorConfusion: false, confusedColorPairs: [] };
        }
    }
    
    analyzeSimilarityResponse(test, responseIndex) {
        const expectedSimilar = test._correctAnswer || 0; // Use stored correct answer after shuffling
        const isCorrect = parseInt(responseIndex) === expectedSimilar;
        
        if (!isCorrect) {
            // User confused the reference color with something else
            const chosenColor = test.testColors[responseIndex];
            return {
                hasColorConfusion: true,
                confusedColorPairs: [[test.baseColor, chosenColor]],
                severity: this.calculateColorDistance(test.baseColor, chosenColor, 'lab'),
                description: `Confused reference color with option ${String.fromCharCode(65 + responseIndex)}`
            };
        }
        
        return { 
            hasColorConfusion: false, 
            confusedColorPairs: [],
            description: "Correctly identified similar color"
        };
    }
    
    analyzeOddOneOutResponse(test, responseIndex) {
        const correctAnswer = test._correctAnswer !== undefined ? test._correctAnswer : test.correctAnswer;
        const isCorrect = parseInt(responseIndex) === correctAnswer;
        
        if (!isCorrect) {
            // User couldn't identify the different color
            const chosenColor = test.colors[responseIndex];
            const correctColor = test.colors[test.correctAnswer];
            return {
                hasColorConfusion: true,
                confusedColorPairs: [[chosenColor, correctColor]],
                severity: this.calculateColorDistance(chosenColor, correctColor, 'lab'),
                description: `Could not distinguish the odd color out`
            };
        }
        
        return { 
            hasColorConfusion: false, 
            confusedColorPairs: [],
            description: "Correctly identified the different color"
        };
    }
    
    analyzeGradientResponse(test, stepsSeenStr) {
        const stepsSeen = parseInt(stepsSeenStr);
        const designedSteps = test.steps;
        
        // Calculate the difference from expected
        const difference = Math.abs(stepsSeen - designedSteps);
        const percentDifference = difference / designedSteps;
        
        if (stepsSeen < designedSteps - 1) {
            // User sees significantly fewer steps - strong indicator of color confusion
            return {
                hasColorConfusion: true,
                confusedColorPairs: [[test.startColor, test.endColor]],
                severity: percentDifference,
                description: `Saw ${stepsSeen} steps instead of designed ${designedSteps} - indicates difficulty distinguishing color transitions`
            };
        } else if (stepsSeen === 1) {
            // Sees only one color - major color confusion
            return {
                hasColorConfusion: true,
                confusedColorPairs: [[test.startColor, test.endColor]],
                severity: 0.9,
                description: `Sees gradient as one solid color - significant color confusion between start and end colors`
            };
        } else if (difference <= 1) {
            // Close to expected - good color discrimination
            return { 
                hasColorConfusion: false, 
                confusedColorPairs: [],
                description: `Good color discrimination (saw ${stepsSeen} vs designed ${designedSteps})`
            };
        } else if (stepsSeen > designedSteps + 2) {
            // Sees too many steps - possibly hypersensitive or over-analyzing
            return { 
                hasColorConfusion: false, 
                confusedColorPairs: [],
                description: `Excellent color discrimination - may be seeing more subtle variations than intended (${stepsSeen} vs designed ${designedSteps})`
            };
        } else {
            // Minor difference - acceptable range
            return { 
                hasColorConfusion: false, 
                confusedColorPairs: [],
                description: `Normal variation in perception (saw ${stepsSeen} vs designed ${designedSteps})`
            };
        }
    }
    
    analyzeNamingResponse(test, selectedName) {
        const isCorrect = test.correctAnswers.includes(selectedName);
        
        if (!isCorrect) {
            // User misnamed the color - indicates color perception issue
            return {
                hasColorConfusion: true,
                confusedColorPairs: [], // Can't determine specific pairs from naming
                severity: 0.5,
                description: `Named color as "${selectedName}" instead of expected names: ${test.correctAnswers.join(" or ")}`
            };
        }
        
        return { 
            hasColorConfusion: false, 
            confusedColorPairs: [],
            description: "Correctly named the color"
        };
    }
    
    analyzeIshiharaPatternResponse(test, response) {
        const userAnswer = response.toString().trim();
        const correctAnswer = test.number.toString();
        const isCorrect = userAnswer === correctAnswer;
        const sawNothing = userAnswer === "0" || userAnswer === "";
        
        if (sawNothing) {
            // User couldn't see the number at all - strong indicator of color confusion
            return {
                hasColorConfusion: true,
                confusedColorPairs: [[test.backgroundColor, test.numberColor]],
                severity: 0.9,
                description: `Could not see number "${correctAnswer}" in Ishihara pattern - significant color discrimination issue`
            };
        } else if (!isCorrect) {
            // User saw wrong number - moderate color confusion
            return {
                hasColorConfusion: true,
                confusedColorPairs: [[test.backgroundColor, test.numberColor]], 
                severity: 0.6,
                description: `Saw "${userAnswer}" instead of "${correctAnswer}" - partial color discrimination difficulty`
            };
        } else {
            // Correct answer
            return {
                hasColorConfusion: false,
                confusedColorPairs: [],
                description: `Correctly identified number "${correctAnswer}" in Ishihara pattern`
            };
        }
    }
    
    extractColorsFromTest(test) {
        switch (test.type) {
            case 'similarity':
                return [test.baseColor, ...test.testColors];
            case 'odd_one_out':
                return test.colors;
            case 'gradient':
                return [test.startColor, test.endColor];
            case 'naming':
                return [test.color];
            case 'ishihara_pattern':
                return [test.backgroundColor, test.numberColor];
            default:
                return [];
        }
    }
    
    // Detect color blindness type based on test results
    detectColorBlindnessType() {
        const confusedTests = this.userColorProfile.confusedPairs.filter(p => p.analysis.hasColorConfusion);
        
        let redGreenIssues = 0;
        let blueYellowIssues = 0;
        let gradientIssues = 0;
        
        confusedTests.forEach(test => {
            const testName = test.testName.toLowerCase();
            if (testName.includes('red') || testName.includes('green') || testName.includes('brown')) {
                redGreenIssues++;
            }
            if (testName.includes('blue') || testName.includes('purple') || testName.includes('yellow')) {
                blueYellowIssues++;
            }
            if (testName.includes('gradient') || testName.includes('transition')) {
                gradientIssues++;
            }
        });
        
        if (redGreenIssues > blueYellowIssues) {
            // Distinguish between protanopia and deuteranopia based on specific patterns
            const hasRedNamingIssue = confusedTests.some(t => 
                t.testType === 'naming' && t.testName.toLowerCase().includes('red')
            );
            this.userColorProfile.colorBlindnessType = hasRedNamingIssue ? 'protanopia' : 'deuteranopia';
        } else if (blueYellowIssues > redGreenIssues) {
            this.userColorProfile.colorBlindnessType = 'tritanopia';
        } else if (confusedTests.length > 1) {
            this.userColorProfile.colorBlindnessType = 'mixed';
        } else if (confusedTests.length === 1) {
            this.userColorProfile.colorBlindnessType = 'mild';
        } else {
            this.userColorProfile.colorBlindnessType = 'normal';
        }
        
        return this.userColorProfile.colorBlindnessType;
    }
    
    generateAdjustmentForPair(colorPair) {
        const [color1, color2] = colorPair;
        const colorBlindnessType = this.userColorProfile.colorBlindnessType || 'unknown';
        
        // Use LAB color space for more perceptually uniform adjustments
        const lab1 = this.rgbToLab(color1.r, color1.g, color1.b);
        const lab2 = this.rgbToLab(color2.r, color2.g, color2.b);
        
        // Calculate difference in LAB space
        const labDiff = {
            L: lab2.L - lab1.L,
            a: lab2.a - lab1.a,
            b: lab2.b - lab1.b
        };
        
        // Amplification factor based on color blindness type
        let amplificationFactor = 1.5;
        if (colorBlindnessType === 'protanopia' || colorBlindnessType === 'deuteranopia') {
            amplificationFactor = 2.0; // Stronger adjustment for red-green issues
        } else if (colorBlindnessType === 'tritanopia') {
            amplificationFactor = 1.8; // Moderate adjustment for blue-yellow issues
        }
        
        // Create adjusted versions by moving colors apart in LAB space
        const adjustedLab1 = {
            L: lab1.L - labDiff.L * 0.3 * amplificationFactor,
            a: lab1.a - labDiff.a * 0.5 * amplificationFactor,
            b: lab1.b - labDiff.b * 0.5 * amplificationFactor
        };
        
        const adjustedLab2 = {
            L: lab2.L + labDiff.L * 0.3 * amplificationFactor,
            a: lab2.a + labDiff.a * 0.5 * amplificationFactor,
            b: lab2.b + labDiff.b * 0.5 * amplificationFactor
        };
        
        // Convert back to RGB (simplified conversion)
        const adjusted1 = this.labToRgbApprox(adjustedLab1);
        const adjusted2 = this.labToRgbApprox(adjustedLab2);
        
        // Store the adjustment mappings
        const key1 = `${color1.r},${color1.g},${color1.b}`;
        const key2 = `${color2.r},${color2.g},${color2.b}`;
        
        this.userColorProfile.adjustmentMap.set(key1, adjusted1);
        this.userColorProfile.adjustmentMap.set(key2, adjusted2);
    }
    
    // Approximate LAB to RGB conversion (simplified for performance)
    labToRgbApprox(lab) {
        // This is a simplified approximation - for production use full conversion
        // For now, adjust based on LAB differences in RGB space
        const rgbAdjustment = {
            r: Math.max(0, Math.min(255, lab.L * 2.55 + lab.a * 0.5)),
            g: Math.max(0, Math.min(255, lab.L * 2.55 - lab.a * 0.3 + lab.b * 0.2)),
            b: Math.max(0, Math.min(255, lab.L * 2.55 - lab.b * 0.8))
        };
        
        return {
            r: Math.round(rgbAdjustment.r),
            g: Math.round(rgbAdjustment.g),
            b: Math.round(rgbAdjustment.b)
        };
    }
    
    showTestResults() {
        const resultsDiv = document.getElementById('test-results');
        const confusedTests = this.userColorProfile.confusedPairs.filter(p => p.analysis.hasColorConfusion);
        
        // Detect color blindness type
        const colorBlindnessType = this.detectColorBlindnessType();
        const typeDescriptions = {
            'protanopia': 'Red-Blind (Protanopia) - Difficulty distinguishing red from green',
            'deuteranopia': 'Green-Blind (Deuteranopia) - Difficulty distinguishing red from green', 
            'tritanopia': 'Blue-Blind (Tritanopia) - Difficulty distinguishing blue from yellow',
            'mixed': 'Mixed Color Vision Deficiency',
            'mild': 'Mild Color Vision Deficiency',
            'normal': 'Normal Color Vision',
            'unknown': 'Color Vision Pattern Not Determined'
        };
        
        let resultsHTML = `
            <h3>Smart Color Vision Test Complete!</h3>
            <p>Analysis: ${confusedTests.length} out of ${this.testColors.length} tests indicated color perception challenges.</p>
            <div style="background: #e3f2fd; padding: 15px; border-radius: 5px; margin: 15px 0;">
                <h4>🔍 Detected Color Vision Type:</h4>
                <p><strong>${typeDescriptions[colorBlindnessType]}</strong></p>
                <p><small>Personalized adjustment algorithms have been optimized for your specific pattern.</small></p>
            </div>
        `;
        
        if (confusedTests.length > 0) {
            resultsHTML += `<h4>Test Results Analysis:</h4><ul>`;
            
            this.userColorProfile.confusedPairs.forEach((test, index) => {
                const status = test.analysis.hasColorConfusion ? '🔴' : '✅';
                const description = test.analysis.description || 'No issues detected';
                resultsHTML += `<li><strong>${status} Test ${index + 1}:</strong> ${test.testName}<br>
                    <small style="color: #666;">${description}</small></li>`;
            });
            
            resultsHTML += `</ul>
                <div style="background: #f0f8ff; padding: 10px; border-radius: 5px; margin: 10px 0;">
                    <strong>Good News:</strong> Personalized color adjustment mappings have been created for ${confusedTests.length} problem area(s).
                </div>`;
        } else {
            resultsHTML += `
                <div style="background: #f0f8ff; padding: 15px; border-radius: 5px; margin: 15px 0;">
                    <strong>Excellent!</strong> You passed all tests with no significant color perception issues detected.
                    You can still test the system with images to see if subtle adjustments help.
                </div>`;
        }
        
        resultsHTML += `<p>Now let's validate these results using Ishihara-style test patterns!</p>`;
        resultsDiv.innerHTML = resultsHTML;
        resultsDiv.style.display = 'block';
        
        // Enable validation test
        this.setupValidationTest();
    }
    
    setupValidationTest() {
        // Make the validation section visible
        document.getElementById('validation-test-section').style.display = 'block';
        
        const validationArea = document.getElementById('validation-test-area');
        let validationHTML = '<h3>Validation: Can you see the numbers after color adjustment?</h3>';
        
        this.validationTests.forEach((test, index) => {
            validationHTML += `
                <div class="test-plate">
                    <div>
                        <h4>${test.name}</h4>
                        <p style="font-size: 0.9em; color: #666;">Expected answer: ${test.number}</p>
                        <div style="display: flex; gap: 20px;">
                            <div>
                                <p>Original Ishihara Pattern:</p>
                                <canvas id="original-test-${index}" width="150" height="150" style="border: 1px solid #ccc;"></canvas>
                                <div class="test-feedback">
                                    <label>Can you see the number?</label>
                                    <select id="original-response-${index}">
                                        <option value="">Select...</option>
                                        <option value="yes">Yes</option>
                                        <option value="no">No</option>
                                    </select>
                                    <input type="text" id="original-number-${index}" placeholder="What number?" style="width: 60px;">
                                </div>
                            </div>
                            <div>
                                <p>Color-Adjusted:</p>
                                <canvas id="adjusted-test-${index}" width="150" height="150" style="border: 1px solid #ccc;"></canvas>
                                <div class="test-feedback">
                                    <label>Can you see the number?</label>
                                    <select id="adjusted-response-${index}">
                                        <option value="">Select...</option>
                                        <option value="yes">Yes</option>
                                        <option value="no">No</option>
                                    </select>
                                    <input type="text" id="adjusted-number-${index}" placeholder="What number?" style="width: 60px;">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        
        validationHTML += '<div style="margin: 20px 0;">';
        validationHTML += '<button onclick="colorBlindHelper.generateValidationTests()" style="background: #28a745; font-weight: bold;">🎨 Generate Test Patterns</button>';
        validationHTML += '<button onclick="colorBlindHelper.evaluateValidationResults()" style="margin-left: 10px; background: #17a2b8;">📊 Evaluate Results</button>';
        validationHTML += '<div id="generation-status" style="margin-top: 10px; font-style: italic; color: #666;"></div>';
        validationHTML += '</div>';
        
        validationArea.innerHTML = validationHTML;
    }
    
    generateValidationTests() {
        const statusDiv = document.getElementById('generation-status');
        if (statusDiv) {
            statusDiv.textContent = 'Generating Ishihara test patterns...';
            statusDiv.style.color = '#007bff';
        }
        
        // Add a small delay to ensure DOM elements are ready
        setTimeout(() => {
            let successCount = 0;
            let totalTests = this.validationTests.length;
            
            this.validationTests.forEach((test, index) => {
                try {
                    console.log(`Generating test ${index}: ${test.name}`);
                    
                    // Generate original Ishihara pattern
                    const originalSuccess = this.generateIshiharaPattern(
                        `original-test-${index}`, 
                        test.backgroundColor, 
                        test.numberColor, 
                        test.number
                    );
                    
                    // Generate color-adjusted version
                    let adjustedSuccess = false;
                    if (this.userColorProfile.adjustmentMap.size > 0) {
                        // Apply color adjustments to the background and number colors
                        const adjustedBgColor = this.findBestAdjustment(
                            test.backgroundColor.r, 
                            test.backgroundColor.g, 
                            test.backgroundColor.b
                        ) || test.backgroundColor;
                        
                        const adjustedNumColor = this.findBestAdjustment(
                            test.numberColor.r, 
                            test.numberColor.g, 
                            test.numberColor.b
                        ) || test.numberColor;
                        
                        // Generate adjusted pattern with enhanced colors
                        adjustedSuccess = this.generateIshiharaPattern(
                            `adjusted-test-${index}`, 
                            adjustedBgColor, 
                            adjustedNumColor, 
                            test.number
                        );
                    } else {
                        // No adjustments available - create a slightly enhanced version
                        console.warn('No color adjustments available, creating enhanced version');
                        const enhancedBgColor = {
                            r: Math.max(0, Math.min(255, test.backgroundColor.r * 1.1)),
                            g: Math.max(0, Math.min(255, test.backgroundColor.g * 0.9)),
                            b: Math.max(0, Math.min(255, test.backgroundColor.b * 0.9))
                        };
                        const enhancedNumColor = {
                            r: Math.max(0, Math.min(255, test.numberColor.r * 0.8)),
                            g: Math.max(0, Math.min(255, test.numberColor.g * 1.2)),
                            b: Math.max(0, Math.min(255, test.numberColor.b * 0.8))
                        };
                        
                        adjustedSuccess = this.generateIshiharaPattern(
                            `adjusted-test-${index}`, 
                            enhancedBgColor, 
                            enhancedNumColor, 
                            test.number
                        );
                    }
                    
                    if (originalSuccess && adjustedSuccess) {
                        successCount++;
                        console.log(`Successfully generated test ${index}`);
                    } else {
                        console.warn(`Partial success for test ${index}: original=${originalSuccess}, adjusted=${adjustedSuccess}`);
                    }
                    
                } catch (error) {
                    console.error(`Error generating test ${index}:`, error);
                }
            });
            
            if (statusDiv) {
                if (successCount === totalTests) {
                    statusDiv.textContent = `✅ Successfully generated ${successCount}/${totalTests} Ishihara test patterns!`;
                    statusDiv.style.color = '#28a745';
                } else {
                    statusDiv.textContent = `⚠️ Generated ${successCount}/${totalTests} test patterns successfully.`;
                    statusDiv.style.color = '#ffc107';
                }
            }
        }, 500);
    }
    
    processIshiharaImage(sourceImg, targetCanvasId) {
        try {
            const canvas = document.getElementById(targetCanvasId);
            if (!canvas) {
                console.error(`Target canvas ${targetCanvasId} not found`);
                return false;
            }
            
            const ctx = canvas.getContext('2d');
            canvas.width = 150;
            canvas.height = 150;
            
            console.log(`Processing Ishihara image for canvas ${targetCanvasId}`);
            
            // Check if source image is loaded and accessible
            if (!sourceImg.complete || !sourceImg.naturalWidth) {
                console.error('Source image not loaded properly');
                return false;
            }
            
            // Clear canvas first
            ctx.clearRect(0, 0, 150, 150);
            
            // Draw the original image
            ctx.drawImage(sourceImg, 0, 0, 150, 150);
            
            // Check if we have any color adjustments to apply
            if (this.userColorProfile.adjustmentMap.size === 0) {
                console.warn('No color adjustments available - copying original image');
                return true; // Image is drawn but not adjusted
            }
            
            // Get image data for processing
            let imageData, processedData;
            try {
                imageData = ctx.getImageData(0, 0, 150, 150);
                processedData = new ImageData(
                    new Uint8ClampedArray(imageData.data),
                    imageData.width,
                    imageData.height
                );
            } catch (securityError) {
                console.error('CORS error - cannot process cross-origin image:', securityError);
                // Fallback: draw original image without processing
                ctx.drawImage(sourceImg, 0, 0, 150, 150);
                return true;
            }
            
            // Apply color adjustments using our existing algorithm
            this.applyColorAdjustments(processedData);
            
            // Put the adjusted image data back
            ctx.putImageData(processedData, 0, 0);
            
            console.log(`Successfully processed Ishihara image for ${targetCanvasId}`);
            return true;
            
        } catch (error) {
            console.error('Error processing Ishihara image:', error);
            
            // Fallback: try to at least draw the original image
            try {
                const canvas = document.getElementById(targetCanvasId);
                if (canvas && sourceImg.complete) {
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(sourceImg, 0, 0, 150, 150);
                }
            } catch (fallbackError) {
                console.error('Fallback also failed:', fallbackError);
            }
            
            return false;
        }
    }
    
    handleImageError(index) {
        console.warn(`Failed to load Ishihara image ${index}, will use fallback pattern`);
        const test = this.validationTests[index];
        
        // Replace the failed image with a generated pattern
        const imgElement = document.getElementById(`original-test-${index}`);
        if (imgElement) {
            const canvas = document.createElement('canvas');
            canvas.width = 150;
            canvas.height = 150;
            canvas.style.cssText = imgElement.style.cssText;
            
            this.generateIshiharaPattern(canvas.id, test.fallback, test.fallback.numColor, test.number);
            imgElement.parentNode.replaceChild(canvas, imgElement);
            canvas.id = `original-test-${index}`;
        }
    }
    
    generateIshiharaPattern(canvasId, bgColor, numColor, number) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.error(`Canvas with id ${canvasId} not found`);
            return false;
        }
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        if (width === 0 || height === 0) {
            console.error(`Canvas ${canvasId} has zero dimensions: ${width}x${height}`);
            return false;
        }
        
        // Clear canvas with light background
        ctx.fillStyle = '#f8f8f8';
        ctx.fillRect(0, 0, width, height);
        
        // Create a circular mask for authentic look
        const centerX = width / 2;
        const centerY = height / 2;
        const circleRadius = Math.min(width, height) * 0.45;
        
        // Draw dense background dots (much more realistic density)
        const totalDots = Math.floor((width * height) / 25); // Much denser
        
        for (let i = 0; i < totalDots; i++) {
            const angle = Math.random() * 2 * Math.PI;
            const distance = Math.sqrt(Math.random()) * circleRadius;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            // Skip if outside circle
            const distFromCenter = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
            if (distFromCenter > circleRadius) continue;
            
            // More realistic dot sizes (smaller and more varied)
            const radius = Math.random() * 4 + 2;
            
            // Much more varied background colors (realistic medical test variation)
            const colorVariation = 45;
            const r = Math.max(0, Math.min(255, bgColor.r + (Math.random() - 0.5) * colorVariation));
            const g = Math.max(0, Math.min(255, bgColor.g + (Math.random() - 0.5) * colorVariation));
            const b = Math.max(0, Math.min(255, bgColor.b + (Math.random() - 0.5) * colorVariation));
            
            ctx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, 2 * Math.PI);
            ctx.fill();
        }
        
        // Draw number dots with much higher density and realistic distribution
        const fontSize = Math.min(width, height) * 0.35;
        ctx.font = `bold ${fontSize}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Create a temporary canvas to get the text shape
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = width;
        tempCanvas.height = height;
        const tempCtx = tempCanvas.getContext('2d');
        tempCtx.font = `bold ${fontSize}px Arial`;
        tempCtx.textAlign = 'center';
        tempCtx.textBaseline = 'middle';
        tempCtx.fillStyle = 'white';
        tempCtx.fillText(number, centerX, centerY);
        
        // Get the text pixels
        const textData = tempCtx.getImageData(0, 0, width, height);
        
        // Much denser number dots for realistic appearance
        const numberDotAttempts = Math.floor((width * height) / 15);
        let numberDotsPlaced = 0;
        
        for (let i = 0; i < numberDotAttempts && numberDotsPlaced < numberDotAttempts * 0.4; i++) {
            // Use circular distribution for more authentic look
            const angle = Math.random() * 2 * Math.PI;
            const distance = Math.sqrt(Math.random()) * circleRadius * 0.8;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            // Check bounds
            if (x < 0 || x >= width || y < 0 || y >= height) continue;
            
            const pixelIndex = (Math.floor(y) * width + Math.floor(x)) * 4;
            
            if (textData.data[pixelIndex + 3] > 0) { // If pixel is part of text
                // More realistic dot sizes
                const radius = Math.random() * 3.5 + 1.5;
                
                // More subtle color variation for number dots
                const colorVariation = 25;
                const r = Math.max(0, Math.min(255, numColor.r + (Math.random() - 0.5) * colorVariation));
                const g = Math.max(0, Math.min(255, numColor.g + (Math.random() - 0.5) * colorVariation));
                const b = Math.max(0, Math.min(255, numColor.b + (Math.random() - 0.5) * colorVariation));
                
                ctx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, 2 * Math.PI);
                ctx.fill();
                
                numberDotsPlaced++;
            }
        }
        
        // Add circular border like real Ishihara tests
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, circleRadius, 0, 2 * Math.PI);
        ctx.stroke();
        
        return true; // Successfully generated pattern
    }
    
    findBestAdjustmentForColor(color) {
        // Find if this color has an adjustment mapping
        let bestMatch = null;
        let minDistance = Infinity;
        
        for (const [originalColorKey, adjustedColor] of this.userColorProfile.adjustmentMap) {
            const [origR, origG, origB] = originalColorKey.split(',').map(Number);
            
            const distance = Math.sqrt(
                Math.pow(color.r - origR, 2) +
                Math.pow(color.g - origG, 2) +
                Math.pow(color.b - origB, 2)
            );
            
            if (distance < 50 && distance < minDistance) {
                minDistance = distance;
                bestMatch = adjustedColor;
            }
        }
        
        return bestMatch;
    }
    
    evaluateValidationResults() {
        const resultsDiv = document.getElementById('validation-results');
        let improvements = 0;
        let totalTests = this.validationTests.length;
        let resultsHTML = '<h3>Validation Results:</h3>';
        
        this.validationTests.forEach((test, index) => {
            const originalCanSee = document.getElementById(`original-response-${index}`).value === 'yes';
            const originalNumber = document.getElementById(`original-number-${index}`).value;
            const adjustedCanSee = document.getElementById(`adjusted-response-${index}`).value === 'yes';
            const adjustedNumber = document.getElementById(`adjusted-number-${index}`).value;
            
            const originalCorrect = originalCanSee && originalNumber === test.number;
            const adjustedCorrect = adjustedCanSee && adjustedNumber === test.number;
            
            resultsHTML += `<div style="margin: 10px 0; padding: 10px; border: 1px solid #ddd;">`;
            resultsHTML += `<strong>${test.name}:</strong><br>`;
            resultsHTML += `Original: ${originalCorrect ? '✅ Correct' : '❌ Incorrect'} (Saw: "${originalNumber}")<br>`;
            resultsHTML += `Adjusted: ${adjustedCorrect ? '✅ Correct' : '❌ Incorrect'} (Saw: "${adjustedNumber}")<br>`;
            
            if (!originalCorrect && adjustedCorrect) {
                resultsHTML += `<span style="color: green;">✨ Improvement! Color adjustment helped!</span>`;
                improvements++;
            } else if (originalCorrect && !adjustedCorrect) {
                resultsHTML += `<span style="color: red;">⚠️ Adjustment made it worse</span>`;
            } else if (!originalCorrect && !adjustedCorrect) {
                resultsHTML += `<span style="color: orange;">📝 No improvement - may need stronger adjustment</span>`;
            } else {
                resultsHTML += `<span style="color: blue;">👍 You could see both versions</span>`;
            }
            resultsHTML += `</div>`;
        });
        
        resultsHTML += `<div style="margin-top: 20px; padding: 15px; background: #f0f8ff; border-radius: 5px;">`;
        resultsHTML += `<strong>Summary: Color adjustment improved ${improvements} out of ${totalTests} tests</strong><br>`;
        
        if (improvements > 0) {
            resultsHTML += `<span style="color: green;">Great! The color adjustments are helping your color vision.</span>`;
        } else {
            resultsHTML += `<span style="color: orange;">The current adjustments may need fine-tuning. Try adjusting the strength or retaking the initial test.</span>`;
        }
        resultsHTML += `</div>`;
        
        resultsDiv.innerHTML = resultsHTML;
        resultsDiv.style.display = 'block';
    }
    
    setupImageUpload() {
        const uploadInput = document.getElementById('image-upload');
        uploadInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.loadImage(file);
            }
        });
    }
    
    loadImage(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                this.drawOriginalImage(img);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
    
    drawOriginalImage(img) {
        const canvas = document.getElementById('original-canvas');
        const ctx = canvas.getContext('2d');
        
        // Scale image to fit canvas
        const maxWidth = 400;
        const maxHeight = 300;
        let { width, height } = img;
        
        if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
        }
        if (height > maxHeight) {
            width = (width * maxHeight) / height;
            height = maxHeight;
        }
        
        canvas.width = width;
        canvas.height = height;
        
        ctx.drawImage(img, 0, 0, width, height);
    }
    
    processImage() {
        const originalCanvas = document.getElementById('original-canvas');
        const processedCanvas = document.getElementById('processed-canvas');
        
        if (!originalCanvas || !originalCanvas.width || !originalCanvas.height) {
            alert('Please upload an image first!');
            return;
        }
        
        console.log('Processing image with', this.userColorProfile.adjustmentMap.size, 'color adjustments');
        
        try {
            const originalCtx = originalCanvas.getContext('2d');
            const processedCtx = processedCanvas.getContext('2d');
            
            processedCanvas.width = originalCanvas.width;
            processedCanvas.height = originalCanvas.height;
            
            const imageData = originalCtx.getImageData(0, 0, originalCanvas.width, originalCanvas.height);
            const processedData = new ImageData(
                new Uint8ClampedArray(imageData.data),
                imageData.width,
                imageData.height
            );
            
            // Check if user has completed the color tests
            if (this.userColorProfile.adjustmentMap.size === 0) {
                // Apply generic color enhancement for demonstration
                console.log('No personalized adjustments available, applying generic enhancement');
                this.applyGenericColorEnhancement(processedData);
                alert('⚠️ No personalized color adjustments available! Applied generic enhancement for demonstration.\n\nTo get personalized adjustments:\n1. Complete Step 1: Color Discrimination Test\n2. Then try processing images again');
            } else {
                // Apply personalized color adjustments
                this.applyColorAdjustments(processedData);
            }
            
            // Draw the processed image
            processedCtx.putImageData(processedData, 0, 0);
            
            console.log('Image processing completed successfully');
            
        } catch (error) {
            console.error('Error processing image:', error);
            alert('Error processing image. Please try again.');
        }
    }
    
    applyColorAdjustments(imageData) {
        const data = imageData.data;
        const adjustmentStrength = document.getElementById('adjustment-strength').value / 100;
        let adjustedPixels = 0;
        
        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            // Find the closest color in our adjustment map
            const adjustedColor = this.findBestAdjustment(r, g, b);
            
            if (adjustedColor) {
                // Apply adjustment with strength factor
                data[i] = Math.round(r + (adjustedColor.r - r) * adjustmentStrength);
                data[i + 1] = Math.round(g + (adjustedColor.g - g) * adjustmentStrength);
                data[i + 2] = Math.round(b + (adjustedColor.b - b) * adjustmentStrength);
                adjustedPixels++;
            }
        }
        
        console.log(`Applied personalized adjustments to ${adjustedPixels} pixels`);
    }
    
    applyGenericColorEnhancement(imageData) {
        const data = imageData.data;
        const adjustmentStrength = document.getElementById('adjustment-strength').value / 100;
        
        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            // Apply generic red-green enhancement (most common color blindness)
            // Enhance contrast between red and green colors
            if (r > g + 20 && r > b + 20) {
                // Reddish pixel - make it more red and less green
                const newR = Math.min(255, r + 30 * adjustmentStrength);
                const newG = Math.max(0, g - 15 * adjustmentStrength);
                data[i] = Math.round(newR);
                data[i + 1] = Math.round(newG);
            } else if (g > r + 20 && g > b + 20) {
                // Greenish pixel - make it more green and less red
                const newG = Math.min(255, g + 30 * adjustmentStrength);
                const newR = Math.max(0, r - 15 * adjustmentStrength);
                data[i] = Math.round(newR);
                data[i + 1] = Math.round(newG);
            } else if (Math.abs(r - g) < 30 && (r > 100 || g > 100)) {
                // Brownish/muddy colors - often confused with green
                if (r > g) {
                    // Make it more brown/red
                    data[i] = Math.min(255, Math.round(r + 20 * adjustmentStrength));
                    data[i + 1] = Math.max(0, Math.round(g - 10 * adjustmentStrength));
                } else {
                    // Make it more green
                    data[i] = Math.max(0, Math.round(r - 10 * adjustmentStrength));
                    data[i + 1] = Math.min(255, Math.round(g + 20 * adjustmentStrength));
                }
            }
        }
        
        console.log('Applied generic red-green color enhancement');
    }
    
    findBestAdjustment(r, g, b) {
        let bestMatch = null;
        let minDistance = Infinity;
        const colorSpaceMethod = document.getElementById('color-space-method')?.value || 'lab';
        const threshold = colorSpaceMethod === 'lab' ? 15 : (colorSpaceMethod === 'hsv' ? 0.3 : 50);
        
        const pixelColor = {r, g, b};
        
        // Check each color in our adjustment map
        for (const [originalColorKey, adjustedColor] of this.userColorProfile.adjustmentMap) {
            const [origR, origG, origB] = originalColorKey.split(',').map(Number);
            const mapColor = {r: origR, g: origG, b: origB};
            
            // Calculate color distance using selected method
            const distance = this.calculateColorDistance(pixelColor, mapColor, colorSpaceMethod);
            
            // If this pixel is close enough to a problematic color, apply adjustment
            if (distance < threshold && distance < minDistance) {
                minDistance = distance;
                bestMatch = adjustedColor;
            }
        }
        
        return bestMatch;
    }
    
    setupSettings() {
        const strengthSlider = document.getElementById('adjustment-strength');
        const strengthValue = document.getElementById('strength-value');
        const realTimePreview = document.getElementById('real-time-preview');
        const colorSpaceMethod = document.getElementById('color-space-method');
        
        strengthSlider.addEventListener('input', (e) => {
            strengthValue.textContent = e.target.value;
            if (realTimePreview.checked && this.hasLoadedImage()) {
                this.processImage();
            }
        });
        
        realTimePreview.addEventListener('change', (e) => {
            if (e.target.checked && this.hasLoadedImage()) {
                this.processImage();
            }
        });
        
        colorSpaceMethod.addEventListener('change', (e) => {
            if (realTimePreview.checked && this.hasLoadedImage()) {
                this.processImage();
            }
        });
    }
    
    hasLoadedImage() {
        const canvas = document.getElementById('original-canvas');
        return canvas.width > 0 && canvas.height > 0;
    }
    
    generateStandardImages() {
        const container = document.getElementById('standard-images');
        container.innerHTML = '';
        
        const standardTests = [
            {
                name: "Ishihara Plate 1 - Number 12",
                type: "ishihara",
                number: "12",
                bgColor: {r: 255, g: 0, b: 0},
                numColor: {r: 0, g: 128, b: 0},
                description: "Classic red/green discrimination test"
            },
            {
                name: "Ishihara Plate 2 - Number 8",
                type: "ishihara", 
                number: "8",
                bgColor: {r: 139, g: 69, b: 19},
                numColor: {r: 34, g: 139, b: 34},
                description: "Brown/green confusion test"
            },
            {
                name: "Ishihara Plate 3 - Number 29",
                type: "ishihara",
                number: "29", 
                bgColor: {r: 255, g: 165, b: 0},
                numColor: {r: 255, g: 255, b: 0},
                description: "Orange/yellow discrimination"
            },
            {
                name: "Color Vision Chart",
                type: "chart",
                colors: [
                    {r: 255, g: 0, b: 0, name: "Red"},
                    {r: 0, g: 255, b: 0, name: "Green"},
                    {r: 139, g: 69, b: 19, name: "Brown"},
                    {r: 255, g: 165, b: 0, name: "Orange"},
                    {r: 0, g: 0, b: 255, name: "Blue"},
                    {r: 128, g: 0, b: 128, name: "Purple"}
                ],
                description: "Multi-color identification chart"
            },
            {
                name: "Traffic Light Simulation",
                type: "traffic",
                colors: [
                    {r: 255, g: 0, b: 0, position: "top"},
                    {r: 255, g: 255, b: 0, position: "middle"}, 
                    {r: 0, g: 255, b: 0, position: "bottom"}
                ],
                description: "Real-world traffic light colors"
            },
            {
                name: "D-15 Hue Test Sample",
                type: "hue_circle",
                description: "Farnsworth D-15 style hue discrimination"
            }
        ];
        
        standardTests.forEach((test, index) => {
            const imageContainer = document.createElement('div');
            imageContainer.style.cssText = 'text-align: center; border: 1px solid #ddd; border-radius: 8px; padding: 15px; background: white;';
            
            const canvas = document.createElement('canvas');
            canvas.width = 180;
            canvas.height = 180;
            canvas.style.cssText = 'border: 1px solid #ccc; cursor: pointer; display: block; margin: 0 auto 10px;';
            canvas.id = `standard-test-${index}`;
            
            const title = document.createElement('h4');
            title.textContent = test.name;
            title.style.margin = '0 0 5px 0';
            
            const description = document.createElement('p');
            description.textContent = test.description;
            description.style.cssText = 'font-size: 0.8em; color: #666; margin: 0 0 10px 0;';
            
            const button = document.createElement('button');
            button.textContent = 'Test This Image';
            button.style.cssText = 'background: #007bff; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;';
            button.onclick = () => this.loadStandardTest(test, canvas);
            
            imageContainer.appendChild(title);
            imageContainer.appendChild(canvas);
            imageContainer.appendChild(description);
            imageContainer.appendChild(button);
            container.appendChild(imageContainer);
            
            // Generate the test image
            this.generateStandardTestImage(canvas, test);
        });
    }
    
    generateStandardTestImage(canvas, test) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        ctx.clearRect(0, 0, width, height);
        
        switch (test.type) {
            case 'ishihara':
                this.generateMiniIshiharaPattern(ctx, width, height, test.bgColor, test.numColor, test.number);
                break;
            case 'chart':
                this.generateColorChart(ctx, width, height, test.colors);
                break;
            case 'traffic':
                this.generateTrafficLight(ctx, width, height, test.colors);
                break;
            case 'hue_circle':
                this.generateHueCircle(ctx, width, height);
                break;
        }
    }
    
    generateMiniIshiharaPattern(ctx, width, height, bgColor, numColor, number) {
        // Generate background dots
        for (let i = 0; i < 300; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const radius = Math.random() * 6 + 2;
            
            const colorVariation = 25;
            const r = Math.max(0, Math.min(255, bgColor.r + (Math.random() - 0.5) * colorVariation));
            const g = Math.max(0, Math.min(255, bgColor.g + (Math.random() - 0.5) * colorVariation));
            const b = Math.max(0, Math.min(255, bgColor.b + (Math.random() - 0.5) * colorVariation));
            
            ctx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, 2 * Math.PI);
            ctx.fill();
        }
        
        // Generate number dots
        ctx.font = 'bold 40px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = width;
        tempCanvas.height = height;
        const tempCtx = tempCanvas.getContext('2d');
        tempCtx.font = 'bold 40px Arial';
        tempCtx.textAlign = 'center';
        tempCtx.textBaseline = 'middle';
        tempCtx.fillStyle = 'white';
        tempCtx.fillText(number, width/2, height/2);
        
        const textData = tempCtx.getImageData(0, 0, width, height);
        
        for (let i = 0; i < 150; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const pixelIndex = (Math.floor(y) * width + Math.floor(x)) * 4;
            
            if (textData.data[pixelIndex + 3] > 0) {
                const radius = Math.random() * 5 + 2;
                
                const colorVariation = 15;
                const r = Math.max(0, Math.min(255, numColor.r + (Math.random() - 0.5) * colorVariation));
                const g = Math.max(0, Math.min(255, numColor.g + (Math.random() - 0.5) * colorVariation));
                const b = Math.max(0, Math.min(255, numColor.b + (Math.random() - 0.5) * colorVariation));
                
                ctx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, 2 * Math.PI);
                ctx.fill();
            }
        }
    }
    
    generateColorChart(ctx, width, height, colors) {
        const cols = 3;
        const rows = 2;
        const cellWidth = width / cols;
        const cellHeight = height / rows;
        
        colors.forEach((color, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const x = col * cellWidth;
            const y = row * cellHeight;
            
            ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
            ctx.fillRect(x, y, cellWidth, cellHeight);
            
            // Add label
            ctx.fillStyle = 'white';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(color.name, x + cellWidth/2, y + cellHeight/2);
        });
    }
    
    generateTrafficLight(ctx, width, height) {
        // Black background
        ctx.fillStyle = '#333';
        ctx.fillRect(0, 0, width, height);
        
        const centerX = width / 2;
        const radius = Math.min(width, height) / 8;
        const spacing = height / 4;
        
        // Red light
        ctx.fillStyle = 'rgb(255, 0, 0)';
        ctx.beginPath();
        ctx.arc(centerX, spacing, radius, 0, 2 * Math.PI);
        ctx.fill();
        
        // Yellow light
        ctx.fillStyle = 'rgb(255, 255, 0)';
        ctx.beginPath();
        ctx.arc(centerX, spacing * 2, radius, 0, 2 * Math.PI);
        ctx.fill();
        
        // Green light
        ctx.fillStyle = 'rgb(0, 255, 0)';
        ctx.beginPath();
        ctx.arc(centerX, spacing * 3, radius, 0, 2 * Math.PI);
        ctx.fill();
    }
    
    generateHueCircle(ctx, width, height) {
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) / 3;
        
        for (let i = 0; i < 15; i++) {
            const angle = (i / 15) * 2 * Math.PI;
            const hue = (i / 15) * 360;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            
            ctx.fillStyle = `hsl(${hue}, 80%, 50%)`;
            ctx.beginPath();
            ctx.arc(x, y, 15, 0, 2 * Math.PI);
            ctx.fill();
            
            // Add number
            ctx.fillStyle = 'white';
            ctx.font = 'bold 10px Arial';
            ctx.textAlign = 'center';
            ctx.fillText((i + 1).toString(), x, y + 3);
        }
    }
    
    loadStandardTest(test, sourceCanvas) {
        const originalCanvas = document.getElementById('original-canvas');
        const originalCtx = originalCanvas.getContext('2d');
        
        // Copy the standard test to the original canvas
        originalCanvas.width = sourceCanvas.width;
        originalCanvas.height = sourceCanvas.height;
        originalCtx.drawImage(sourceCanvas, 0, 0);
        
        // Auto-process with color adjustments
        this.processImage();
    }
    
    exportProfile() {
        if (this.userColorProfile.confusedPairs.length === 0) {
            alert('Please complete the color discrimination test first before exporting a profile.');
            return;
        }
        
        const profileData = {
            version: "1.0",
            timestamp: new Date().toISOString(),
            colorBlindnessType: this.userColorProfile.colorBlindnessType,
            confusedPairs: this.userColorProfile.confusedPairs,
            adjustmentMap: Array.from(this.userColorProfile.adjustmentMap.entries()),
            calibrated: this.userColorProfile.calibrated || false
        };
        
        const dataStr = JSON.stringify(profileData, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `color-blind-profile-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        alert('Profile exported successfully! You can import this on other devices.');
    }
    
    importProfile(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const profileData = JSON.parse(e.target.result);
                
                // Validate profile structure
                if (!profileData.version || !profileData.confusedPairs || !profileData.adjustmentMap) {
                    throw new Error('Invalid profile format');
                }
                
                // Import the profile data
                this.userColorProfile.colorBlindnessType = profileData.colorBlindnessType || 'unknown';
                this.userColorProfile.confusedPairs = profileData.confusedPairs;
                this.userColorProfile.adjustmentMap = new Map(profileData.adjustmentMap);
                this.userColorProfile.calibrated = profileData.calibrated || false;
                
                // Update UI to reflect imported profile
                this.showImportedProfileResults();
                
                alert(`Profile imported successfully! Detected type: ${this.userColorProfile.colorBlindnessType}`);
                
            } catch (error) {
                alert('Error importing profile: ' + error.message);
            }
        };
        reader.readAsText(file);
        
        // Reset the input
        event.target.value = '';
    }
    
    showImportedProfileResults() {
        // Show test results if profile was imported
        const confusedCount = this.userColorProfile.confusedPairs.filter(p => !p.canDistinguish).length;
        
        const typeDescriptions = {
            'protanopia': 'Red-Blind (Protanopia) - Difficulty distinguishing red from green',
            'deuteranopia': 'Green-Blind (Deuteranopia) - Difficulty distinguishing red from green', 
            'tritanopia': 'Blue-Blind (Tritanopia) - Difficulty distinguishing blue from yellow',
            'mixed': 'Mixed Color Vision Deficiency',
            'normal': 'Normal Color Vision',
            'unknown': 'Color Vision Pattern Not Determined'
        };
        
        const resultsDiv = document.getElementById('test-results');
        let resultsHTML = `
            <h3>Profile Imported!</h3>
            <p>Found ${confusedCount} problematic color pairs from previous test.</p>
            <div style="background: #e3f2fd; padding: 15px; border-radius: 5px; margin: 15px 0;">
                <h4>🔍 Profile Color Vision Type:</h4>
                <p><strong>${typeDescriptions[this.userColorProfile.colorBlindnessType]}</strong></p>
                <p><small>Adjustment algorithms are optimized for this pattern.</small></p>
            </div>
            <p>You can now test the validation patterns and process images!</p>
        `;
        
        resultsDiv.innerHTML = resultsHTML;
        resultsDiv.style.display = 'block';
        
        // Enable validation test
        this.setupValidationTest();
    }
    
    resetProfile() {
        if (confirm('Are you sure you want to reset your color profile? This will delete all personalized adjustments.')) {
            this.userColorProfile = {
                confusedPairs: [],
                adjustmentMap: new Map(),
                colorBlindnessType: 'unknown'
            };
            this.currentTestIndex = 0;
            
            // Reset UI
            document.getElementById('test-results').style.display = 'none';
            document.getElementById('validation-results').style.display = 'none';
            document.getElementById('validation-test-area').innerHTML = '';
            document.getElementById('color-test-area').innerHTML = '';
            document.getElementById('color-test-section').style.display = 'none';
            
            alert('Profile reset successfully. You can start a new test.');
        }
    }
}

// Initialize the app
const colorBlindHelper = new ColorBlindHelper();