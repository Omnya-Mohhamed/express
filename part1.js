/*
1. What is the Node.js Event Loop?
It is the mechanism that lets Node.js run non-blocking, asynchronous tasks on a single thread by checking for finished background tasks and running their callbacks whenever the Call Stack is empty.

2. What is Libuv and What Role Does It Play in Node.js?
Libuv is a C library used by Node.js to handle asynchronous operations. It runs the Event Loop, manages the Thread Pool for heavy tasks (like file system operations), and handles cross-platform OS networking.

3. How Does Node.js Handle Asynchronous Operations Under the Hood?
Node.js runs synchronous code on the main thread. When it hits an async task (like fs.readFile), it sends it to Libuv in the background and keeps running other code. When the task finishes, its callback goes to the Event Queue, and the Event Loop pushes it to the Call Stack once it is empty.

4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
- Call Stack: Runs synchronous code one function at a time (LIFO).
- Event Queue: Holds callbacks from finished async tasks waiting to run (FIFO).
- Event Loop: Moves callbacks from the Event Queue to the Call Stack when the stack is empty.

5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?
- Thread Pool: A set of 4 background threads (managed by Libuv) that handle heavy tasks like fs, crypto, and DNS so the main thread stays unblocked.
- Set size: Change UV_THREADPOOL_SIZE before starting the app (e.g., process.env.UV_THREADPOOL_SIZE = 8; at the top of your file, or UV_THREADPOOL_SIZE=8 node index.js in the terminal).

6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?
- Blocking (Synchronous): Stops the main thread until the task finishes (e.g., fs.readFileSync).
- Non-Blocking (Asynchronous): Sends the task to the background so the main thread keeps running other code, then runs a callback when done (e.g., fs.readFile).
*/