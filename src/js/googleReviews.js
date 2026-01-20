// Section 4 Google Reviews Separate File Start
const apiKey = 'AIzaSyCvaW0Qgh4r2v1IlrcK08IeamvCtReux8U';
const placeId = 'ChIJBVv4jEpfdkgRY9tKdnaEeGI';

function fetchReviews() {
  const url = `https://maps.googleapis.com/maps/api/place/details/json?placeid=${placeId}&key=${apiKey}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const reviews = data.result.reviews;

      const reviewsContainer = document.getElementById('reviews-container');

      reviews.forEach(review => {
        const reviewDiv = document.createElement('div');
        reviewDiv.innerHTML = `
          <h3>${review.author_name}</h3>
          <p>${review.text}</p>
          <p>Rating: ${review.rating}</p>
        `;
        reviewsContainer.appendChild(reviewDiv);
      });
    })
    .catch(error => {
      console.error('Error fetching reviews:', error);
    });
}

fetchReviews();
// Section 4 Google Reviews Separate File End