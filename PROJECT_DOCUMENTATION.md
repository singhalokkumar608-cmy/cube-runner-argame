# Cube Runner — Advanced Edition (AR/VR Documentation)

## 1. Project Overview
Cube Runner is a browser-based 3D endless runner game built with Three.js. The player controls a cube moving down a neon track with five lanes, avoiding obstacles, collecting coins, and using power-ups. The project demonstrates real-time 3D rendering, interactive input handling, and a heads-up display (HUD), which are core building blocks of AR/VR experiences.

**Purpose**
- Provide a visually rich 3D simulation to demonstrate AR/VR concepts in a web environment.
- Show how a virtual scene, camera, and interaction loop can create an immersive user experience.

**Problem it solves**
- Demonstrates how to build a lightweight 3D interaction system in the browser without heavy tooling.
- Serves as a learning artifact for students to understand rendering, physics-like movement, and game loops.

**Relation to AR/VR**
- Uses a virtual camera and scene graph to simulate spatial depth, similar to VR rendering pipelines.
- Implements real-time interaction and HUD overlays, similar to AR interface design.
- Demonstrates continuous simulation and feedback, a hallmark of immersive systems.

---

## 2. Features
- **5-lane runner system** with smooth lane switching and camera follow behavior.
- **Jump mechanic** with gravity simulation.
- **Obstacles and coins** that respawn and advance the game loop.
- **Power-ups** (shield, speed, magnet) that change gameplay state and visuals.
- **Combo system** with bonus scoring and HUD feedback.
- **Dynamic difficulty** via level progression and speed scaling.
- **Neon cyber UI** with scanlines, vignette, and glow effects.
- **Start screen and game-over screen** with stats display.
- **Mobile-friendly inputs** (touch swipe) plus keyboard input.

---

## 3. Technology Stack
| Layer | Technology | Usage |
|---|---|---|
| Markup | HTML5 | Scene container, HUD, screens, and UI structure |
| Styling | CSS3 | Neon visual theme, layout, HUD overlays, and animations |
| Logic | JavaScript | Three.js setup, game loop, physics, collisions, scoring |
| 3D Engine | Three.js (CDN) | Scene, camera, lights, meshes, rendering |
| Storage | Web Storage | Save best score in `localStorage` |

**External Library**
- **Three.js r128** loaded via CDN in `index.html`.

---

## 4. Folder & File Structure
```
ARVR-Project/
├─ index.html      # Main game: UI, inline CSS, and full Three.js game logic
├─ style.css       # Separate (simple) CSS for an earlier/simpler version
└─ script.js       # Separate (simple) JS game logic for an earlier/simpler version
```

**Important Note**
- The active game is fully defined in `index.html`, which contains both CSS and JavaScript inline.
- `style.css` and `script.js` are not referenced in `index.html`, so they are not used by the advanced version unless manually linked.

---

## 5. Code Explanation (File-by-File)

### 5.1 `index.html`
The main file includes:
- **HTML structure for UI** (start screen, HUD, game over screen)
- **Inline CSS** for neon styling and overlays
- **Inline JS** for Three.js setup and all gameplay logic

#### HTML Structure (UI and Screens)
Key UI blocks:
- **Custom cursor**: `#cursor` follows mouse movement for sci-fi feel.
- **Screen overlays**: `#startScreen` and `#gameOverScreen` for game states.
- **HUD**: Score, Level, Best, Lives, Combo indicator, Lane dots, Speed bar.
- **Visual overlays**: `#scanlines`, `#vignette`, `#damageFlash` for immersive effects.
- **Level-up flash**: `#levelUp` to communicate difficulty changes.

These elements use `position: fixed` to stay on top of the 3D canvas, mimicking VR HUDs.

#### CSS Styling (Visual Language)
- **Neon palette** defined with CSS variables in `:root`.
- **Cyber aesthetic** using glow (`text-shadow`, `box-shadow`), scanlines, and vignette.
- **HUD layout** uses `flex` and absolute positioning to keep UI stable over the 3D scene.
- **Animations**: Score popups (`@keyframes popUp`) and hover effects for buttons.
- **Responsive text** via `clamp()` for titles.

#### JavaScript Logic (Three.js + Gameplay)
The JavaScript is organized into logical blocks:

**1) Configuration and State**
- `CFG` stores constants such as lane count, base speed, scoring, gravity, and power-up settings.
- `state` tracks runtime data: score, lives, level, speed, lane, jump velocity, and power-ups.

**2) Three.js Setup**
- Scene, camera, renderer, and lighting are configured.
- Fog is added for depth perception.
- A large plane creates the track, and neon walls mark boundaries.

**3) Player Setup**
- The player is a red cube with emissive material.
- A trailing effect is created with smaller cubes to simulate speed and motion.

**4) Obstacle System**
- Obstacles have multiple size types (single, wide, tall, low).
- `resetObstacle()` repositions and randomizes obstacles for endless gameplay.

**5) Coin System**
- Coins are torus meshes with gold material.
- `resetCoin()` repositions coins ahead of the player.
- Magnet power-up pulls coins toward the player.

**6) Power-ups**
- Types: `shield`, `speed`, `magnet`.
- `activatePowerup()` changes the player color and behavior.
- `deactivatePowerup()` resets the player state.

**7) Collision and Scoring**
- `checkCollisions()` handles collisions with obstacles, coin collection, and power-ups.
- Scoring increases on obstacle pass and coin collection.
- Combo system rewards consecutive actions.

**8) Effects and Feedback**
- `spawnParticles()` and `updateParticles()` simulate hit/collection effects.
- `scorePopup()` displays floating score increments.
- `triggerLevelUp()` shows a level-up flash and increases speed.

**9) Input Handling**
- Keyboard input supports arrow keys and WASD.
- Touch swipe support for mobile.
- Inputs update lane position or trigger jump.

**10) Game Loop**
- `animate()` is the main loop:
  - Moves the player forward.
  - Applies gravity and jump physics.
  - Advances obstacles, coins, power-ups.
  - Updates camera position and shake.
  - Checks collisions and updates HUD.

**11) Game State Control**
- `startGame()` resets all state and begins animation.
- `endGame()` stops the loop and shows final stats.

---

### 5.2 `style.css`
This file defines a **simpler UI style**:
- Basic body styles with black background.
- `#score` and `#gameOver` positioned text overlays.
- Button styling for restart or interaction.

**Observation**: This CSS does not align with the neon UI in `index.html` and appears to be an older or minimal version.

---

### 5.3 `script.js`
This file contains a **simpler Three.js runner**:
- Creates a basic scene, camera, and renderer.
- Uses a flat plane for the track.
- Player is a red cube, obstacles are black cubes.
- Movement is left/right only with arrow keys.
- Collision detection uses simple bounding checks.
- Score increments when obstacles pass the player.
- Game over stops the animation loop and displays text.

**Observation**: This logic is not connected to `index.html` by default. It is likely an earlier prototype.

---

## 6. Working Flow (Runtime Execution)
1. **Page load**: HTML and inline CSS render the start screen and HUD overlays.
2. **Three.js initialization**: Scene, camera, lights, track, player, obstacles, coins, and power-ups are created.
3. **User clicks "Launch Game"**: `startGame()` resets state and begins the animation loop.
4. **Game loop (`animate`)**:
   - Player moves forward continuously.
   - Input updates lane changes and jump state.
   - Obstacles and coins move toward the player.
   - Collisions update score, lives, and power-ups.
   - HUD values refresh each frame.
5. **Level-up**: After a fixed number of obstacles, speed increases and UI flashes.
6. **Game over**: When lives reach zero, loop stops and game-over screen shows stats.

---

## 7. AR/VR Concept Mapping
- **3D Scene Graph**: All objects live in a 3D coordinate space (scene, camera, lights, meshes).
- **Immersive UI (HUD)**: Fixed overlays mimic VR heads-up displays.
- **Real-Time Rendering**: Continuous `requestAnimationFrame` loop simulates VR frame updates.
- **User Interaction**: Keyboard and touch input demonstrate controller-like interactions.
- **Depth and Motion Cues**: Fog, camera follow, and perspective camera create spatial depth.
- **Simulation**: Obstacle motion and gravity emulate physical rules common in VR environments.

### 7.1 Application of AR and VR Concepts
Although the project uses standard web technologies (HTML, CSS, JavaScript), it applies core AR/VR ideas in the following ways:

1. **Immersive User Experience**
  - The 3D track, neon visuals, and HUD overlays create a virtual space that feels engaging and spatial.
  - The player is actively involved in a continuous simulation rather than passively viewing content.

2. **Real-Time Interaction**
  - User inputs (keyboard and touch) instantly affect lane changes and jumping.
  - This mirrors AR/VR systems where input devices immediately influence the scene.

3. **Simulation of a Virtual Environment**
  - The scene models a computer-generated environment with lighting, depth, motion, and physics-like rules.
  - This is a foundational VR concept: navigating and responding to a synthetic world.

4. **Visual Layering (AR Concept)**
  - HUD elements and overlays (score, lives, scanlines, vignette) sit on top of the 3D scene.
  - This is similar to AR, where digital layers are placed over a live or base view.

5. **Event-Driven Interaction**
  - Events like key presses, touch swipes, and button clicks trigger state changes in the game.
  - This simulates gesture and controller events used in AR/VR interfaces.

6. **Dynamic Content Rendering**
  - The DOM and Three.js scene update every frame without page reloads.
  - This parallels continuous rendering in VR to maintain presence and responsiveness.

7. **User-Centric Design**
  - The interface adapts to the player with feedback (combo text, damage flash, level-up alerts).
  - Responsive feedback loops are essential in immersive systems.

**Summary**
- The project does not use specialized AR/VR hardware, but it demonstrates the fundamental principles of immersion, interactivity, real-time response, and visual simulation using web technologies.

---

## 8. Screens / UI Explanation
- **Start Screen**: Shows title, controls, and launch button.
- **HUD Top Bar**: Displays score, level, and best score.
- **Lives Indicator**: Three dots that dim when lives are lost.
- **Lane Indicators**: Shows current lane position visually.
- **Speed Bar**: Indicates velocity as difficulty rises.
- **Combo Text**: Appears when multiple actions are chained.
- **Level-Up Flash**: Large notification when difficulty increases.
- **Game Over Screen**: Shows final stats and allows restart or menu.
- **Visual Overlays**: Scanlines and vignette build atmosphere and focus.

---

## 9. Key Functions / Logic (Deep Dive)
- `laneX(l)`: Converts a lane index into world-space X coordinate for accurate player placement.
- `resetObstacle(m, idx)`: Randomizes obstacle type, lane, and depth to maintain endless gameplay.
- `resetCoin(c, idx)`: Places coins in random lanes with varied heights to add collection challenge.
- `activatePowerup(type)`: Enables shield, speed, or magnet behavior and alters player visuals.
- `checkCollisions()`: Core logic that handles obstacle hits, coin collection, and power-up pickup.
- `hitPlayer(pos)`: Reduces life, triggers invincibility frames, and shows damage flash.
- `animate()`: Main loop driving movement, collision checks, camera motion, and rendering.
- `startGame()` / `endGame()`: Reset and stop the game, update UI screens and stats.

---

## 10. Improvements & Future Scope
**Codebase improvements**
- Move inline CSS and JS into `style.css` and `script.js` for maintainability.
- Add modules or bundlers (ESM/Vite) for cleaner code organization.
- Add unit tests for scoring and collision logic.

**Gameplay improvements**
- Add more obstacle patterns, adaptive AI spawns, and difficulty scaling.
- Introduce sound effects and background music.
- Add pause/resume and settings screen.

**AR/VR extensions**
- Integrate **WebXR** for real VR headset support.
- Use stereo cameras for immersive depth rendering.
- Support hand/controller input in VR.
- Add spatial audio for obstacle proximity cues.
- Map the track to real-world surfaces for AR gameplay.

---

## 11. Conclusion
Cube Runner is a strong educational prototype that demonstrates how 3D graphics, physics-like movement, and real-time input handling can create an immersive experience. Its structure mirrors many AR/VR pipeline elements, making it an excellent base for deeper AR/VR experimentation and extension.
