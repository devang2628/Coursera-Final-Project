import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  return (
    <VStack
      backgroundColor="white"
      color="black"
      borderRadius="xl"
      overflow="hidden"
      alignItems="flex-start"
      spacing={0}
      cursor="pointer"
    >
      <Image src={imageSrc} alt={title} objectFit="cover" />
      <VStack spacing={4} alignItems="flex-start" p={4}>
        <Heading as="h3" size="md">{title}</Heading>
        <Text color="gray.500">{description}</Text>
        <HStack spacing={2} alignItems="center">
          <Text fontWeight="bold">See more</Text>
          <FontAwesomeIcon icon={faArrowRight} size="1x" />
        </HStack>
      </VStack>
    </VStack>
  );
};

export default Card;
