import React from "react";
import FullScreenSection from "./FullScreenSection";
import { Box, Heading } from "@chakra-ui/react";
import Card from "./Card";

const projects = [
  {
    title: "React Space",
    description: "Handy toolbelt to create amazing AR components in a React app, with redux integration via middleware",
    getImageSrc: () => "https://images.unsplash.com/photo-1550439062-609e1531270e?fit=crop&w=800&q=80",
  },
  {
    title: "React Infinite Scroll",
    description: "A scrollable bottom sheet with virtualisation support, native animations at 60 FPS and fully implemented in JS land",
    getImageSrc: () => "https://images.unsplash.com/photo-1544256718-3bcf237f3974?fit=crop&w=800&q=80",
  },
  {
    title: "Photo Gallery",
    description: "A One-stop shop for photographers to share and monetize their photos, allowing them to have a second source of income",
    getImageSrc: () => "https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?fit=crop&w=800&q=80",
  },
  {
    title: "Event planner",
    description: "A mobile application for leisure seekers to discover unique events and activities in their city with a few taps",
    getImageSrc: () => "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?fit=crop&w=800&q=80",
  },
];

const ProjectsSection = () => {
  return (
    <FullScreenSection
      backgroundColor="#14532d"
      isDarkBackground
      p={8}
      alignItems="flex-start"
      spacing={8}
    >
      <Heading as="h1" id="projects-section">
        Featured Projects
      </Heading>
      <Box display="grid" gridTemplateColumns="repeat(2,minmax(0,1fr))" gridGap={8}>
        {projects.map((project) => (
          <Card
            key={project.title}
            title={project.title}
            description={project.description}
            imageSrc={project.getImageSrc()}
          />
        ))}
      </Box>
    </FullScreenSection>
  );
};

export default ProjectsSection;
