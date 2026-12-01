/* ============================================================
   PERSPECTIVES: the list of published pieces.
   ------------------------------------------------------------
   The Perspectives page (/perspectives/) and the "More
   perspectives" block on every article read this list.
   While it is empty, the page shows the "first pieces will be
   published soon" panel.

   To publish a piece, add one entry (newest anywhere; the page
   sorts by date). Full steps: PERSPECTIVES-HOW-TO.txt in the
   repository root.

   Fields
     slug     folder name under /perspectives/ (lowercase-with-dashes)
     title    headline, as it appears on the article
     excerpt  one or two sentences for the card
     author   writer's name
     role     optional: "Head Coach, U14", "Parent", ...
     date     publication date, YYYY-MM-DD
     topic    optional label shown above the title
     hidden   optional: true keeps a piece off the list (link still works)

   Example (copy, then fill in):
   {
     slug: "example-slug",
     title: "Headline",
     excerpt: "One or two sentences.",
     author: "Juliana",
     role: "Founder & General Manager",
     date: "2027-01-15",
     topic: "Accessibility and free-to-play"
   },
   ============================================================ */
window.PERSPECTIVES = [

];
