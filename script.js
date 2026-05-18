const API_BASE = "https://jsonplaceholder.typicode.com";

// ────────────────────────────────────────────────
// ── TODO 1 ──────────────────────────────────────
document.querySelector("#warmup-btn").addEventListener("click", () => {
    fetch(API_BASE + "/users")
        .then(response => response.json())
        .then(users => {
            let cards = "";

            users.forEach(user => {
                cards += `
          <div class="card">
            <div class="name">${user.name}</div>
            <div class="detail">${user.email}</div>
          </div>
        `;
            });

            document.querySelector("#warmup-grid").innerHTML = cards;
        });
});

// ────────────────────────────────────────────────
// ── TODO 2–5 ───────────────────────────────────
document.querySelector("#async-btn").addEventListener("click", loadUsers);

async function loadUsers() {
    try {
        document.querySelector("#async-status").textContent = "Loading...";
        document.querySelector("#async-status").className = "status loading";
        document.querySelector("#async-grid").innerHTML = "";

        const response = await fetch(API_BASE + "/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        let cards = "";

        users.forEach(user => {
            cards += `
        <div class="card">
          <div class="name">${user.name}</div>
          <div class="detail">${user.email}</div>
        </div>
      `;
        });

        document.querySelector("#async-grid").innerHTML = cards;

        document.querySelector("#async-status").textContent =
            `Loaded ${users.length} users`;

        document.querySelector("#async-status").className = "status success";

    } catch (error) {
        document.querySelector("#async-status").textContent =
            "Error: " + error.message;

        document.querySelector("#async-status").className = "status error";
    }
}

// Error test button
document.querySelector("#error-test-btn").addEventListener("click", async () => {
    try {
        document.querySelector("#async-status").textContent = "Loading...";
        document.querySelector("#async-status").className = "status loading";
        document.querySelector("#async-grid").innerHTML = "";

        const response = await fetch(API_BASE + "/BADURL");

        if (!response.ok) {
            throw new Error("Bad request");
        }

        const users = await response.json();

        let cards = "";

        users.forEach(user => {
            cards += `
        <div class="card">
          <div class="name">${user.name}</div>
          <div class="detail">${user.email}</div>
        </div>
      `;
        });

        document.querySelector("#async-grid").innerHTML = cards;

    } catch (error) {
        document.querySelector("#async-status").textContent =
            "Error: " + error.message;

        document.querySelector("#async-status").className = "status error";
    }
});

// ────────────────────────────────────────────────
// ── TODO 6–11 ──────────────────────────────────
document.querySelector("#post-btn").addEventListener("click", async () => {

    document.querySelector("#post-btn").disabled = true;

    const title = document.querySelector("#post-title").value;
    const body = document.querySelector("#post-body").value;

    const postData = {
        title: title,
        body: body,
        userId: 1
    };

    try {
        document.querySelector("#post-status").textContent = "Sending...";
        document.querySelector("#post-status").className = "status loading";

        const response = await fetch(API_BASE + "/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(postData)
        });

        if (!response.ok) {
            throw new Error("Failed to create post");
        }

        const data = await response.json();

        const display = document.querySelector("#post-response");

        display.textContent = JSON.stringify(data, null, 2);
        display.classList.add("visible");

        document.querySelector("#post-status").textContent =
            "Post created! ID: " + data.id;

        document.querySelector("#post-status").className = "status success";

        // Clear inputs
        document.querySelector("#post-title").value = "";
        document.querySelector("#post-body").value = "";

        document.querySelector("#post-btn").disabled = false;

    } catch (error) {
        document.querySelector("#post-status").textContent =
            "Error: " + error.message;

        document.querySelector("#post-status").className = "status error";

        document.querySelector("#post-btn").disabled = false;
    }
});

// Clear button
document.querySelector("#clear-btn").addEventListener("click", () => {
    document.querySelector("#post-title").value = "";
    document.querySelector("#post-body").value = "";

    document.querySelector("#post-response").textContent = "";
    document.querySelector("#post-response").classList.remove("visible");

    document.querySelector("#post-status").textContent = "";
});
