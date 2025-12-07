import { test, expect } from '@playwright/test';
import bookingAPIRequestBody from '../test-date/post_request_body.json';

test('Create POST api request using static JSON file', async ({ request }) => {

  const postAPIResponse = await request.post('/booking', {
    data: bookingAPIRequestBody

  });

  // Status code validations
  expect(postAPIResponse.ok()).toBeTruthy();
  expect(postAPIResponse.status()).toBe(200);

  // Response body
  const postAPIResponseBody = await postAPIResponse.json();
  console.log(postAPIResponseBody);

  // Validate booking body
  expect(postAPIResponseBody).toHaveProperty("bookingid");
  expect(postAPIResponseBody.booking.firstname).toBe("Naresh");
  expect(postAPIResponseBody.booking.lastname).toBe("Bhukya");
  expect(postAPIResponseBody.booking.totalprice).toBe(1000);
  expect(postAPIResponseBody.booking.depositpaid).toBe(true);

  //Validate nested JSON objects
  expect(postAPIResponseBody.booking.bookingdates.checkin).toBe("2018-01-01");
  expect(postAPIResponseBody.booking.bookingdates.checkout).toBe("2019-01-01");

  expect(postAPIResponseBody.booking.additionalneeds).toBe("super bowls");
});
