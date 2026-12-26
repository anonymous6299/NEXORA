// constant data for multiple pages

const DATA = {
  // svg props
  SVG_PROPS: {
    SVGOthers: {
      fill: "none",
      stroke: "currentColor",
    },
    PathOthers: {
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }
  },


  // action svg d values
  D_Val_Action: {
    bookmark: "M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z",
    download: "m9 12.75 3 3m0 0 3-3m-3 3v-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    notes: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
  },


  // svg d values for btns in article page
  D_Val_Article: [
    "M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z",

    "M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3",

    "M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
  ],



  // filter country and language
  countries: ["India", "France", "Japan", "Brazil", "Germany"],
  languages: ["Hindi", "French", "Japanese", "Portuguese", "German"],




  // static data-about page
  aboutContent: ["NEXORA is designed to make everyday news consumption more focused, accessible and personalized. It brings together news discovery, organized reading and personal knowledge management in a minimal interface. With flexible topic, date, language and country filters, readers can explore content that aligns with their interests and preferences.", "The platform offers a complete reading experience, from discovering relevant stories and exploring individual articles to saving content for later or offline access and recording personal notes. It also focuses on practical usability through features such as pagination, loading feedback, clear empty states and helpful error handling, ensuring a consistent and seamless experience."],
  projectFocus: ["Personalized discovery", "Distraction-free reading", "Offline accessibility", "Personal knowledge capture"],
  data: [
    { "student name": "Gaurav Joshi" },
    { "enrollment number": "02615612723" },
    { "section": "F - 15" },
    { "programme": "Bachelor of Technology" },
    { "branch": "Computer Science & Technology" },
    { "semester": "VII Semester" },
    { "academic session": "2026 — 2027" },
    { "university": "GGSIPU" },
    { "project title": "NEXORA — Personalized Information Discovery & Reading Platform" },
  ],




  // static data-contact page
  T_Data: [
    { "platform": "NEXORA — Personalized News & Reading Platform" },
    { "focus": "News Discovery · Focused Reading · Personalization" },
    { "features": "Explore news, save articles and organize your content" },
    { "feedback": "Suggestions and feedback are always welcome." }
  ],
  C_Data: [
    {
      "gmail": "gauravjoshi1456@gmail.com",
      "description": "Academic and project enquiries"
    },
    {
      "github profile": "github.com/anonymous6299",
      "description": "Development work and technical profile"
    },
    {
      "source repository": "github.com/anonymous6299/NEXORA",
      "description": "Project source code and documentation"
    }
  ],
  filters: {
    topics: [
      "Select","World", "Politics", "Business", "Technology", "Science",
      "Environment", "Sport", "Culture", "Education", "Health"
    ],
    country: [
      "Country","India", "US", "UK", "Australia", "China",
      "Russia", "Ukraine", "Japan", "Germany", "France"
    ],
    languages: [
      "Lang","English", "Spanish", "German", "French", "Arabic"
    ],
    langISO:["Lang","en","es","de","fr","ar"]
  }
}
export default DATA
