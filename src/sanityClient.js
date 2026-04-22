import sanityClient from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = sanityClient({
  projectId: 't0epcjdl',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2026-04-22'
})

const builder = imageUrlBuilder(client)

export function urlFor(source) {
  return builder.image(source)
}

