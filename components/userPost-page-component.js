import { renderHeaderComponent } from "./header-component.js";
import { posts, goToPage, user } from "../index.js";
import { formatDistanceToNow } from "https://cdn.jsdelivr.net/npm/date-fns@2.29.3/esm/index.js";
import { likeListener } from "./likeListener-page-component.js";
export function renderUserPost({ appEl }) {
  // Определяем пользователя страницы
  const pageUser = posts[0]?.user; // Берём пользователя из первого поста

  // Формируем HTML
  const appHtml = `
    <div class="page-container">
      <div class="header-container"></div>
      
      <!-- Шапка пользователя -->
      ${
        pageUser
          ? `
        <div class="posts-user-header">
          <img src="${pageUser.imageUrl}" class="posts-user-header__user-image">
          <p class="posts-user-header__user-name">${pageUser.name}</p>
        </div>
      `
          : ""
      }
      
      <!-- Список постов -->
      <ul class="posts">
        ${
          posts.length === 0
            ? '<p class="no-posts">У пользователя пока нет постов</p>'
            : posts
                .map(
                  (post) => `
            <li class="post">
              <!-- Заголовок поста БЕЗ клика -->
              <div class="post-header">
                <img src="${
                  post.user.imageUrl
                }" class="post-header__user-image">
                <p class="post-header__user-name">${post.user.name}</p>
              </div>
              
              <!-- Остальное как в обычном посте -->
              <div class="post-image-container">
                <img class="post-image" src="${post.imageUrl}">
              </div>
              
              <div class="post-likes">
                <button data-post-id="${post.id}" class="like-button">
                  <img src="./assets/images/like-${
                    post.isLiked ? "active" : "not-active"
                  }.svg">
                </button>
                <p class="post-likes-text">
                  Нравится: <strong>${post.likes.length}</strong>
                </p>
              </div>
              
              <p class="post-text">
                <span class="user-name">${post.user.name}</span>
                ${post.description}
              </p>
              
              <p class="post-date">
                ${formatDistanceToNow(new Date(post.createdAt), {
                  addSuffix: true,
                })}
              </p>
            </li>
          `
                )
                .join("")
        }
      </ul>
    </div>`;
  appEl.innerHTML = appHtml;

  // Рендерим заголовок
  renderHeaderComponent({
    element: document.querySelector(".header-container"),
  });
    likeListener();
}
