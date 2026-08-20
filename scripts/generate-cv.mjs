import fs from "node:fs";
import path from "node:path";
import {
  AlignmentType,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from "docx";

const bullet = (text) =>
  new Paragraph({
    text,
    bullet: { level: 0 },
    spacing: { after: 80 },
  });

const sectionTitle = (text) =>
  new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
  });

const body = (text, opts = {}) =>
  new Paragraph({
    children: [new TextRun({ text, ...opts })],
    spacing: { after: 100 },
  });

const doc = new Document({
  sections: [
    {
      properties: {},
      children: [
        new Paragraph({
          children: [
            new TextRun({
              text: "AMESHA RAJAPAKSHA",
              bold: true,
              size: 32,
            }),
          ],
          spacing: { after: 80 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "IT UNDERGRADUATE",
              bold: true,
              size: 24,
            }),
          ],
          spacing: { after: 200 },
        }),
        sectionTitle("CONTACT INFO"),
        body("074-2157574"),
        body("Maho, Sri Lanka"),
        body("https://www.linkedin.com/in/amesha-rajapaksha-33aa36304/"),
        body("ameshanethmini25@gmail.com"),
        body("ameshanethmini.me"),
        body("https://github.com/ameshanethmini"),
        sectionTitle("PROFILE"),
        body(
          "Motivated and enthusiastic IT undergraduate currently pursuing a BSc (Hons) in Information Technology at the Sri Lanka Institute of Information Technology (SLIIT). Passionate about Software Development, DevOps, Cloud Computing, and Artificial Intelligence/Machine Learning, with a strong desire to continuously learn and apply emerging technologies. Skilled in building web applications, solving technical challenges, and working effectively in collaborative team environments. A quick learner with strong problem-solving and communication skills, eager to contribute to real-world projects while gaining valuable industry experience through an internship.",
        ),
        sectionTitle("EXPERIENCE"),
        body("Web Developer", { bold: true }),
        body("E Media Solution (Pvt) Ltd | 2024 – Present"),
        bullet(
          "Developed and maintained responsive websites and web applications using multiple programming languages, frameworks, and modern web technologies.",
        ),
        bullet(
          "Collaborated with clients and team members to analyze requirements and deliver customized software solutions.",
        ),
        bullet(
          "Designed and implemented both frontend and backend functionalities for various projects.",
        ),
        bullet(
          "Integrated databases, APIs, and third-party services where required.",
        ),
        bullet(
          "Performed testing, debugging, maintenance, and performance optimization to ensure reliable applications.",
        ),
        bullet(
          "Participated in the complete software development lifecycle, from requirement gathering to deployment and ongoing support.",
        ),
        sectionTitle("SKILLS"),
        body(
          "Programming Languages: JavaScript, TypeScript, Java, PHP, Python",
        ),
        body("Frontend: React.js, Next.js, HTML, CSS, Tailwind CSS, React Native"),
        body("Backend: Node.js, Express.js, Laravel, REST APIs"),
        body("Databases: MySQL, MongoDB"),
        body("DevOps & Cloud: AWS, Docker, Kubernetes, Linux, CI/CD"),
        body("Tools: Git, GitHub, Firebase"),
        sectionTitle("PROJECTS"),
        body("AVONDORA Travels", { bold: true }),
        body(
          "Tech: Laravel, PHP, Blade, JavaScript, CSS | Live: https://www.avondora.com/ | Repo: https://github.com/ameshanethmini/AVONDORA-Travels-website-",
        ),
        body(
          "Developed a luxury travel website for Sri Lanka and Maldives packages, including multi-day journeys, day tours, destinations, booking forms, and enquiry flows. Built an admin CMS to manage website content, packages, and day tours. The site is live and used by Avondora Travels (Pvt) Ltd.",
        ),
        body("Project Demo Video Script (Avondora Travels):", { bold: true }),
        bullet(
          "Intro (0:00–0:15): Hi, I'm Amesha. This is Avondora Travels — a live luxury inbound tour website I developed for Sri Lanka and Maldives travel experiences.",
        ),
        bullet(
          "Homepage (0:15–0:35): The homepage introduces Avondora as a trusted inbound tour operator with hero messaging, trust stats, and clear calls to action for journeys, day tours, and custom trip planning.",
        ),
        bullet(
          "Journeys (0:35–0:55): Browse featured multi-day packages such as Cascades of Ceylon, Echoes of Ceylon, and Wild Trails of Ceylon, each with duration, style, pricing, and detailed itineraries.",
        ),
        bullet(
          "Day Tours (0:55–1:10): Independent travellers can explore day excursions like Sigiriya, Yala Safari, Galle, Ella, and Kandy with duration and pricing at a glance.",
        ),
        bullet(
          "Destinations & Experiences (1:10–1:25): Users can navigate destinations across Sri Lanka and the Maldives, and filter experiences by luxury, wildlife, culture, adventure, and honeymoon.",
        ),
        bullet(
          "Contact & CMS (1:25–1:40): Enquiry and journey-planning forms capture leads, while the Laravel admin CMS lets the client manage content, packages, and tours without developer support.",
        ),
        bullet(
          "Closing (1:40–1:50): Avondora Travels is a production-ready platform combining clean UI, structured content, and maintainable Laravel backend — live at avondora.com.",
        ),
        body("Dermas System & Website", { bold: true }),
        body(
          "Tech: Next.js, TypeScript, React, Laravel, PHP, Tailwind CSS | Repo: https://github.com/ameshanethmini/Dermas_WebSite",
        ),
        body(
          "Built a dermatology web platform with a modern Next.js frontend and a Laravel backend system for managing services and content. Focused on clean UI and smooth user experience.",
        ),
        body("Online Payment Fraud Detection (Group Project)", { bold: true }),
        body(
          "Tech: Python, Jupyter Notebook, Machine Learning | Repo: https://github.com/ameshanethmini/AIML-Y2S1-Online-payment-fraud-detection",
        ),
        body(
          "Campus group AIML project detecting fraudulent online transactions using under-sampling and model comparison across Decision Tree, Random Forest, SVM, MLP, Logistic Regression, and XGBoost.",
        ),
        body("Cosmetics E-Commerce Platform", { bold: true }),
        body(
          "Tech: Laravel, Blade, MySQL | Repo: https://github.com/ameshanethmini/Cosmetics-shop",
        ),
        body(
          "A full e-commerce platform for cosmetics with product/category management, order processing, payments, and shipping workflows.",
        ),
        sectionTitle("EDUCATION"),
        body("Sri Lanka Institute of Information Technology (SLIIT)", { bold: true }),
        body("Bachelor of Science (Hons) in Information Technology | 2024 – Present"),
        body("Vijayaba Central College, Maho", { bold: true }),
        body("G.C.E. Advanced Level – Technology Stream | Year Completed: 2023"),
        body("District Rank: 167"),
        sectionTitle("CERTIFICATIONS AND AWARDS"),
        bullet("Docker Training Course for the Absolute Beginner – KodeKloud (2026)"),
        bullet("AWS Basics – KodeKloud (2026)"),
        bullet("React JS Master Course – EpicLearn Education (2025)"),
        sectionTitle("ADDITIONAL INFORMATION"),
        body("Languages: Sinhala, English"),
        sectionTitle("REFEREES"),
        body("Mr. Dinuja Dulsara", { bold: true }),
        body("Managing Director, E Media Solution"),
        body("Phone: +94 76 323 7574"),
        body("Email: dinuja@emediasolution.lk"),
      ],
    },
  ],
});

const outPaths = [
  path.join(process.cwd(), "public", "Amesha-Rajapaksha-CV.docx"),
  path.join(
    process.env.USERPROFILE ?? "",
    "Documents",
    "certificate",
    "Amesha-Rajapaksha-CV.docx",
  ),
];

const buffer = await Packer.toBuffer(doc);

for (const outPath of outPaths) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buffer);
  console.log(`Saved: ${outPath}`);
}
