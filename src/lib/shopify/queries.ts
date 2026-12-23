import "server-only"

/** Storefront API GraphQL documents. Only fields the UI actually uses. */

const IMAGE = `url altText width height`

const CARD = `
  id handle title availableForSale
  featuredImage { ${IMAGE} }
  priceRange { minVariantPrice { amount currencyCode } }
  variantIds: variants(first: 2) { edges { node { id } } }
`

const PAGE = `pageInfo { hasNextPage endCursor } edges { node { ${CARD} } }`

export const PRODUCTS_QUERY = `
  query Products($first: Int!, $after: String, $query: String) {
    products(first: $first, after: $after, query: $query, sortKey: RELEVANCE) { ${PAGE} }
  }
`

export const ALL_PRODUCTS_QUERY = `
  query AllProducts($first: Int!, $after: String) {
    products(first: $first, after: $after, sortKey: BEST_SELLING) { ${PAGE} }
  }
`

export const COLLECTION_PRODUCTS_QUERY = `
  query CollectionProducts($handle: String!, $first: Int!, $after: String) {
    collection(handle: $handle) {
      products(first: $first, after: $after, sortKey: COLLECTION_DEFAULT) { ${PAGE} }
    }
  }
`

export const COLLECTIONS_QUERY = `
  query Collections {
    collections(first: 20, sortKey: TITLE) { edges { node { handle title } } }
  }
`

export const PRODUCT_QUERY = `
  query Product($handle: String!) {
    product(handle: $handle) {
      ${CARD}
      description
      images(first: 12) { edges { node { ${IMAGE} } } }
      options { name optionValues { name } }
      variants(first: 100) {
        edges { node {
          id title availableForSale
          price { amount currencyCode }
          compareAtPrice { amount currencyCode }
          selectedOptions { name value }
          image { ${IMAGE} }
        } }
      }
    }
  }
`

export const RECOMMENDATIONS_QUERY = `
  query Recommendations($handle: String!) {
    productRecommendations(productHandle: $handle) { ${CARD} }
  }
`

const CART = `
  id checkoutUrl totalQuantity
  cost { subtotalAmount { amount currencyCode } }
  lines(first: 100) { edges { node {
    id quantity
    cost { totalAmount { amount currencyCode } amountPerQuantity { amount currencyCode } }
    merchandise { ... on ProductVariant {
      id title image { ${IMAGE} }
      product { handle title featuredImage { ${IMAGE} } }
    } }
  } } }
`

const ERRORS = `userErrors { field message }`

export const CART_QUERY = `query Cart($id: ID!) { cart(id: $id) { ${CART} } }`

export const CART_CREATE = `
  mutation CartCreate($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) { cart { ${CART} } ${ERRORS} }
  }
`

export const CART_ADD = `
  mutation CartAdd($id: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $id, lines: $lines) { cart { ${CART} } ${ERRORS} }
  }
`

export const CART_UPDATE = `
  mutation CartUpdate($id: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $id, lines: $lines) { cart { ${CART} } ${ERRORS} }
  }
`

export const CART_REMOVE = `
  mutation CartRemove($id: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $id, lineIds: $lineIds) { cart { ${CART} } ${ERRORS} }
  }
`
