import { Container, Heading, SimpleGrid } from '@chakra-ui/react'
import Layout from '../components/layouts/article'
import PublicationCards from '../components/publication-cards'

const Works = () => (
  <Layout title="Publications">
    <Container maxWidth="1080px" mt={6} mb={6}>
      <Heading as="h3" fontSize={20} mb={4}>
        Publications
      </Heading>

      <SimpleGrid columns={[1, 2, 1]} gap={6}>
        <PublicationCards />
      </SimpleGrid>
    </Container>
  </Layout>
)

export default Works
export { getServerSideProps } from '../components/chakra'
