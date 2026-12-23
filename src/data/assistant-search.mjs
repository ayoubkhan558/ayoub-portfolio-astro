import portfolio from "./portfolio.json" with { type: "json" };
import projects from "./projectsArchive.json" with { type: "json" };
import studies from "./caseStudyDetails.json" with { type: "json" };
import tools from "./toolCatalog.json" with { type: "json" };
import custom from "./assistant-questions.json" with { type: "json" };

const profile = portfolio.profile;
export const records = [
  ...custom, ...portfolio.faqs,
  {question:"Who is Ayoub? About biography background", answer:profile.name + ". " + profile.role + ". " + profile.summary},
  {question:"Contact email phone hire availability", answer:[profile.availability,profile.email,profile.phone].join(" · ")},
  ...Object.entries(portfolio.about).filter(([,v])=>typeof v==="string").map(([question,answer])=>({question,answer})),
  ...portfolio.services.map(s=>({question:s.name+" pricing timeline services",answer:[s.description,s.price,s.timeline,s.whatYouGet].join(" ")})),
  ...projects.projects.map(p=>({question:p.websiteName+" project "+p.platformFrameworkBuilder,answer:[p.websiteName,p.description,p.notes,p.websiteUrl].filter(Boolean).join(" ")})),
  ...Object.values(studies).map(s=>({question:s.client+" case study",answer:[s.listing.description,s.listing.result,s.timeline].join(" ")})),
  ...Object.values(tools).map(t=>({question:t.name+" tool",answer:t.name+". "+t.description}))
];

