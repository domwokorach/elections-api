import { fetchResultData } from '../fakeAPI'; // Let's imagine this is an external service that we are calling via https

async function fetchResults() {
  const results = await fetchResultData();

  return results;
}

export default fetchResults;
