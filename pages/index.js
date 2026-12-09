import NextLink from 'next/link'
import {
  Link,
  Container,
  Heading,
  Box,
  SimpleGrid,
  Button,
  Text,
  useColorModeValue
} from '@chakra-ui/react'
import { ChevronRightIcon } from '@chakra-ui/icons'
import Paragraph from '../components/paragraph'
import { BioSection, BioYear, Description, SmallText } from '../components/bio'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import PublicationCards from '../components/publication-cards'
import Image from 'next/image'

const Home = () => (
  <Layout>
    <Container maxWidth="1080px">
      <Box
        borderRadius="lg"
        mt={10}
        mb={6}
        p={3}
        textAlign="center"
        bg={useColorModeValue('whiteAlpha.500', 'whiteAlpha.200')}
        boxShadow={useColorModeValue('md', 'dark-lg')}
        css={{ backdropFilter: 'blur(10px)' }}
      >
        <span style={{ fontWeight: 'bold', fontStyle: 'italic' }}>
          &quot;Live in Love!&quot;
        </span>
      </Box>


      <Box display={{ md: 'flex' }}>
        <Box
          display="flex"
          flexDirection="column"
          flexGrow={1}
          alignItems="flex-end"
          justifyContent="center"
          textAlign="right"
        >
          <Heading as="h2" variant="page-title">
            Shizhen Zhang
          </Heading>
          <p>M.S. student in Computer Science</p>
        </Box>
        <Box
          flexShrink={0}
          mt={{ base: 4, md: 0 }}
          ml={{ md: 6 }}
          textAlign="center"
        >
          <Box
            borderColor="whiteAlpha.800"
            borderWidth={2}
            borderStyle="solid"
            w="200px"
            h="200px"
            display="inline-block"
            borderRadius="full"
            overflow="hidden"
          >
            <Image
              src={useColorModeValue('/images/Me.jpg', '/images/Me-dark.jpg')}
              alt="Profile image"
              width="200"
              height="200"
            />
          </Box>
        </Box>
      </Box>

      <Section delay={0.1}>
        <Heading as="h3" variant="section-title">
          I
        </Heading>
        <Paragraph>
          I&apos;m Shizhen Zhang, an M.S. student in Computer Science at the&nbsp;
          <Link
            as={NextLink}
            href="https://www.mccormick.northwestern.edu/"
            passHref
            target="_blank"
          >
            McCormick School of Engineering
          </Link>
          ,&nbsp;
          <Link
            as={NextLink}
            href="https://www.northwestern.edu/"
            passHref
            target="_blank"
          >
            Northwestern University
          </Link>
          . Previously, I completed my undergraduate studies at the&nbsp;
          <Link
            as={NextLink}
            href="https://sist.shanghaitech.edu.cn/sist_en/"
            passHref
            target="_blank"
          >
            School of Information Science and Technology
          </Link>
          ,&nbsp;
          <Link
            as={NextLink}
            href="https://www.shanghaitech.edu.cn/eng/"
            passHref
            target="_blank"
          >
            ShanghaiTech University
          </Link>
          , under the supervision of Prof.&nbsp;
          <Link
            as={NextLink}
            href="https://faculty.sist.shanghaitech.edu.cn/liquan/"
            passHref
            target="_blank"
          >
            Quan Li
          </Link>
          .
        </Paragraph>

        <br />

        <Paragraph>
          My research in&nbsp;
          <span style={{ fontWeight: 'bold' }}>
            Human-Computer Interaction
          </span>
          &nbsp;(HCI) focuses on mixed reality and accessible interaction. My projects include mixed-reality communication support for adults with ADHD and an LLM-based rehearsal tool for patient-centered medical explanations.
        </Paragraph>



        <br />

        <Paragraph>
          Likewise, I&apos;m really interested in installation art and singing, enjoying my tenor time in choirs!
        </Paragraph>
      </Section>

      <Section delay={0.2}>
        <Heading as="h3" variant="section-title">
          Bio
        </Heading>
        <BioSection>
          <BioYear>2021 - 2025</BioYear>
          <Description>
            <Text as="span" fontWeight="bold">ShanghaiTech University</Text> <br />
            <SmallText>B.Eng.</SmallText>
          </Description>
        </BioSection>
        <BioSection>
          <BioYear>Sep. 2025–Present</BioYear>
          <Description>
            <Text as="span" fontWeight="bold">Northwestern University</Text> <br />
            <SmallText>M.S. in Computer Science</SmallText>
          </Description>
        </BioSection>
      </Section>

      <Section delay={0.3}>
        <Heading as="h3" variant="section-title">
          Selected Publications
        </Heading>

        <SimpleGrid columns={[1, 2, 1]} gap={6} my={6} mb={6}>
          <PublicationCards />
        </SimpleGrid>

        <Box align="center" my={6}>
          <Box align="center" my={6}>
            <Button
              as={NextLink}
              href="/works"
              scroll={false}
              rightIcon={<ChevronRightIcon />}
              bg={useColorModeValue('#B5D8C5', '#FFF8F0')}
              color={useColorModeValue('gray.800', 'gray.900')}
              boxShadow={useColorModeValue('md', 'dark-lg')}
              _hover={{
                filter: useColorModeValue('brightness(0.9)', 'brightness(0.9)'),
              }}
              transition="all 0.2s ease-in-out"
              w="auto"
              px={6}
              textAlign="center"
            >
              All publications
            </Button>
          </Box>

        </Box>
      </Section>

      <Section delay={0.3}>
        <Heading as="h3" variant="section-title">
          What I ♥
        </Heading>
        <Paragraph>
          <span style={{ fontWeight: 'bold' }}>
            Singing, singing and singing!
          </span>
        </Paragraph>
      </Section>
    </Container>
  </Layout>
)

export default Home
export { getServerSideProps } from '../components/chakra'
