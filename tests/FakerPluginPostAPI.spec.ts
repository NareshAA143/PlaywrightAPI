import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker'; // for creating random data
import { DateTime } from 'luxon'; // for date formatting

test('Create POST API request with dynamic faker data', async ({ request }) => {
  // Generate dynamic test data
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const totalPrice = faker.number.int({ min: 500, max: 5000 });
  const depositPaid = true;
  const additionalNeeds = 'super bowls';

  const checkInDate = DateTime.now().toFormat('yyyy-MM-dd');
  const checkOutDate = DateTime.now().plus({ days: 5 }).toFormat('yyyy-MM-dd');

  const postData = {
    firstname: firstName,
    lastname: lastName,
    totalprice: totalPrice,
    depositpaid: depositPaid,
    bookingdates: {
      checkin: checkInDate,
      checkout: checkOutDate
    },
    additionalneeds: additionalNeeds
  };

  // Make POST request
  const postAPIResponse = await request.post('/booking', { data: postData });

  // Status code validations
  expect(postAPIResponse.ok()).toBeTruthy();
  expect(postAPIResponse.status()).toBe(200);

  // Response body
  const responseBody = await postAPIResponse.json();
  console.log(responseBody);

  // Validate booking body
  expect(responseBody).toHaveProperty('bookingid');
  expect(responseBody.booking.firstname).toBe(firstName);
  expect(responseBody.booking.lastname).toBe(lastName);
  expect(responseBody.booking.totalprice).toBe(totalPrice);
  expect(responseBody.booking.depositpaid).toBe(depositPaid);

  // Validate nested booking dates
  expect(responseBody.booking.bookingdates.checkin).toBe(checkInDate);
  expect(responseBody.booking.bookingdates.checkout).toBe(checkOutDate);

  expect(responseBody.booking.additionalneeds).toBe(additionalNeeds);
});
