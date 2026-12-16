KOLTILASKO: a small Minecraft-style portfolio site for Blockbench animations

Files
  index.html   the page (style and behaviour), no need to touch it
  projets.js   your name, intro, contacts and the list of animation sets
  lots/        one folder per set, with its videos (v/) and images (img/)

Adding a set
  1. Create lots/<id>/v/ and lots/<id>/img/
  2. Put one MP4 video per animation in v/ (e.g. v/attack.mp4)
     and its cover image in img/ (e.g. img/p_attack.jpg)
  3. In projets.js, copy the kitten block and change the id, the texts
     and the "animations" list (f = file name without extension).
  4. Open index.html#<id> to see the set.

Putting the site online for free
  - GitHub Pages: push the folder to a repository, then Settings > Pages.
  - Netlify Drop (app.netlify.com/drop): drag the whole folder in.
  Opening index.html with a double-click may block projets.js: use one of the two options above.

Shared "Koltilasko" backdrop
  fond_koltilasko.jpg is the backdrop shared by every animation: beach, sea, mountains,
  the block title and the character on the right. The sand area at centre-left is the "stage"
  where the animated model stands.
  To make a new animation match the backdrop, render it in Blockbench with a transparent background
  and the same camera (38° field of view, 1280×720 image), then composite it onto the backdrop
  with a small shadow under the feet.
