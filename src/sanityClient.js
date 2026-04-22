import sanityClient from '@sanity/client'

export const client = sanityClient({
  projectId: 't0epcjdl',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2026-04-22'
})

