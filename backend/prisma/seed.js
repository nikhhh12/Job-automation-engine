import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.job.createMany({
    data: [
      {
        title: "Frontend Developer",
        company: "TechNova",
        description: "React developer with JavaScript and UI skills",
        location: "Remote",
        skills: '["React", "JavaScript", "UI"]',
        url: "https://example.com/job1",
        source: "seed"
      },
      {
        title: "Machine Learning Engineer",
        company: "Innovate AI",
        description: "Python, ML, NLP, Deep Learning",
        location: "Bangalore",
        skills: '["Python", "ML", "NLP", "Deep Learning"]',
        url: "https://example.com/job2",
        source: "seed"
      },
      {
        title: "DevOps Engineer",
        company: "CloudOps Inc.",
        description: "DevOps Engineer with AWS, CI/CD, and Docker",
        location: "San Francisco",
        skills: '["AWS", "Docker", "CI/CD"]',
        url: "https://example.com/job3",
        source: "seed"
      }
    ]
  });
  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
