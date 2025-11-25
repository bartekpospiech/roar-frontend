import z from 'zod'
import { Collection } from '@msw/data'
import { faker } from '@faker-js/faker'

const KEYHOLDER_COUNT = 1000

const status = z.enum(['ACTIVE', 'DEACTIVATED', 'MARKED_AS_DELETED'])
const type = z.enum(['EMPLOYEE', 'VISITOR'])

const schema = z.object({
  uuid: z.uuid(),
  identifier: z.string().min(0).max(256),
  firstName: z.string().min(1).max(49),
  surname: z.string().min(1).max(49),
  company: z.string().min(0).max(100),
  department: z.string().min(0).max(100),
  location: z.string().min(0).max(100),
  address: z.object({
    street: z.string().min(0).max(100).optional(),
    zipCode: z.string().min(0).max(100).optional(),
    city: z.string().min(0).max(100).optional(),
  }),
  phone: z.string().min(0).max(100),
  mobilePhone: z.string().min(0).max(100),
  email: z.email().min(0).max(100),
  status,
  type,
  lastRemoteUpdateDateTime: z.iso.datetime(),
})

export const keyHolderResult = new Collection({
  schema,
})

await keyHolderResult.createMany(KEYHOLDER_COUNT, () => ({
  uuid: faker.string.uuid(),
  identifier: faker.string.alphanumeric(10),
  firstName: faker.person.firstName(),
  surname: faker.person.lastName(),
  company: faker.company.name(),
  department: faker.commerce.department(),
  location: faker.location.cardinalDirection(),
  address: {
    street: faker.location.street(),
    zipCode: faker.location.zipCode(),
    city: faker.location.city(),
  },
  phone: faker.phone.number(),
  mobilePhone: faker.phone.number(),
  email: faker.internet.email(),
  status: faker.helpers.enumValue(status.enum),
  type: faker.helpers.enumValue(type.enum),
  lastRemoteUpdateDateTime: faker.date.anytime().toISOString(),
}))
