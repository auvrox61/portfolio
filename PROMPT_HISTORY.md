# AI Tool Usage and Prompt History

**Tool Used:** Antigravity / Gemini

## History

### Step 1: Project Setup & HTML Architecture
**Prompt Summary:** Create a single-page HTML5 file named `index.html`. Set up a clean, semantic structure containing specific ID sections (`#hero`, `#about`, `#education`, `#skills`, `#projects`, `#hackathons`, `#contact`). Link a stylesheet (`styles.css`), a script file (`script.js`), include tech-savvy Google Fonts, and ensure proper meta tags for responsiveness.
**Changes Made:** Generated the baseline `index.html` file establishing the semantic skeleton, imported Space Grotesk and JetBrains Mono fonts, and configured the HTML5 boilerplate.

### Step 2: Hero & Contact Links Section
**Prompt Summary:** Build a modern introductory hero component featuring the name (Khandaker Musabbir Ashad), subtitle (CSE Student at IUT), profile picture inside a rounded frame, and quick action links with SVG icons for Email, GitHub, and LinkedIn.
**Changes Made:** Populated the `#hero` section with the requested text, image references, and inline SVG icons for social platforms.

### Step 3: About & Education Section
**Prompt Summary:** Populate `#about` with a specific bio paragraph. Populate `#education` with three institution cards (IUT, Notre Dame College, Model Academy) containing logos, degree metadata, and GPA/Year details.
**Changes Made:** Added the biographical text to the about section and structured the initial education cards with placeholders for the institution logos.

### Step 4: Skills Section
**Prompt Summary:** Populate the `#skills` section using a grid of badges or pills, logically grouped into categories: Languages, Core Fundamentals, and Tools & Platforms.
**Changes Made:** Built the HTML for the skills grid, categorizing the user's technical stack into easily readable pill-style badges with accompanying SVG category icons.

### Step 5: Projects & Hackathons Sections
**Prompt Summary:** Populate `#projects` with interactive cards for "A Day in July", "Alphen", and "Rabitah (Ongoing)", including tags and repo links. Populate `#hackathons` with cards for the IUT CodeSprint and National ICT Fest.
**Changes Made:** Added the project and hackathon HTML structures, including specific image references, tech stack tags, and repository links as requested.

### Step 6: Styling & Extensibility (styles.css)
**Prompt Summary:** Create `styles.css` using a tech-savvy dark aesthetic (`#0a0a0c`), vibrant neon green (`#00ff66`) accents, CSS Grid/Flexbox layouts, glassmorphism, dynamic hover states, and dynamic canvas pathfinding overlays.
**Changes Made:** Wrote a comprehensive CSS stylesheet utilizing CSS Grid, Flexbox, glassmorphism (`backdrop-filter`), smooth hover lifts, and neon glowing box-shadows.

### Step 6.1: Dynamic UI Refinements
**Prompt Summary:** Change the navbar logo to `my_portfolio`. Add techy text entry animations on load. Create a neon green tech effect following the cursor. Add a moderate tech pattern to the black background, and animate the borders of the cards. 
**Changes Made:** Implemented an `IntersectionObserver` in JavaScript to slide and unblur elements on scroll. Added a dynamic canvas-based spider web particle system that tracks the mouse cursor. Built continuous spinning conic-gradient borders using modern CSS `@property` syntax for all cards.

### Step 6.2: Animation Stabilization & Dijkstra Roadmap
**Prompt Summary:** Fix the spacing in the hero name and make the cypher loading animation slow and perfectly stable. Redesign the education section to look like a roadmap using a Dijkstra algorithm animation, where hovering over 3 distinct points reveals the education data (SSC, HSC, University).
**Changes Made:** Fixed the cypher scramble logic to explicitly preserve whitespace and locked the dimensions of the text container to prevent layout shifting. Redesigned the entire Education section into a dynamic, two-column interactive Dijkstra roadmap where hovering over waypoints simulates an animated path calculation and reveals data in a sleek terminal panel.
