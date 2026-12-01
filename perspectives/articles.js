/* ============================================================
   PERSPECTIVES: the list of published pieces.
   ------------------------------------------------------------
   The Perspectives page (/perspectives/) and the "More
   perspectives" block on every article read this list.
   While it is empty, the page shows its "first pieces are in
   preparation" panel.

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
     image    optional image for when the piece is the featured (newest) one,
              e.g. "/perspectives/my-slug/cover.jpg". Other cards stay text-only.
     hidden   optional: true keeps a piece off the list (link still works)

   Example (copy, then fill in):
   {
     slug: "why-we-play-free",
     title: "Why every player plays free",
     excerpt: "Fees decide who gets seen. Here is how we think about removing them.",
     author: "Juliana",
     role: "Founder & General Manager",
     date: "2027-01-15",
     topic: "Accessibility and free-to-play"
   },
   ============================================================ */
window.PERSPECTIVES = [

];
