THE WAR OF 1812 - 360 TOUR (Early American History, Unit 7)
==========================================================

Contents
  index.html      The tour page (layout, navigation, viewer settings)
  tour-data.js    ALL the text students read: welcome, scene intros, questions,
                  hotspots, and the final reflection. Edit this file to change wording.
  scenes/         The panoramas, numbered in tour order
  vendor/         Photo Sphere Viewer 5.15.1 and three.js 0.185.1, stored locally
                  (same files as the Industrial Revolution tour)

What's different from the Industrial Revolution tour
  - Mixed sources. Each scene in tour-data.js has  source: 'photo'  or  source: 'ai'.
    Photo scenes show a blue "Real 360° photo · today" label and a credit line;
    AI scenes show a purple "AI reconstruction" label.
  - Credits. A photo scene's  credit:  text appears in the caption bar and the
    scene intro. Change it there if you learn a photographer's name.
  - Two views in one stop. USS Constitution has  views:  (Gun deck / Top deck).
    Buttons appear in the header, and each hotspot's  view:  number says which
    image it sits on. The same feature could hold a "Then / Now" pair later.
  - Pending scenes. A scene with  pending: true  shows a placeholder image and is
    dimmed in the scene bar. When its AI image is ready: drop the image into
    scenes/ with the same file name, remove  pending: true , and add hotspots.

Photo preparation (already done)
  - A small navy badge covers the ground straight below the camera (photographer's
    feet, smeared ground).
  - Fort Meigs and Fort McHenry were leveled: their horizons sat a few degrees
    above center, which made them look tilted in the viewer.

Linking to one scene
  Add #scene-N to the address, e.g.  .../war-of-1812/#scene-6  (Fort McHenry).

Embedding in Canvas
  <iframe src="https://sams-history-tours.web.app/war-of-1812/" width="100%" height="650" allowfullscreen></iframe>

Note: the page must be served from a web server (like Firebase). Opening index.html
directly from your computer's files won't load the viewer.
