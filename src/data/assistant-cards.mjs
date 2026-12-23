import portfolio from "./portfolio.json" with { type: "json" };
import archive from "./projectsArchive.json" with { type: "json" };
import studies from "./caseStudyDetails.json" with { type: "json" };
import verified from "./projectLinkStatus.json" with { type: "json" };

const profile = portfolio.profile;
const links = new Set(verified.okLinks);
export const cards = [
  ...archive.projects.map((p,i)=>({
    id:"project-"+i,title:p.websiteName || "Portfolio project",description:p.description || p.categoryNiche,
    image:p.screenshot, href:links.has(p.websiteUrl) ? p.websiteUrl : "/projects/"
  })),
  ...Object.values(studies).map(s=>({
    id:"study-"+s.slug,title:s.client+" case study",description:s.listing.description,
    image:s.listing.image,href:s.listing.href
  })),
  ...portfolio.services.map(service=>({
    id:"service-"+service.slug,title:service.name,description:service.description,
    href:"/services/"+service.slug+"/"
  })),
  ...portfolio.navLinks.map((item,i)=>({id:"page-"+i,title:item.label,href:item.href})),
  {id:"portrait",title:"Muhammad Ayoub",image:"/ayoub-about-v4.jpg",href:"/about/",description:profile.role},
  {id:"email",title:"Email Ayoub",description:profile.email,href:"mailto:"+profile.email},
  {id:"phone",title:"Call Ayoub",description:profile.phone,href:"tel:"+profile.phone.replace(/\s/g,"")},
  ...["linkedin","github","upwork"].map(name=>({id:name,title:name==="linkedin"?"LinkedIn":name==="github"?"GitHub":"Upwork",href:profile[name]})),
  {id:"resume",title:"Download Ayoub’s résumé",href:"/cv-resume-ayoub-web-dev-seo.pdf"}
];

