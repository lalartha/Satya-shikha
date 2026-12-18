export interface MediaAsset {
  id: string;
  src: string;
  srcSet: string;
  fullSrc: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: "School" | "Community" | "Events" | "Press" | "Old Memories";
  objectPosition?: string;
}

export interface PressCutting {
  id: string;
  mediaKey: "press1" | "press2" | "press3" | "press4" | "press5";
  newspaper: string;
  edition?: string;
  publishedDate: string;
  headline: string;
  headlineEnglish: string;
  summary: string;
  prominent?: boolean;
}

export const MEDIA = {
  communityGathering: {
    id: "community-gathering",
    src: "/images/optimized/community/community-gathering-1280.jpg",
    srcSet:
      "/images/optimized/community/community-gathering-640.jpg 640w, /images/optimized/community/community-gathering-1280.jpg 1280w, /images/optimized/community/community-gathering-1600.jpg 1600w",
    fullSrc: "/images/optimized/community/community-gathering-1600.jpg",
    width: 1600,
    height: 900,
    alt: "Community members, youth, and families seated in a circle beneath a colourful shamiana canopy in Dahya",
    caption: "Community gathering beneath the shamiana in Dahya",
    category: "Community",
    objectPosition: "center 55%",
  },
  schoolGroup: {
    id: "school-group",
    src: "/images/optimized/community/school-group-1280.jpg",
    srcSet:
      "/images/optimized/community/school-group-640.jpg 640w, /images/optimized/community/school-group-1280.jpg 1280w, /images/optimized/community/school-group-1600.jpg 1600w",
    fullSrc: "/images/optimized/community/school-group-1600.jpg",
    width: 1600,
    height: 900,
    alt: "Uniformed school children with teachers and volunteers standing in front of the classrooms at Satya Shikha",
    caption: "Students and educators outside the classrooms",
    category: "School",
    objectPosition: "center 30%",
  },
  nariShaktiWorkshop: {
    id: "nari-shakti-workshop",
    src: "/images/optimized/community/nari-shakti-workshop-1280.jpg",
    srcSet:
      "/images/optimized/community/nari-shakti-workshop-640.jpg 640w, /images/optimized/community/nari-shakti-workshop-1280.jpg 1280w",
    fullSrc: "/images/optimized/community/nari-shakti-workshop-1280.jpg",
    width: 1280,
    height: 960,
    alt: "Adolescent girls and women seated in a workshop circle beside a chalkboard titled Nari Shakti",
    caption: "Girls' and women's learning and participation circle",
    category: "Community",
    objectPosition: "center 45%",
  },
  outdoorDiscussion: {
    id: "outdoor-discussion",
    src: "/images/optimized/community/outdoor-discussion-1280.jpg",
    srcSet:
      "/images/optimized/community/outdoor-discussion-640.jpg 640w, /images/optimized/community/outdoor-discussion-1280.jpg 1280w",
    fullSrc: "/images/optimized/community/outdoor-discussion-1280.jpg",
    width: 1280,
    height: 960,
    alt: "Educators and community volunteers holding an outdoor mentoring and planning discussion under a shade tree",
    caption: "Outdoor mentoring and planning discussion under the trees",
    category: "Community",
    objectPosition: "center 45%",
  },
  communityStream: {
    id: "community-stream",
    src: "/images/optimized/community/community-stream-1280.jpg",
    srcSet:
      "/images/optimized/community/community-stream-640.jpg 640w, /images/optimized/community/community-stream-1280.jpg 1280w",
    fullSrc: "/images/optimized/community/community-stream-1280.jpg",
    width: 1040,
    height: 780,
    alt: "Volunteers and children smiling together while standing ankle-deep in a rocky village stream holding raw mangoes",
    caption: "Outdoor community outing along a local stream",
    category: "Community",
    objectPosition: "center 35%",
  },
  symposium25: {
    id: "symposium-25",
    src: "/images/optimized/community/symposium-25-1280.jpg",
    srcSet:
      "/images/optimized/community/symposium-25-640.jpg 640w, /images/optimized/community/symposium-25-1280.jpg 1280w",
    fullSrc: "/images/optimized/community/symposium-25-1280.jpg",
    width: 1280,
    height: 575,
    alt: "Educators and community guests seated at the 25th Shiksha Bikash Alochanachakra seminar in 2025",
    caption: "25th Shiksha Bikash Alochanachakra (2025)",
    category: "Events",
    objectPosition: "center 40%",
  },
  peopleBehind: {
    id: "people-behind",
    src: "/images/optimized/people/people-behind-1280.jpg",
    srcSet:
      "/images/optimized/people/people-behind-640.jpg 640w, /images/optimized/people/people-behind-1280.jpg 1280w, /images/optimized/people/people-behind-1600.jpg 1600w",
    fullSrc: "/images/optimized/people/people-behind-1600.jpg",
    width: 1600,
    height: 1200,
    alt: "Group portrait of seventeen educators, volunteers, and community members standing outside the Satya Shikha building",
    caption: "Educators, volunteers, and community supporters of Satya Shikha",
    category: "Community",
    objectPosition: "center 30%",
  },
  stageGuests: {
    id: "stage-guests",
    src: "/images/optimized/people/stage-guests-1280.jpg",
    srcSet:
      "/images/optimized/people/stage-guests-640.jpg 640w, /images/optimized/people/stage-guests-1280.jpg 1280w",
    fullSrc: "/images/optimized/people/stage-guests-1280.jpg",
    width: 1280,
    height: 960,
    alt: "Speaker addressing an audience from a stage beside seated guests wearing ceremonial shawls under a shamiana",
    caption: "Community programme and guest felicitation on stage",
    category: "Events",
    objectPosition: "center 30%",
  },
  schoolBuilding: {
    id: "school-building",
    src: "/images/optimized/school/school-building-1280.jpg",
    srcSet:
      "/images/optimized/school/school-building-640.jpg 640w, /images/optimized/school/school-building-1280.jpg 1280w, /images/optimized/school/school-building-1600.jpg 1600w",
    fullSrc: "/images/optimized/school/school-building-1600.jpg",
    width: 1600,
    height: 900,
    alt: "Whitewashed Satya Shikha school building framed by green tree branches with an outdoor Ganesh shrine",
    caption: "Satya Shikha school building in Dahya village",
    category: "School",
    objectPosition: "center 50%",
  },
  classroomLearning: {
    id: "classroom-learning",
    src: "/images/optimized/school/classroom-learning-1280.jpg",
    srcSet:
      "/images/optimized/school/classroom-learning-640.jpg 640w, /images/optimized/school/classroom-learning-1280.jpg 1280w, /images/optimized/school/classroom-learning-1600.jpg 1600w",
    fullSrc: "/images/optimized/school/classroom-learning-1600.jpg",
    width: 1600,
    height: 900,
    alt: "Young children in white uniforms seated on the classroom floor facing a blackboard and teacher",
    caption: "Interactive classroom learning session",
    category: "School",
    objectPosition: "center 45%",
  },
  symposium26: {
    id: "symposium-26",
    src: "/images/optimized/school/symposium-26-1280.jpg",
    srcSet:
      "/images/optimized/school/symposium-26-640.jpg 640w, /images/optimized/school/symposium-26-1280.jpg 1280w, /images/optimized/school/symposium-26-1600.jpg 1600w",
    fullSrc: "/images/optimized/school/symposium-26-1600.jpg",
    width: 1600,
    height: 1200,
    alt: "Students and educators gathered in a hall for the 26th Shiksha Bikash Alochanachakra seminar in Dahya",
    caption: "26th Shiksha Bikash Alochanachakra (November 2026)",
    category: "Events",
    objectPosition: "center 45%",
  },
  healthAwareness: {
    id: "health-awareness",
    src: "/images/optimized/school/health-awareness-1280.jpg",
    srcSet:
      "/images/optimized/school/health-awareness-640.jpg 640w, /images/optimized/school/health-awareness-1280.jpg 1280w, /images/optimized/school/health-awareness-1600.jpg 1600w",
    fullSrc: "/images/optimized/school/health-awareness-1600.jpg",
    width: 1600,
    height: 900,
    alt: "School children lined up on a verandah during a health and deworming awareness session",
    caption: "Health and hygiene awareness session at school",
    category: "School",
    objectPosition: "center 25%",
  },
  kidsCourtyard: {
    id: "kids-courtyard",
    src: "/images/optimized/school/kids-courtyard-1280.jpg",
    srcSet:
      "/images/optimized/school/kids-courtyard-640.jpg 640w, /images/optimized/school/kids-courtyard-1280.jpg 1280w",
    fullSrc: "/images/optimized/school/kids-courtyard-1280.jpg",
    width: 1200,
    height: 1600,
    alt: "Two young students in checkered school uniforms playing by a concrete platform under a tree",
    caption: "Young students in the school courtyard",
    category: "School",
    objectPosition: "center 25%",
  },
  kidsTiffin: {
    id: "kids-tiffin",
    src: "/images/optimized/school/kids-tiffin-1280.jpg",
    srcSet:
      "/images/optimized/school/kids-tiffin-640.jpg 640w, /images/optimized/school/kids-tiffin-1280.jpg 1280w",
    fullSrc: "/images/optimized/school/kids-tiffin-1280.jpg",
    width: 1200,
    height: 1600,
    alt: "Uniformed girls seated together along the school verandah with steel tiffin boxes and water bottles",
    caption: "Shared midday meal break on the school verandah",
    category: "School",
    objectPosition: "center 35%",
  },
  morningPrayer: {
    id: "morning-prayer",
    src: "/images/optimized/school/morning-prayer-1280.jpg",
    srcSet:
      "/images/optimized/school/morning-prayer-640.jpg 640w, /images/optimized/school/morning-prayer-1280.jpg 848w",
    fullSrc: "/images/optimized/school/morning-prayer-1280.jpg",
    width: 848,
    height: 478,
    alt: "Uniformed school children standing in neat outdoor rows beneath trees with palms joined in morning prayer",
    caption: "Morning assembly and prayer under the trees",
    category: "School",
    objectPosition: "center 25%",
  },
  j1: {
    id: "journey-j1",
    src: "/images/optimized/journey/j1-1280.jpg",
    srcSet:
      "/images/optimized/journey/j1-640.jpg 640w, /images/optimized/journey/j1-1280.jpg 1280w",
    fullSrc: "/images/optimized/journey/j1-1280.jpg",
    width: 1280,
    height: 826,
    alt: "Archival photograph of village women and young girls seated in rows listening at an early community meeting",
    caption: "Archival photograph: women and youth attending an early community meeting",
    category: "Old Memories",
    objectPosition: "center 35%",
  },
  j2: {
    id: "journey-j2",
    src: "/images/optimized/journey/j2-1280.jpg",
    srcSet:
      "/images/optimized/journey/j2-640.jpg 640w, /images/optimized/journey/j2-1280.jpg 1280w",
    fullSrc: "/images/optimized/journey/j2-1280.jpg",
    width: 1280,
    height: 862,
    alt: "Archival photograph of an early indoor meeting in Dahya seated behind a handwritten Odia banner",
    caption: "Archival photograph: early community meeting in Dahya",
    category: "Old Memories",
    objectPosition: "center 35%",
  },
  j3: {
    id: "journey-j3",
    src: "/images/optimized/journey/j3-1280.jpg",
    srcSet:
      "/images/optimized/journey/j3-640.jpg 640w, /images/optimized/journey/j3-1280.jpg 1280w",
    fullSrc: "/images/optimized/journey/j3-1280.jpg",
    width: 1280,
    height: 793,
    alt: "Archival photograph of two organizers lighting a brass lamp during a stage ceremony in Dahya",
    caption: "Archival photograph: lamp lighting ceremony at a community event",
    category: "Old Memories",
    objectPosition: "center 25%",
  },
  j4: {
    id: "journey-j4",
    src: "/images/optimized/journey/j4-1280.jpg",
    srcSet:
      "/images/optimized/journey/j4-640.jpg 640w, /images/optimized/journey/j4-1280.jpg 1280w",
    fullSrc: "/images/optimized/journey/j4-1280.jpg",
    width: 1280,
    height: 776,
    alt: "Archival photograph of a speaker addressing children seated on a blue tarpaulin at an evening village gathering",
    caption: "Archival photograph: evening gathering with village children",
    category: "Old Memories",
    objectPosition: "center 35%",
  },
  j5: {
    id: "journey-j5",
    src: "/images/optimized/journey/j5-1280.jpg",
    srcSet:
      "/images/optimized/journey/j5-640.jpg 640w, /images/optimized/journey/j5-1280.jpg 1280w",
    fullSrc: "/images/optimized/journey/j5-1280.jpg",
    width: 1280,
    height: 791,
    alt: "Archival photograph outside the Satyashikha Computer Training Centre established 1st January 2008 in Dahya, Boudh",
    caption: "Satyashikha Computer Training Centre — Estd. 1st January, 2008",
    category: "Old Memories",
    objectPosition: "center 30%",
  },
  j6: {
    id: "journey-j6",
    src: "/images/optimized/journey/j6-1280.jpg",
    srcSet:
      "/images/optimized/journey/j6-640.jpg 640w, /images/optimized/journey/j6-1280.jpg 1280w",
    fullSrc: "/images/optimized/journey/j6-1280.jpg",
    width: 1280,
    height: 832,
    alt: "Archival group portrait of village families and children standing together outside a thatched hall",
    caption: "Archival photograph: families and children from the early years",
    category: "Old Memories",
    objectPosition: "center 30%",
  },
  press1: {
    id: "press-1",
    src: "/images/optimized/press/press1-800.jpg",
    srcSet:
      "/images/optimized/press/press1-800.jpg 800w, /images/optimized/press/press1-full.jpg 1639w",
    fullSrc: "/images/optimized/press/press1-full.jpg",
    width: 1639,
    height: 1011,
    alt: "The Samaja Sambalpur edition newspaper cutting dated November 17, 2026 covering Satya Shikha's 26th symposium",
    caption: "The Samaja (Sambalpur Edition, Nov 17, 2026) — 26th Shiksha Bikash Alochanachakra",
    category: "Press",
    objectPosition: "top center",
  },
  press2: {
    id: "press-2",
    src: "/images/optimized/press/press2-800.jpg",
    srcSet:
      "/images/optimized/press/press2-800.jpg 800w, /images/optimized/press/press2-full.jpg 1080w",
    fullSrc: "/images/optimized/press/press2-full.jpg",
    width: 1080,
    height: 1586,
    alt: "The Prameya KBK e-paper cutting dated November 17, 2026 covering the symposium on education, research, and employment",
    caption: "The Prameya (KBK Edition, Nov 17, 2026) — Education, Research & Employment Symposium",
    category: "Press",
    objectPosition: "top center",
  },
  press3: {
    id: "press-3",
    src: "/images/optimized/press/press3-800.jpg",
    srcSet: "/images/optimized/press/press3-full.jpg 521w",
    fullSrc: "/images/optimized/press/press3-full.jpg",
    width: 521,
    height: 643,
    alt: "Odia newspaper cutting dated December 25 covering Satya Shikha's 25th Shiksha Bikash Alochanachakra",
    caption: "Newspaper clipping (Dec 25) — 25th Shiksha Bikash Alochanachakra",
    category: "Press",
    objectPosition: "top center",
  },
  press4: {
    id: "press-4",
    src: "/images/optimized/press/press4-800.jpg",
    srcSet: "/images/optimized/press/press4-full.jpg 836w",
    fullSrc: "/images/optimized/press/press4-full.jpg",
    width: 836,
    height: 398,
    alt: "Odia newspaper cutting dated December 25 reporting on Satya Shikha's 25th symposium and Children's University plan",
    caption: "Newspaper clipping (Dec 25) — Satya Shikha 25th Symposium",
    category: "Press",
    objectPosition: "top center",
  },
  press5: {
    id: "press-5",
    src: "/images/optimized/press/press5-800.jpg",
    srcSet:
      "/images/optimized/press/press5-800.jpg 800w, /images/optimized/press/press5-full.jpg 1000w",
    fullSrc: "/images/optimized/press/press5-full.jpg",
    width: 1000,
    height: 1044,
    alt: "The Samaja Sambalpur edition newspaper cutting dated December 26, 2025 with group photograph from the 25th symposium",
    caption: "The Samaja (Sambalpur Edition, Dec 26, 2025) — 25th Shiksha Bikash Alochanachakra",
    category: "Press",
    objectPosition: "top center",
  },
} satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof MEDIA;

export const PRESS_CUTTINGS: PressCutting[] = [
  {
    id: "samaja-nov-2026",
    mediaKey: "press1",
    newspaper: "The Samaja",
    edition: "Sambalpur Edition, Page 18",
    publishedDate: "November 17, 2026",
    headline: "ଶିକ୍ଷା, ଗବେଷଣା ଓ ନିଯୁକ୍ତି ଆଲୋଚନାଚକ୍ର",
    headlineEnglish: "Education, Research & Employment Symposium (26th Annual)",
    summary:
      "Covers Satya Shikha's two-day 26th Shiksha Bikash Alochanachakra at Jeevan Bikash Higher Secondary School, Dahya, including college student papers and discussions on establishing a Children's University.",
    prominent: true,
  },
  {
    id: "prameya-nov-2026",
    mediaKey: "press2",
    newspaper: "The Prameya",
    edition: "KBK E-Paper",
    publishedDate: "November 17, 2026",
    headline: "ଶିକ୍ଷା, ଗବେଷଣା ଓ ନିଯୁକ୍ତି ସମ୍ପର୍କିତ ଆଲୋଚନାଚକ୍ର",
    headlineEnglish: "Symposium on Education, Research & Employment",
    summary:
      "Reports on the two-day seminar presided over by Director Jhasketan Nayak in Dahya, highlighting student participation and child-centered learning discussions.",
    prominent: true,
  },
  {
    id: "samaja-dec-2025",
    mediaKey: "press5",
    newspaper: "The Samaja",
    edition: "Sambalpur Edition, Page 18",
    publishedDate: "December 26, 2025",
    headline: "ବନ ବିକାଶରେ ଶିକ୍ଷା ବିକାଶ ଆଲୋଚନାଚକ୍ର",
    headlineEnglish: "25th Shiksha Bikash Alochanachakra (Dec 25, 2025)",
    summary:
      "Reports Satya Shikha's 25th annual symposium in Dahya bringing together educators, researchers, and community members around primary education and a 50-village Children's University vision.",
    prominent: true,
  },
  {
    id: "clipping-dec-25-a",
    mediaKey: "press3",
    newspaper: "Odia Newspaper Clipping",
    publishedDate: "December 25 (year not printed)",
    headline: "ଜୀବନ ବିକାଶରେ ଶିକ୍ଷା ବିକାଶ ଆଲୋଚନାଚକ୍ର",
    headlineEnglish: "Education Development Symposium at Jeevan Bikash",
    summary:
      "Supplementary clipping documenting the 25th Shiksha Bikash Alochanachakra and participating educators in Dahya.",
    prominent: false,
  },
  {
    id: "clipping-dec-25-b",
    mediaKey: "press4",
    newspaper: "Odia Newspaper Clipping",
    publishedDate: "December 25 (year not printed)",
    headline: "ସତ୍ୟଶିଖା ପକ୍ଷରୁ ଶିକ୍ଷା ବିକାଶ ଆଲୋଚନାଚକ୍ର",
    headlineEnglish: "Education Development Symposium by Satya Shikha",
    summary:
      "Supplementary clipping highlighting speakers and the 50-village Children's University initiative discussed at the 25th symposium.",
    prominent: false,
  },
];
