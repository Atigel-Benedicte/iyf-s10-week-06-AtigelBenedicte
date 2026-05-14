 // ============================================================
// WEEK 6: Asynchronous JavaScript — All Exercises
// Lessons 11 & 12
// ============================================================

// ============================================================
// LESSON 11: Callbacks, Promises & Async/Await
// ============================================================

// — Task 11.1: Understanding Async —
console.log("=== TASK 11.1: Sync vs Async ===");

console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
setTimeout(() => console.log("D"), 100);
console.log("E");
// Output order: A, C, E, B, D

// Callback pattern
function fetchData(callback) {
setTimeout(() => {
const data = { name: "Hope", age: 30 };
callback(data);
}, 1000);
}
fetchData(data => console.log("Callback data:", data));

// loadUser simulation
function loadUser(userId, callback) {
setTimeout(() => {
if (userId > 0) {
callback(null, { id: userId, name: "User_" + userId, email: `user${userId}@example.com` });
} else {
callback("Invalid user ID", null);
}
}, 1500);
}
loadUser(1, (err, user) => {
if (err) console.error("Error:", err);
else console.log("Loaded user:", user);
});

// — Task 11.2: Callback Hell & Promises —
console.log("\n=== TASK 11.2: Callback Hell → Promises ===");

// Promise versions of the three functions
function getUserData(userId) {
return new Promise((resolve, reject) => {
setTimeout(() => {
if (userId > 0) resolve({ id: userId, name: "Hope" });
else reject("Invalid user ID");
}, 500);
});
}

function getUserPosts(userId) {
return new Promise((resolve) => {
setTimeout(() => {
resolve([
{ id: 1, title: "Post 1" },
{ id: 2, title: "Post 2" }
]);
}, 500);
});
}

function getPostComments(postId) {
return new Promise((resolve) => {
setTimeout(() => {
resolve([
{ id: 1, text: "Great post!" },
{ id: 2, text: "Thanks for sharing" }
]);
}, 500);
});
}

// Basic promise usage
const myPromise = new Promise((resolve, reject) => {
setTimeout(() => resolve("It worked!"), 500);
});
myPromise
.then(result => console.log("Promise resolved:", result))
.catch(err => console.error("Promise rejected:", err));

// — Task 11.3: Promise Chaining —
console.log("\n=== TASK 11.3: Promise Chaining ===");

// Chain
getUserData(1)
.then(user => { console.log("User:", user); return getUserPosts(user.id); })
.then(posts => { console.log("Posts:", posts); return getPostComments(posts[0].id); })
.then(comments => console.log("Comments:", comments))
.catch(err => console.error("Chain error:", err));

// Promise.all — parallel
Promise.all([getUserData(1), getUserData(2), getUserData(3)])
.then(users => console.log("All users (Promise.all):", users))
.catch(err => console.error("Promise.all error:", err));

// Promise.race
const fast = new Promise(resolve => setTimeout(() => resolve("Fast!"), 100));
const slow = new Promise(resolve => setTimeout(() => resolve("Slow!"), 500));
Promise.race([fast, slow]).then(winner => console.log("Race winner:", winner));

// Promise.allSettled — daily challenge 5
Promise.allSettled([
fetch("https://jsonplaceholder.typicode.com/users/1").then(r => r.json()),
fetch("https://jsonplaceholder.typicode.com/posts/1").then(r => r.json()),
fetch("https://jsonplaceholder.typicode.com/todos/1").then(r => r.json()),
]).then(results => {
results.forEach((result, i) => {
if (result.status === "fulfilled") {
console.log(`Fetch ${i + 1} fulfilled:`, result.value.id ?? result.value.userId);
} else {
console.log(`Fetch ${i + 1} rejected:`, result.reason);
}
});
});

// — Task 11.4: Async/Await —
console.log("\n=== TASK 11.4: Async/Await ===");

async function getDataWithAsync() {
const user = await getUserData(1);
const posts = await getUserPosts(user.id);
const comments = await getPostComments(posts[0].id);
return comments;
}
getDataWithAsync().then(comments => console.log(“Async/await comments:”, comments));

async function fetchUserData(userId) {
try {
const user = await getUserData(userId);
const posts = await getUserPosts(user.id);
return { user, posts };
} catch (error) {
console.error("Failed:", error);
throw error;
}
}
fetchUserData(1).then(result => console.log("fetchUserData result:", result.user.name));

async function getAllUsersParallel() {
const [u1, u2, u3] = await Promise.all([getUserData(1), getUserData(2), getUserData(3)]);
return [u1, u2, u3];
}
getAllUsersParallel().then(users => console.log("Parallel users:", users.map(u => u.name)));

// ============================================================
// LESSON 12: Working with APIs
// ============================================================

// — Task 12.1: Fetch API Basics —
console.log("\n=== TASK 12.1: Fetch API ===");

// Fetch single user
fetch("https://jsonplaceholder.typicode.com/users/1")
.then(response => {
console.log("Status:", response.status, "OK:", response.ok);
return response.json();
})
.then(data => console.log("Fetched user:", data.name, "|", data.email))
.catch(err => console.error("Fetch error:", err));

// Fetch with async/await
async function getUser(id) {
try {
const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
return await response.json();
} catch (error) {
console.error("getUser failed:", error.message);
}
}
getUser(2).then(user => console.log("getUser(2):", user?.name));

// Fetch all users
async function getAllUsers() {
const response = await fetch("https://jsonplaceholder.typicode.com/users");
const users = await response.json();
console.log("All users count:", users.length);
return users;
}
getAllUsers();

// Fetch posts for user 1
async function getUserPostsAPI(userId) {
const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`);
const posts = await response.json();
console.log(`User ${userId} posts count:`, posts.length);
return posts;
}
getUserPostsAPI(1);

// — Task 12.3: POST Requests —
console.log("\n=== TASK 12.3: POST Requests ===");

async function createPost(title, body, userId) {
const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ title, body, userId })
});
if (!response.ok) throw new Error("Failed to create post");
return response.json();
}
createPost("My First Post", "This is the content.", 1)
.then(post => console.log("Created post:", post))
.catch(err => console.error(err));

// ============================================================
// DAILY CHALLENGES
// ============================================================

// Day 1: delay()
function delay(ms) {
return new Promise(resolve => setTimeout(resolve, ms));
}
async function testDelay() {
console.log("\n— Day 1: delay() —");
console.log("Waiting 1 second...");
await delay(1000);
console.log("Done waiting!");
}
testDelay();

// Day 2: Promise chain timing
async function timedChain() {
console.log("\n— Day 2: Timed Promise Chain —");
const start = Date.now();
const p1 = () => new Promise(r => setTimeout(() => r("Step 1"), Math.random() * 500 + 200));
const p2 = () => new Promise(r => setTimeout(() => r("Step 2"), Math.random() * 500 + 200));
const p3 = () => new Promise(r => setTimeout(() => r("Step 3"), Math.random() * 500 + 200));
const r1 = await p1();
const r2 = await p2();
const r3 = await p3();
console.log(r1, r2, r3, `— Total: ${Date.now() - start}ms`);
}
timedChain();

// Day 3: Error handling with default fallback
async function fetchUserWithFallback(userId) {
console.log("\n— Day 3: Fallback on 404 —");
try {
const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
if (response.status === 404) {
console.log("User not found, returning default");
return { id: 0, name: "Guest User", email: "guest@example.com" };
}
return await response.json();
} catch (error) {
return { id: 0, name: "Guest User", email: "guest@example.com" };
}
}
fetchUserWithFallback(9999).then(u => console.log("Fallback user:", u.name));
fetchUserWithFallback(1).then(u => console.log("Real user:", u.name));

// Day 4: Rewrite callback hell with async/await (done above in Task 11.4)
console.log("\n— Day 4: Async/Await rewrite is in Task 11.4 above —");

// Day 5: Parallel fetches with allSettled (done above in Task 11.3)
console.log("\n— Day 5: Promise.allSettled is in Task 11.3 above —");