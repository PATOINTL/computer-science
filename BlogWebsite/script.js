

  function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
  }
  
  window.onload = function () {
    if (localStorage.getItem('darkMode') === 'true') {
      document.body.classList.add('dark-mode');
    }
  
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    const blogContainer = document.getElementById('blog-container');
    const loginLink = document.getElementById('loginLink');
  
    if (isLoggedIn) {
      loginLink.textContent = "Logout";
      loginLink.onclick = () => {
        localStorage.removeItem('isLoggedIn');
        alert('Logged out successfully!');
        window.location.reload();
      };
    }
  
    if (posts.length === 0) {
      blogContainer.innerHTML = "<p style='text-align:center;'>No posts yet. Go to <a href='create.html'>Create Post</a>.</p>";
    } else {
      posts.reverse().forEach(post => {
        const postElement = document.createElement('div');
        postElement.classList.add('blog-post');
        postElement.innerHTML = `
          <img src="${post.image}" alt="${post.title}">
          <div class="blog-post-content">
            <h3>${post.title}</h3>
            <p>${post.description}</p>
            <a href="post.html?id=${post.id}" class="read-more">Read More →</a>
            ${isLoggedIn ? `
              <div class="admin-actions">
                <button onclick="editPost(${post.id})">✏️ Edit</button>
                <button onclick="deletePost(${post.id})">🗑️ Delete</button>
              </div>` : ''}
          </div>
        `;
        blogContainer.appendChild(postElement);
      });
    }
  };
  
  function editPost(id) {
    window.location.href = `create.html?edit=${id}`;
  }
  
  function deletePost(id) {
    if (confirm('Are you sure you want to delete this post?')) {
      const posts = JSON.parse(localStorage.getItem('posts')) || [];
      const updated = posts.filter(p => p.id != id);
      localStorage.setItem('posts', JSON.stringify(updated));
      alert('Post deleted!');
      window.location.reload();
    }
  }
  