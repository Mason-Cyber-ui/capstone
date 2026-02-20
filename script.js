import { globalFestivals } from "./festivalData.js"; 
import { artGallery } from "./artData-resized.js"; 

// ── REFERENCES ──────────────────────────────────────────────────────────
const galleryContainer = document.getElementById('art-gallery-container');
const searchBtn = document.getElementById('clickMe'); 
const clearBtn = document.getElementById('clearAll');
const randomBtn = document.getElementById('randomFestival');
const resultsContainer = document.getElementById('preview-container');

// We get our 3 boxes
const dropZones = [
    document.getElementById('dropZone1'),
    document.getElementById('dropZone2'),
    document.getElementById('dropZone3')
];

// ── 1. HELPER FUNCTIONS ─────────────────────────────────────────────────

// Resets a box to its empty state (Text + Input)
function resetZone(zone, index) {
    zone.innerHTML = `
        <div class="zone-content">
            <p><strong>Box ${index + 1}</strong><br>Drag Art Here<br>or Click to Upload</p>
        </div>
        <input type="file" accept="image/*" hidden>
    `;
    
    // We must Re-attach the listener to the new input we just created
    const input = zone.querySelector('input');
    input.addEventListener('change', (e) => handleFileSelect(e, zone));
}

// Places an image into a box
function placeImageInZone(zone, imgSrc, styleTag) {
    console.log('Placing image:', imgSrc, 'with style:', styleTag);
    console.log('Zone before:', zone.innerHTML);
    
    // Clear the text/input out
    zone.innerHTML = ''; 
    
    // Create the image
    const img = document.createElement('img');
    img.src = imgSrc;
    img.dataset.style = styleTag; // Save the style (e.g., "abstract")
    
    console.log('Created img element:', img);
    console.log('Image src set to:', img.src);
    
    zone.appendChild(img);
    
    console.log('Zone after placing image:', zone.innerHTML);
    console.log('Image element in zone:', zone.querySelector('img'));
}

// Handles when a file is selected from computer
function handleFileSelect(event, zone) {
    console.log('File selection triggered!', event);
    const file = event.target.files[0];
    console.log('Selected file:', file);
    
    if (file && file.type.startsWith('image/')) {
        console.log('Valid image file detected');
        const objectUrl = URL.createObjectURL(file);
        console.log('Created object URL:', objectUrl);
        
        // Show style selection dialog
        const styles = ['landscape', 'urban', 'nature', 'sci-fi', 'community', 'abstract', 'portrait', 'wildlife', 'sports', 'floral'];
        const selectedStyle = prompt(`Please select a style for your image:\n${styles.join(', ')}\n\nType one of the styles above:`, 'nature');
        
        if (selectedStyle && styles.includes(selectedStyle.toLowerCase())) {
            console.log('Style selected:', selectedStyle);
            placeImageInZone(zone, objectUrl, selectedStyle.toLowerCase());
        } else {
            alert('Invalid style. Please try again with one of the listed styles.');
            // Reset the file input
            event.target.value = '';
        }
    } else {
        console.log('No valid image file selected');
        if (file) {
            alert('Please select a valid image file!');
        }
    }
}

// ── 2. SETUP DROP ZONES ─────────────────────────────────────────────────
function setupDropZones() {
    dropZones.forEach((zone, index) => {
        
        // A. Handle Clicking the Box
        zone.addEventListener('click', () => {
            console.log(`Zone ${index + 1} clicked`);
            // If box has an image, ask to remove
            if (zone.querySelector('img')) {
                console.log('Zone has image, asking to remove');
                const shouldRemove = confirm("Remove this image?");
                if (shouldRemove) {
                    resetZone(zone, index);
                }
            } 
            // If box is empty, trigger the hidden file input
            else {
                console.log('Zone is empty, looking for input');
                const input = zone.querySelector('input');
                console.log('Found input:', input);
                if (input) {
                    console.log('Triggering input click');
                    input.click();
                } else {
                    console.error('No input found in zone');
                }
            }
        });

        // B. Handle File Input Change (When user selects a file)
        const input = zone.querySelector('input');
        if (input) {
            input.addEventListener('change', (e) => handleFileSelect(e, zone));
        }

        // C. Handle Drag and Drop
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            zone.addEventListener(eventName, e => {
                console.log(`Drag event: ${eventName}`);
                e.preventDefault();
                e.stopPropagation();
            }, false);
        });

        zone.addEventListener('drop', (e) => {
            console.log('Drop event triggered!');
            console.log('Dropped files:', e.dataTransfer.files);
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                const file = files[0];
                console.log('File dropped:', file.name, file.type);
                
                if (file.type.startsWith('image/')) {
                    const objectUrl = URL.createObjectURL(file);
                    
                    // Show style selection dialog
                    const styles = ['landscape', 'urban', 'nature', 'sci-fi', 'community', 'abstract', 'portrait', 'wildlife', 'sports', 'floral'];
                    const selectedStyle = prompt(`Please select a style for your image:\n${styles.join(', ')}\n\nType one of the styles above:`, 'nature');
                    
                    if (selectedStyle && styles.includes(selectedStyle.toLowerCase())) {
                        placeImageInZone(zone, objectUrl, selectedStyle.toLowerCase());
                    }
                } else {
                    alert('Please drop an image file!');
                }
            } else {
                console.log('No files dropped');
            }
        });
    });
}

// ── 3. LOAD GALLERY IMAGES ──────────────────────────────────────────────
function loadGallery() {
    console.log('Loading gallery...');
    galleryContainer.innerHTML = ''; // Clear existing
    
    artGallery.forEach((art, index) => {
        console.log(`Processing gallery image ${index + 1}:`, art);
        
        // Create a simple container
        const imageContainer = document.createElement('div');
        imageContainer.style.cssText = `
            width: 80px;
            height: 80px;
            border-radius: 6px;
            background: #f0f0f0;
            cursor: pointer;
            transition: transform 0.2s;
            border: 2px solid #ddd;
            position: relative;
            overflow: hidden;
        `;
        
        // Create image with lazy loading
        const img = document.createElement('img');
        img.src = art.src;
        img.title = art.title;
        img.loading = 'lazy'; // Add lazy loading
        img.style.cssText = `
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        `;

        // Simple error handling
        img.onerror = function() {
            console.error(`Failed to load: ${art.src}`);
            imageContainer.style.background = '#ffebee';
            imageContainer.innerHTML = '<div style="text-align:center; line-height:80px; font-size:10px;">Error</div>';
        };

        // Simple success handling
        img.onload = function() {
            console.log(`Loaded: ${art.src}`);
            
            // Add file size info
            fetch(art.src, { method: 'HEAD' })
                .then(response => {
                    const contentLength = response.headers.get('content-length');
                    if (contentLength) {
                        const sizeInKB = (contentLength / 1024).toFixed(1);
                        const sizeText = document.createElement('div');
                        sizeText.style.cssText = `
                            position: absolute;
                            bottom: 2px;
                            right: 2px;
                            background: rgba(0,0,0,0.7);
                            color: white;
                            font-size: 8px;
                            padding: 1px 3px;
                            border-radius: 2px;
                        `;
                        sizeText.textContent = `${sizeInKB}KB`;
                        imageContainer.appendChild(sizeText);
                    }
                })
                .catch(err => console.log('Could not get file size:', err));
        };

        // Make it clickable
        imageContainer.onclick = (e) => {
            e.stopPropagation();
            console.log('Clicked:', art.title);
            
            const emptyZone = dropZones.find(z => !z.querySelector('img'));
            if (emptyZone) {
                const tags = art.tags.join(', ');
                placeImageInZone(emptyZone, art.src, tags);
            } else {
                alert("All boxes are full!");
            }
        };

        // Simple hover
        imageContainer.onmouseenter = () => {
            imageContainer.style.transform = 'scale(1.05)';
            imageContainer.style.borderColor = '#3498db';
        };
        
        imageContainer.onmouseleave = () => {
            imageContainer.style.transform = 'scale(1)';
            imageContainer.style.borderColor = '#ddd';
        };

        imageContainer.appendChild(img);
        galleryContainer.appendChild(imageContainer);
    });
}

// ── 4. SEARCH BUTTON LOGIC ──────────────────────────────────────────────
searchBtn.addEventListener('click', () => {
    // Get all images currently in the boxes
    const images = dropZones.map(z => z.querySelector('img')).filter(img => img);

    if (images.length === 0) {
        resultsContainer.innerHTML = "<p style='color:red'>Please add at least one image!</p>";
        return;
    }

    // Simple loading state
    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";
    resultsContainer.innerHTML = "<p>Finding festivals...</p>";

    // Simple immediate processing
    try {
        // 1. Collect all styles
        const allStyles = [];
        images.forEach(img => {
            const styleData = img.dataset.style || "Unknown";
            const styles = styleData.split(',').map(s => s.trim().toLowerCase());
            allStyles.push(...styles);
        });
        
        // 2. Find Most Common Style
        const styleCounts = {};
        let maxStyle = "Unknown";
        let maxCount = 0;

        allStyles.forEach(style => {
            styleCounts[style] = (styleCounts[style] || 0) + 1;
            if (styleCounts[style] > maxCount) {
                maxCount = styleCounts[style];
                maxStyle = style;
            }
        });

        // 3. Filter Festivals
        const matches = globalFestivals.filter(f => f.type.toLowerCase() === maxStyle.toLowerCase());

        // 4. Show Results
        resultsContainer.innerHTML = `<h3>Results for: ${maxStyle.toUpperCase()}</h3>`;
        
        if (matches.length > 0) {
            matches.forEach(fest => {
                resultsContainer.innerHTML += `
                    <div class="result-card">
                        <h4>${fest.name}</h4>
                        <p><strong>Type:</strong> ${fest.type}</p>
                        <p><strong>Dates:</strong> ${fest.dates}</p>
                        <p><strong>Location:</strong> ${fest.location}</p>
                        <p><strong>Description:</strong> ${fest.description}</p>
                        <a href="${fest.website}" target="_blank" rel="noopener noreferrer">Visit Festival Website →</a>
                    </div>
                `;
            });
        } else {
            resultsContainer.innerHTML += `<p>No festivals found for ${maxStyle}</p>`;
        }

    } catch (error) {
        console.error('Search error:', error);
        resultsContainer.innerHTML = "<p style='color:red'>Error occurred during search</p>";
    }

    // Reset button
    searchBtn.disabled = false;
    searchBtn.textContent = "Find Matching Festivals!";
});

// Clear All Button Logic
clearBtn.addEventListener('click', () => {
    dropZones.forEach((zone, index) => {
        if (zone.querySelector('img')) {
            resetZone(zone, index);
        }
    });
    resultsContainer.innerHTML = "<p><em>Results will appear here...</em></p>";
});

// Random Festival Button Logic
randomBtn.addEventListener('click', () => {
    const randomFestival = globalFestivals[Math.floor(Math.random() * globalFestivals.length)];
    
    resultsContainer.innerHTML = `
        <h3>🎲 Random Festival Suggestion</h3>
        <div class="result-card">
            <h4>${randomFestival.name}</h4>
            <p><strong>Type:</strong> ${randomFestival.type}</p>
            <p><strong>Dates:</strong> ${randomFestival.dates}</p>
            <p><strong>Location:</strong> ${randomFestival.location}</p>
            <p><strong>Description:</strong> ${randomFestival.description}</p>
            <a href="${randomFestival.website}" target="_blank" rel="noopener noreferrer">Visit Festival Website →</a>
        </div>
    `;
});

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...');
    loadGallery();
    setupDropZones();
    
    // Debug: Check if drop zones exist
    dropZones.forEach((zone, index) => {
        console.log(`Drop zone ${index + 1}:`, zone);
        const input = zone.querySelector('input');
        console.log(`Input in zone ${index + 1}:`, input);
    });
});