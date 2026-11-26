/*
  PROJECT MANAGEMENT
  ------------------
  Keep this list empty until you have a real project you want employers to see.
  When the list is empty, the Projects navigation link and section are hidden.

  To add a project:
  1. Put its image in assets/images/projects/.
  2. Copy the example object below into the portfolioProjects list.
  3. Replace every value with accurate information about completed work.

  Example only — do not leave this example visible as a real project:
  {
    title: "Project name",
    description: "What you built, why you built it, and the result.",
    image: "assets/images/projects/project-name.jpg",
    imageAlt: "Accurate description of the project image",
    skills: ["Fusion", "3D Printing", "Testing"],
    link: "https://github.com/JTB51/repository-name"
  }

  The link is optional. Remove that line if the project has no public page.
*/

const portfolioProjects = [
  {
    title: "Wind-Up Boat Teardown",
    description: "For my first ME 1212 project, I tested and disassembled a wind-up toy boat to see how its spring and gears drive the propeller. I made dimensioned hand drawings of four components and recommended changes to make the gearbox easier to remove.",
    image: "assets/images/projects/wind-up-boat.jpg",
    imageAlt: "Assembled wind-up toy boat with a white hull, red deck, and blue cabin",
    skills: ["Mechanical Teardown", "Technical Drawing", "Dimensioning"],
    link: "assets/documents/wind-up-boat-teardown.pdf"
  },
  {
    title: "Handheld Vacuum Reverse Engineering",
    description: "Our six-person ME 1212 team reverse engineered a handheld car vacuum. I modeled the motor and printed circuit board in Autodesk Fusion and helped analyze the electromechanical system.",
    image: "assets/images/projects/Assembly.jpg",
    imageAlt: "Autodesk Fusion render of the assembled handheld car vacuum",
    skills: ["Autodesk Fusion", "Reverse Engineering", "Technical Drawing"],
    link: "vacuum.html"
    }
  ];