import Head from 'next/head'
// import dynamic from 'next/dynamic'
import NavBar from '../navbar'
import { Box, Container } from '@chakra-ui/react'
import Footer from '../footer'
// import VoxelDogLoader from '../voxel-dog-loader'

/*
const LazyVoxelDog = dynamic(() => import('../voxel-dog'), {
  ssr: false,
  loading: () => <VoxelDogLoader />
})
*/

const siteName = 'Shizhen Zhang'
const pageTitle = `${siteName} - Homepage`
const description = 'Shizhen Zhang is a Computer Science M.S. student at Northwestern University researching human-computer interaction, mixed reality, and accessibility.'
const shareImage = 'https://yuxinz.vercel.app/card.png'

const Main = ({ children, router }) => {
  return (
    <Box as="main" pb={8}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <meta name="author" content={siteName} />
        <link rel="apple-touch-icon" href="apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={shareImage} />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:title" content={pageTitle} key="og:title" />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={shareImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <title>{pageTitle}</title>
      </Head>

      <NavBar path={router.asPath} />

      
      <Container maxW="container.md" pt={14}>
        {/*
        <LazyVoxelDog />
        */}

        {children}

        <Footer />
      </Container>
      
    </Box>
  )
}

export default Main
