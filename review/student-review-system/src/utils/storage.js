const USERS_KEY = "srs_users";
const CURRENT_USER_KEY = "srs_current_user";
const REVIEWS_KEY = "srs_reviews";

export const SUBJECTS = ["GIS", "IOT", "CD", "CN", "MAA", "FSP", "ED"];

export function readUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser() {
  const raw = localStorage.getItem(CURRENT_USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function setCurrentUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function readReviews() {
  const raw = localStorage.getItem(REVIEWS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function writeReviews(reviews) {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
}

export function calculateStats(reviews) {
  if (reviews.length === 0)
    return { averageRating: 0, mostReviewedSubject: "N/A" };
  const averageRating = (
    reviews.reduce((acc, r) => acc + Number(r.rating), 0) / reviews.length
  ).toFixed(2);
  const subjectCounts = reviews.reduce((acc, r) => {
    acc[r.subject] = (acc[r.subject] || 0) + 1;
    return acc;
  }, {});
  let mostReviewedSubject = "N/A";
  let max = 0;
  Object.entries(subjectCounts).forEach(([subj, count]) => {
    if (count > max) {
      max = count;
      mostReviewedSubject = subj;
    }
  });
  return { averageRating, mostReviewedSubject };
}
