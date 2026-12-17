const { faker } = require('@faker-js/faker');

function uniqueId(prefix = 'qa') {
  return `${prefix}_${Date.now()}_${faker.string.alphanumeric(6).toLowerCase()}`;
}

function generateUser() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const tag = faker.string.alphanumeric(5).toLowerCase();
  const email = faker.internet.email({
    firstName: `${firstName}.${tag}`,
    lastName,
  });

  return {
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`,
    email,
    password: `test.${firstName.toLowerCase()}.${lastName.toLowerCase()}.${faker.string.alpha(6)}@123`,
    company: faker.company.name(),
    address1: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    zipcode: faker.location.zipCode('#####'),
    mobile_number: faker.string.numeric(10),
    month: faker.date.month(),
    day: faker.number.int({ min: 1, max: 28 }).toString(),
    year: faker.number.int({ min: 1970, max: 2000 }).toString(),
  };
}

module.exports = { generateUser, uniqueId };
