/** Customer Account API (2026-10) operations. Variables are always passed separately. */

const ADDRESS = `id firstName lastName company address1 address2 city zoneCode countryCode zip phoneNumber formatted(withName: true, withCompany: true)`
const MONEY = `amount currencyCode`

export const PROFILE_QUERY = `query Profile {
  customer { firstName lastName displayName emailAddress { emailAddress } }
}`

export const ADDRESSES_QUERY = `query Addresses {
  customer { defaultAddress { id } addresses(first: 50) { nodes { ${ADDRESS} } } }
}`

export const ORDERS_QUERY = `query Orders($first: Int!, $after: String) {
  customer {
    orders(first: $first, after: $after, sortKey: PROCESSED_AT, reverse: true) {
      pageInfo { hasNextPage endCursor }
      nodes {
        id name processedAt financialStatus fulfillmentStatus cancelledAt
        totalPrice { ${MONEY} }
        lineItems(first: 50) { nodes { quantity image { url altText } } }
      }
    }
  }
}`

export const ORDER_QUERY = `query Order($id: ID!) {
  order(id: $id) {
    id name processedAt financialStatus fulfillmentStatus cancelledAt
    totalPrice { ${MONEY} } subtotal { ${MONEY} } totalShipping { ${MONEY} }
    totalTax { ${MONEY} } totalRefunded { ${MONEY} }
    shippingAddress { formatted(withName: true) }
    lineItems(first: 100) {
      nodes { title variantTitle quantity image { url altText } totalPrice { ${MONEY} } }
    }
    fulfillments(first: 20) {
      nodes {
        status latestShipmentStatus createdAt estimatedDeliveryAt
        trackingInformation { company number url }
      }
    }
  }
}`

const USER_ERRORS = `userErrors { field message }`

export const PROFILE_UPDATE = `mutation ProfileUpdate($input: CustomerUpdateInput!) {
  customerUpdate(input: $input) { customer { id } ${USER_ERRORS} }
}`

export const ADDRESS_CREATE = `mutation AddressCreate($address: CustomerAddressInput!, $defaultAddress: Boolean) {
  customerAddressCreate(address: $address, defaultAddress: $defaultAddress) { customerAddress { id } ${USER_ERRORS} }
}`

export const ADDRESS_UPDATE = `mutation AddressUpdate($addressId: ID!, $address: CustomerAddressInput!, $defaultAddress: Boolean) {
  customerAddressUpdate(addressId: $addressId, address: $address, defaultAddress: $defaultAddress) {
    customerAddress { id } ${USER_ERRORS}
  }
}`

export const ADDRESS_DELETE = `mutation AddressDelete($addressId: ID!) {
  customerAddressDelete(addressId: $addressId) { deletedAddressId ${USER_ERRORS} }
}`
