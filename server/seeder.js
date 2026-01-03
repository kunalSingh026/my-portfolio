const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Project = require('./models/Project');
const Skill = require('./models/Skill');

// Load env vars
dotenv.config();

// Sample Data
const projects = [
  {
    title: "Portfolio Website",
    description: "My personal portfolio built with MERN Stack.",
    image: "https://via.placeholder.com/150",
    tags: ["React", "Node.js", "MongoDB", "Tailwind"],
    category: "Full Stack",
    githubLink: "https://github.com/myusername/portfolio",
    demoLink: "https://myportfolio.com"
  },
  {
    title: "E-Commerce App",
    description: "A fully functional shopping cart application.",
    image: "https://via.placeholder.com/150",
    tags: ["Redux", "Express", "Stripe"],
    category: "Full Stack",
    githubLink: "https://github.com/myusername/shop",
    demoLink: "https://myshop.com"
  }
];

const skills = [
  {
    name: "React.js",
    icon: "FaReact",
    category: "Frontend",
    level: 90
  },
  {
    name: "Node.js",
    icon: "FaNodeJs",
    category: "Backend",
    level: 85
  },
  {
    name: "MongoDB",
    icon: "SiMongodb",
    category: "Backend",
    level: 80
  }
];

// Main Execution Function
const runSeeder = async () => {
  try {
    // 1. Connect to DB and WAIT
    console.log('⏳ Connecting to Database...');
    await connectDB(); 

    // 2. Decide what to do
    if (process.argv[2] === '-d') {
      await destroyData();
    } else {
      await importData();
    }
    
    // 3. Exit safely
    process.exit();

  } catch (error) {
    console.error(`❌ Fatal Error: ${error.message}`);
    process.exit(1);
  }
};

const importData = async () => {
  console.log('🧹 Clearing old data...');
  await Project.deleteMany();
  await Skill.deleteMany();

  console.log('🌱 Inserting new data...');
  await Project.insertMany(projects);
  await Skill.insertMany(skills);

  console.log('✅ Data Imported Successfully!');
};

const destroyData = async () => {
  console.log('🔥 Destroying data...');
  await Project.deleteMany();
  await Skill.deleteMany();

  console.log('🗑️  Data Destroyed!');
};

// Start the script
runSeeder();