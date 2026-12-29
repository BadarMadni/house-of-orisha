import "server-only"
import { assertNoUserErrors, customerFetch } from "./client"
import {
  toAddress,
  toOrderDetail,
  toOrderSummary,
  toProfile,
  type RawOrder,
  type RawOrderDetail,
  type RawProfile,
} from "./normalize"
import * as Q from "./queries"
import type { Address, AddressInput, OrderDetail, OrderPage, Profile } from "./types"
import { ORDERS_PAGE_SIZE } from "./validate"

/**
 * Customer data services. Every call uses the signed-in customer's own
 * token, so Shopify only ever returns that customer's data.
 */

type UserErrors = { userErrors: { message: string }[] }

export async function getProfile(token: string): Promise<Profile> {
  const d = await customerFetch<{ customer: RawProfile }>(token, Q.PROFILE_QUERY)
  return toProfile(d.customer)
}

export async function updateProfile(token: string, input: { firstName: string; lastName: string }) {
  const d = await customerFetch<{ customerUpdate: UserErrors }>(token, Q.PROFILE_UPDATE, { input })
  assertNoUserErrors(d.customerUpdate.userErrors)
  return getProfile(token)
}

export async function getAddresses(token: string): Promise<Address[]> {
  type Raw = {
    customer: { defaultAddress: { id: string } | null; addresses: { nodes: Parameters<typeof toAddress>[0][] } }
  }
  const d = await customerFetch<Raw>(token, Q.ADDRESSES_QUERY)
  const defaultId = d.customer.defaultAddress?.id ?? null
  return d.customer.addresses.nodes
    .map((a) => toAddress(a, defaultId))
    .sort((a, b) => Number(b.isDefault) - Number(a.isDefault))
}

function toShopifyAddress(input: AddressInput) {
  const address: Partial<AddressInput> = { ...input }
  delete address.isDefault // a separate mutation argument, not part of the address
  return { ...address, phoneNumber: input.phoneNumber || null } // "" is not a valid phone
}

export async function createAddress(token: string, input: AddressInput) {
  const d = await customerFetch<{ customerAddressCreate: UserErrors }>(token, Q.ADDRESS_CREATE, {
    address: toShopifyAddress(input),
    defaultAddress: input.isDefault,
  })
  assertNoUserErrors(d.customerAddressCreate.userErrors)
  return getAddresses(token)
}

export async function updateAddress(token: string, addressId: string, input: AddressInput) {
  const d = await customerFetch<{ customerAddressUpdate: UserErrors }>(token, Q.ADDRESS_UPDATE, {
    addressId,
    address: toShopifyAddress(input),
    defaultAddress: input.isDefault || undefined, // never un-set the default by omission
  })
  assertNoUserErrors(d.customerAddressUpdate.userErrors)
  return getAddresses(token)
}

export async function deleteAddress(token: string, addressId: string) {
  const d = await customerFetch<{ customerAddressDelete: UserErrors }>(token, Q.ADDRESS_DELETE, { addressId })
  assertNoUserErrors(d.customerAddressDelete.userErrors)
  return getAddresses(token)
}

export async function getOrders(token: string, after: string | null): Promise<OrderPage> {
  type Raw = {
    customer: { orders: { nodes: RawOrder[]; pageInfo: { hasNextPage: boolean; endCursor: string | null } } }
  }
  const d = await customerFetch<Raw>(token, Q.ORDERS_QUERY, { first: ORDERS_PAGE_SIZE, after })
  const { nodes, pageInfo } = d.customer.orders
  return { orders: nodes.map(toOrderSummary), hasNextPage: pageInfo.hasNextPage, endCursor: pageInfo.endCursor }
}

export async function getOrder(token: string, orderId: string): Promise<OrderDetail | null> {
  const d = await customerFetch<{ order: RawOrderDetail | null }>(token, Q.ORDER_QUERY, {
    id: `gid://shopify/Order/${orderId}`,
  })
  return d.order ? toOrderDetail(d.order) : null
}
