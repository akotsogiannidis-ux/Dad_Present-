/* ============================================================
   DATA.JS — YOUR TRIPS
   To add a new trip:
   1. Create a folder: assets/images/trips/<your-trip-slug>/
   2. Put the photos for that trip inside that folder
   3. Copy one of the blocks below, paste it, and edit the fields
   "slug" must be unique, lowercase, and use dashes instead of spaces
   (e.g. "rome-2019", "iceland-roadtrip")
   ============================================================ */

const TRIPS = [
  {
    slug: "example-trip",
    name: "Edit Me: Trip Name",
    location: "City, Country",
    dates: "Month Year",
    cover: "assets/images/trips/example-trip/cover.jpg",
    story: [
      "Write the story of this trip here. What did you do, what made it special, what do you remember most?",
      "You can add a second paragraph here too.",
    ],
    photos: [
      "assets/images/trips/example-trip/photo1.jpg",
      "assets/images/trips/example-trip/photo2.jpg",
      "assets/images/trips/example-trip/photo3.jpg",
    ],
  },

  // ---- COPY FROM HERE ----
  // {
  //   slug: "your-next-trip",
  //   name: "Trip Name",
  //   location: "City, Country",
  //   dates: "Month Year",
  //   cover: "assets/images/trips/your-next-trip/cover.jpg",
  //   story: [
  //     "Paragraph one about this trip.",
  //     "Paragraph two about this trip.",
  //   ],
  //   photos: [
  //     "assets/images/trips/your-next-trip/photo1.jpg",
  //     "assets/images/trips/your-next-trip/photo2.jpg",
  //   ],
  // },
  // ---- TO HERE, then edit the values ----
];
