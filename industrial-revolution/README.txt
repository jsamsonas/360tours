THE FIRST INDUSTRIAL REVOLUTION - 360 TOUR
==========================================

Contents
  index.html      The tour page (layout, navigation, viewer settings)
  tour-data.js    ALL the text students read: welcome, scene intros, questions,
                  hotspots, and the final reflection. Edit this file to change wording.
  scenes/         The seven panoramas, numbered in tour order
  vendor/         Photo Sphere Viewer 5.15.1 and three.js 0.185.1, stored locally
                  so the page doesn't depend on outside servers or school web filters

To put it on your site
  1. Copy this whole folder (keep the folder structure) into your Firebase hosting
     folder, e.g. public/industrial-revolution/
  2. Deploy as usual:  firebase deploy --only hosting
  3. The tour will be at  https://<your-site>/industrial-revolution/

Linking to one scene
  Add #scene-N to the address to open a scene directly, e.g.
  https://<your-site>/industrial-revolution/#scene-5   (the cotton mill)
  Useful if you want to assign scenes on different days.

Embedding in Canvas
  <iframe src="https://<your-site>/industrial-revolution/" width="100%" height="650" allowfullscreen></iframe>

Editing hotspots
  In tour-data.js, each hotspot has x and y: its pixel position on that scene's image.
  To move a marker, change those numbers. To add a link to another scene inside any text, use
    <button class="jump" data-scene="N">Scene name</button>
  where N is the scene's position counting from 0 (farm = 0, Manchester = 6).

Note: the page must be served from a web server (like Firebase). Opening index.html
directly from your computer's files won't load the viewer.
