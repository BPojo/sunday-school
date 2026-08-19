/* =============================================================================
   SUNDAY SCHOOL — SITE CONTENT
   =============================================================================

   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Everything on the website comes from this file: the welcome text, the age
   groups, the announcements, and every post.

   THREE RULES, and nothing will break:

     1. Text goes between "quote marks".
     2. Every line inside { curly braces } ends with a comma.
     3. Every { block } in a list ends with  },

   To ADD something, copy an existing block, paste it right below, and change
   the words. To REMOVE something, delete its whole { ... }, block.

   After saving, refresh the page in your browser (Ctrl + Shift + R).
   If the page comes up blank, you have a typo — the page will tell you, and
   pressing F12 shows the exact line number.

   ============================================================================= */

const CONTENT = {

  /* ---------------------------------------------------------------------------
     1. THE BASICS — the name, the big welcome text, and the footer.
     --------------------------------------------------------------------------- */

  site: {
    name:         "Sunday School",
    heroTitle:    "Welcome to Sunday School!",
    heroSubtitle: "Learning, growing, and having fun together in God's love.",
    footerText:   "Made with ❤ for our Sunday School family",
  },


  /* ---------------------------------------------------------------------------
     2. AGE GROUPS — one block per class.

     "slug" must match the page's file name. "k-1st" means the page is
     k-1st.html. If you add a NEW group here, you also need to make a copy of
     an existing group page and rename it — see README.md, "Adding a new class".

     "color" is the stripe/tab color. Any hex color works.
     --------------------------------------------------------------------------- */

  groups: [

    {
      slug:        "k-1st",
      name:        "Kindergarten - 1st Grade",
      color:       "#FF6B6B",
      description: "",
    },

    {
      slug:        "2nd-3rd",
      name:        "2nd - 3rd Grade",
      color:       "#FFD93D",
      description: "",
    },

    {
      slug:        "4th-5th",
      name:        "4th - 5th Grade",
      color:       "#6BCB77",
      description: "",
    },

    {
      slug:        "middle-school",
      name:        "Middle School",
      color:       "#4ECDC4",
      description: "",
    },

  ],


  /* ---------------------------------------------------------------------------
     3. ANNOUNCEMENT SECTIONS — the two church-wide boards (Music and General).
        You normally never need to touch this; it just sets their names/colors.
     --------------------------------------------------------------------------- */

  categories: {

    music: {
      label:     "Music",
      pageTitle: "Music Announcements",
      color:     "#E91E63",
      icon:      "🎵",
    },

    general: {
      label:     "General",
      pageTitle: "General Announcements",
      color:     "#607D8B",
      icon:      "📣",
    },

  },


  /* ---------------------------------------------------------------------------
     4. ANNOUNCEMENTS — these show on the home page and on the Music /
        General pages.

     category:  "music"  or  "general"
     date:      always written as "YYYY-MM-DD"  (year-month-day)
     body:      can be left empty as ""

     Newest date shows up first automatically — you do NOT have to keep this
     list in order.
     --------------------------------------------------------------------------- */

  announcements: [

    {
      category: "general",
      title:    "No Sunday School",
      body:     "Service is inside today",
      date:     "2026-06-15",
    },

    {
      category: "music",
      title:    "Music today 11:30",
      body:     "",
      date:     "2026-06-15",
    },

    /* ---- COPY THIS BLOCK TO ADD A NEW ANNOUNCEMENT ----
    {
      category: "general",
      title:    "Christmas program practice",
      body:     "Practice starts after service in the sanctuary.",
      date:     "2026-12-01",
    },
    ---------------------------------------------------- */

  ],


  /* ---------------------------------------------------------------------------
     5. POSTS — everything that appears on an age group's page.

     group:   the "slug" of the class it belongs to (see section 2 above)

     type:    one of these four, spelled exactly:
                "general"       — a plain note
                "announcement"  — shows a 📢 Announcement badge
                "worksheet"     — shows an "Open Worksheet" button (needs a link)
                "memory_verse"  — shows a 📘 Memory Verse badge

     title:   the headline
     body:    the text underneath. Use "" for none.
     link:    a web address, e.g. a Google Doc. Use "" for none.
     date:    "YYYY-MM-DD"
     pinned:  true  = sticks to the Pinned panel at the side of the page
              false = shows in the normal list

     Newest date shows first automatically.

     TIP — for text with more than one line, use `backticks` instead of
     "quote marks" and just press Enter where you want the line break.
     --------------------------------------------------------------------------- */

  posts: [

    {
      group:  "k-1st",
      type:   "memory_verse",
      title:  "Isaiah 11:2 NLT",
      body:   "And the Spirit of the LORD will rest on him— the Spirit of wisdom and understanding, the Spirit of counsel and might, the Spirit of knowledge and the fear of the LORD.",
      link:   "",
      date:   "2026-04-08",
      pinned: true,
    },

    {
      group:  "k-1st",
      type:   "announcement",
      title:  "No service easter",
      body:   "",
      link:   "",
      date:   "2026-04-08",
      pinned: true,
    },

    {
      group:  "k-1st",
      type:   "worksheet",
      title:  "Test link",
      body:   "",
      link:   "https://docs.google.com/document/d/1G2v-5F1ykrU8EGAaS0lXyTAUelFfqhjG-2D-1vCYYsA/edit?usp=drive_link",
      date:   "2026-06-15",
      pinned: true,
    },

    /* ---- COPY THIS BLOCK TO ADD A NEW POST ----
    {
      group:  "2nd-3rd",
      type:   "worksheet",
      title:  "Noah's Ark coloring page",
      body:   "Print this out and bring it to class!",
      link:   "https://docs.google.com/document/d/EXAMPLE/edit",
      date:   "2026-08-23",
      pinned: false,
    },
    ------------------------------------------- */

  ],

};
