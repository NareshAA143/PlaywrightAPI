import { test, expect } from '@playwright/test';
import bookingAPIRequestBody from '../test-date/post_dynamic_request_body.json';
import { stringFormat } from '../utils/common';

test('Create POST API request with dynamic Runtime JSON data', async ({ request }) => {

  const dynamicRequestBody = stringFormat(JSON.stringify(bookingAPIRequestBody), "testers talk cypress", "testers talk javascript", "grape");
  // Make POST request
  const postAPIResponse = await request.post('/booking', { data: JSON.parse(dynamicRequestBody) });

  // Status code validations
  expect(postAPIResponse.ok()).toBeTruthy();
  expect(postAPIResponse.status()).toBe(200);

  // Response body
  const postAPIresponseBody = await postAPIResponse.json();
  console.log(postAPIresponseBody);
  //store booking id
  const bId = postAPIresponseBody.bookingid;

  // Validate booking body
  expect(postAPIresponseBody).toHaveProperty('bookingid');
  expect(postAPIresponseBody.booking).toHaveProperty("firstname", "testers talk cypress");
  expect(postAPIresponseBody.booking).toHaveProperty("lastname", "testers talk javascript");
  expect(postAPIresponseBody.booking).toHaveProperty("additionalneeds", "grape");

  console.log("============================")
  // GET API call
  const getAPIResponse = await request.get(`/booking/${bId}`);

  // Validate status code
  expect(getAPIResponse.ok()).toBeTruthy();
  expect(getAPIResponse.status()).toBe(200);

  // GET response body
  const getAPIResponseBody = await getAPIResponse.json();
  console.log(getAPIResponseBody);

  // Validate GET data
  expect(getAPIResponseBody.firstname).toBe("testers talk cypress");
  expect(getAPIResponseBody.lastname).toBe("testers talk javascript");
  expect(getAPIResponseBody.additionalneeds).toBe("grape");

});
