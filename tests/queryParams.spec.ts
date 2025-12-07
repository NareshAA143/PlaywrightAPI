import { test, expect } from '@playwright/test';
import bookingAPIRequestBody from '../test-date/post_dynamic_request_body.json';
import { stringFormat } from '../utils/common';
import bookinAPIRequestBody from '../test-date/post_dynamic_request_body.json';

test('Create POST API request with dynamic Runtime JSON data', async ({ request }) => {

  // Make POST request
  const dynamicRequestBody = stringFormat(JSON.stringify(bookingAPIRequestBody), "testers talk cypress", "testers talk javascript", "grape");

  //create POST API request
  const postAPIResponse = await request.post('/booking', { data: JSON.parse(dynamicRequestBody) });

  // Status code validations
  expect(postAPIResponse.ok()).toBeTruthy();
  expect(postAPIResponse.status()).toBe(200);

  // Response body
  const postAPIResponseBody = await postAPIResponse.json();
  console.log(postAPIResponseBody);

  //store booking id
  const bId = postAPIResponseBody.bookingid;

  //validate JSON API response
  expect(postAPIResponseBody.booking).toHaveProperty("firstname", "testers talk cypress");
  expect(postAPIResponseBody.booking).toHaveProperty("lastname", "testers talk javascript");

  //validate nested JSON objects
  expect(postAPIResponseBody.booking.bookingdates).toHaveProperty("checkin", "2018-01-01");
  expect(postAPIResponseBody.booking.bookingdates).toHaveProperty("checkout", "2019-01-01");

  console.log("============================")


  // GET API call where firstname and lastname are query params
  /* “Get ONLY the bookings where firstname = testers talk cypress
  AND lastname = testers talk javascript.” */
  const getAPIResponse = await request.get(`/booking/`, {
    params: {
      "firstname": "testers talk cypress",
      "lastname": "testers talk javascript"
    }
  });

  // Validate status code
  expect(getAPIResponse.ok()).toBeTruthy();
  expect(getAPIResponse.status()).toBe(200);

  // GET response body
  const getAPIResponseBody = await getAPIResponse.json();
  console.log(getAPIResponseBody);


});
