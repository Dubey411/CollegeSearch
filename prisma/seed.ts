import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const imagePool = [
  "/images/campus-1.png",
  "/images/campus-2.png",
  "/images/campus-3.png",
  "/images/campus-4.png",
  "/images/campus-5.png"
];

const colleges = [
  ["Indian Institute of Technology Bombay", "Powai, Mumbai", "Mumbai", "Maharashtra", "Public", 1958, 220000, 820000, 45000],
  ["Indian Institute of Technology Delhi", "Hauz Khas, New Delhi", "New Delhi", "Delhi", "Public", 1961, 230000, 850000, 52000],
  ["Indian Institute of Technology Madras", "Adyar, Chennai", "Chennai", "Tamil Nadu", "Public", 1959, 210000, 800000, 48000],
  ["Indian Institute of Technology Kanpur", "Kalyanpur, Kanpur", "Kanpur", "Uttar Pradesh", "Public", 1959, 215000, 790000, 42000],
  ["Indian Institute of Technology Kharagpur", "Kharagpur", "Kharagpur", "West Bengal", "Public", 1951, 205000, 780000, 38000],
  ["Indian Institute of Technology Roorkee", "Roorkee", "Roorkee", "Uttarakhand", "Public", 1847, 210000, 770000, 36000],
  ["Indian Institute of Technology Guwahati", "Amingaon, Guwahati", "Guwahati", "Assam", "Public", 1994, 205000, 760000, 39000],
  ["Indian Institute of Technology Hyderabad", "Kandi, Sangareddy", "Hyderabad", "Telangana", "Public", 2008, 220000, 790000, null],
  ["National Institute of Technology Trichy", "Tiruchirappalli", "Tiruchirappalli", "Tamil Nadu", "Public", 1964, 150000, 620000, 32000],
  ["National Institute of Technology Surathkal", "Surathkal, Mangaluru", "Mangaluru", "Karnataka", "Public", 1960, 145000, 600000, 35000],
  ["National Institute of Technology Warangal", "Hanamkonda", "Warangal", "Telangana", "Public", 1959, 150000, 610000, 34000],
  ["National Institute of Technology Calicut", "Kozhikode", "Kozhikode", "Kerala", "Public", 1961, 140000, 580000, 30000],
  ["National Institute of Technology Rourkela", "Rourkela", "Rourkela", "Odisha", "Public", 1961, 145000, 590000, 31000],
  ["National Institute of Technology Kurukshetra", "Kurukshetra", "Kurukshetra", "Haryana", "Public", 1963, 135000, 560000, null],
  ["National Institute of Technology Durgapur", "Durgapur", "Durgapur", "West Bengal", "Public", 1960, 135000, 550000, 29000],
  ["BITS Pilani", "Pilani", "Pilani", "Rajasthan", "Deemed", 1964, 450000, 2100000, 120000],
  ["BITS Goa", "Zuarinagar", "Goa", "Goa", "Deemed", 2004, 440000, 2050000, 115000],
  ["BITS Hyderabad", "Jawahar Nagar", "Hyderabad", "Telangana", "Deemed", 2008, 440000, 2050000, 110000],
  ["Vellore Institute of Technology", "Katpadi, Vellore", "Vellore", "Tamil Nadu", "Private", 1984, 190000, 780000, 78000],
  ["SRM Institute of Science and Technology", "Kattankulathur", "Chennai", "Tamil Nadu", "Deemed", 1985, 200000, 900000, 85000],
  ["Manipal Institute of Technology", "Manipal", "Manipal", "Karnataka", "Private", 1957, 320000, 1600000, 135000],
  ["Thapar Institute of Engineering and Technology", "Patiala", "Patiala", "Punjab", "Deemed", 1956, 280000, 1400000, 95000],
  ["Amrita Vishwa Vidyapeetham Coimbatore", "Ettimadai", "Coimbatore", "Tamil Nadu", "Deemed", 1994, 220000, 1100000, 76000],
  ["Shiv Nadar Institution of Eminence", "Dadri", "Greater Noida", "Uttar Pradesh", "Private", 2011, 350000, 1600000, 165000],
  ["Ashoka University", "Rai", "Sonipat", "Haryana", "Private", 2014, 950000, 3200000, 220000],
  ["Delhi Technological University", "Rohini", "New Delhi", "Delhi", "Public", 1941, 145000, 720000, 42000],
  ["Netaji Subhas University of Technology", "Dwarka", "New Delhi", "Delhi", "Public", 1983, 135000, 680000, 40000],
  ["Jadavpur University", "Jadavpur", "Kolkata", "West Bengal", "Public", 1955, 12000, 60000, 12000],
  ["College of Engineering Pune Technological University", "Shivajinagar", "Pune", "Maharashtra", "Public", 1854, 90000, 420000, 24000],
  ["PSG College of Technology", "Peelamedu", "Coimbatore", "Tamil Nadu", "Private", 1951, 85000, 360000, 45000],
  ["RV College of Engineering", "Mysuru Road", "Bengaluru", "Karnataka", "Private", 1963, 125000, 520000, 65000],
  ["BMS College of Engineering", "Basavanagudi", "Bengaluru", "Karnataka", "Private", 1946, 120000, 500000, 60000],
  ["PES University", "Banashankari", "Bengaluru", "Karnataka", "Private", 1972, 220000, 920000, 90000],
  ["Lovely Professional University", "Phagwara", "Phagwara", "Punjab", "Private", 2005, 120000, 680000, 70000],
  ["Chandigarh University", "Gharuan", "Mohali", "Punjab", "Private", 2012, 130000, 720000, 76000],
  ["KIIT University", "Patia", "Bhubaneswar", "Odisha", "Deemed", 1992, 240000, 1200000, 105000],
  ["Siksha O Anusandhan", "Khandagiri", "Bhubaneswar", "Odisha", "Deemed", 1996, 210000, 980000, 85000],
  ["IIM Ahmedabad", "Vastrapur", "Ahmedabad", "Gujarat", "Public", 1961, 2400000, 3300000, 180000],
  ["IIM Bangalore", "Bannerghatta Road", "Bengaluru", "Karnataka", "Public", 1973, 2450000, 3400000, 190000],
  ["IIM Calcutta", "Joka", "Kolkata", "West Bengal", "Public", 1961, 2350000, 3200000, 175000],
  ["XLRI Jamshedpur", "Circuit House Area", "Jamshedpur", "Jharkhand", "Private", 1949, 2400000, 3100000, 160000],
  ["SP Jain Institute of Management and Research", "Andheri West", "Mumbai", "Maharashtra", "Private", 1981, 1900000, 2700000, null],
  ["Faculty of Management Studies Delhi", "North Campus", "New Delhi", "Delhi", "Public", 1954, 200000, 250000, null],
  ["MDI Gurgaon", "Mehrauli Road", "Gurugram", "Haryana", "Private", 1973, 2100000, 2900000, 150000],
  ["NMIMS Mumbai", "Vile Parle", "Mumbai", "Maharashtra", "Deemed", 1981, 1100000, 2400000, 135000]
] as const;

const recruiters = [
  ["Google", "Microsoft", "Goldman Sachs", "Tata Steel"],
  ["Amazon", "Adobe", "Flipkart", "Deloitte"],
  ["BCG", "McKinsey", "Accenture", "Infosys"],
  ["Reliance", "HCL", "Samsung", "Wipro"]
];

function slugify(name: string) {
  return name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function courseSet(name: string, index: number, minFee: number) {
  const mba = /\bIIM\b|XLRI|Management|NMIMS|SP Jain|FMS/.test(name);
  if (mba) {
    return [
      { name: "MBA", duration: 2, seats: 360 + (index % 4) * 30, fees: minFee },
      { name: "Executive MBA", duration: 1, seats: 120 + (index % 3) * 20, fees: Math.round(minFee * 0.72) }
    ];
  }

  return [
    { name: "B.Tech Computer Science", duration: 4, seats: 80 + (index % 5) * 20, fees: minFee },
    { name: "B.Tech Electronics", duration: 4, seats: 60 + (index % 4) * 20, fees: Math.round(minFee * 0.92) },
    { name: "M.Tech Data Science", duration: 2, seats: 30 + (index % 3) * 10, fees: Math.round(minFee * 0.8) }
  ];
}

async function main() {
  await prisma.savedCollege.deleteMany();
  await prisma.review.deleteMany();
  await prisma.placement.deleteMany();
  await prisma.course.deleteMany();
  await prisma.collegeFees.deleteMany();
  await prisma.college.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.create({
    data: {
      email: "demo@student.com",
      name: "Demo Student"
    }
  });

  for (const [index, college] of colleges.entries()) {
    const [name, location, city, state, type, established, minFee, maxFee, hostelFee] = college;
    const rating = Number((3.8 + (index % 12) * 0.09).toFixed(1));
    const reviewCount = 82 + index * 7;

    await prisma.college.create({
      data: {
        name,
        slug: slugify(name),
        location,
        city,
        state,
        type,
        established,
        website: `https://www.${slugify(name).replace(/-/g, "")}.edu.in`,
        imageUrl: index % 11 === 0 ? null : imagePool[index % imagePool.length],
        rating,
        reviewCount,
        fees: {
          create: {
            minFee,
            maxFee,
            hostelFee
          }
        },
        courses: {
          create: courseSet(name, index, minFee)
        },
        placements: {
          create: [
            {
              year: 2025,
              avgPackage: Number((8 + (index % 14) * 1.35).toFixed(1)),
              highestPackage: Number((24 + (index % 15) * 4.2).toFixed(1)),
              placementRate: 78 + (index % 18),
              topRecruiters: recruiters[index % recruiters.length]
            },
            {
              year: 2024,
              avgPackage: Number((7.4 + (index % 14) * 1.2).toFixed(1)),
              highestPackage: Number((22 + (index % 15) * 3.8).toFixed(1)),
              placementRate: 75 + (index % 18),
              topRecruiters: recruiters[(index + 1) % recruiters.length]
            }
          ]
        },
        reviews: {
          create: [
            {
              authorName: "Ananya Rao",
              rating,
              title: "Strong academics and peer group",
              body: "The curriculum is demanding, but faculty access and project culture make the workload worthwhile.",
              pros: "Peer learning, labs, alumni network",
              cons: index % 3 === 0 ? null : "Semester pace can feel intense"
            },
            {
              authorName: "Kabir Mehta",
              rating: Math.max(3.6, Number((rating - 0.2).toFixed(1))),
              title: "Placements are the biggest advantage",
              body: "Career services are active and recruiters cover both core and technology roles across the year.",
              pros: "Recruiter mix, coding clubs, internships",
              cons: "Hostel allocation varies by batch"
            },
            {
              authorName: "Meera Iyer",
              rating: Math.min(5, Number((rating + 0.1).toFixed(1))),
              title: "Campus life is well balanced",
              body: "Clubs, events, and student committees give enough room to explore beyond academics.",
              pros: "Clubs, festivals, seniors",
              cons: "Some older facilities need upgrades"
            }
          ]
        }
      }
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
