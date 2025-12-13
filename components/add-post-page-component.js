import { renderUploadImageComponent } from "./upload-image-component.js";
import { renderHeaderComponent } from "./header-component.js";
let imageUrl = "";

export const UpdateImageUrl = (newImageUrl) => {
  imageUrl = newImageUrl;
};
export function renderAddPostPageComponent({ appEl, onAddPostClick }) {
  const render = () => {
    // @TODO: Реализовать страницу добавления поста
    const appHtml = `
       <div class="page-container">
      <div class="header-container"></div>
      <div class="form">
        <h3 class="form-title">Добавить пост</h3>
        <div class="form-inputs">
          <div class="upload-image-container"></div>
          <textarea id="description" class="input textarea" placeholder="Описание поста"></textarea>
          <button class="button" id="add-button">Добавить</button>
        </div>
      </div>
    </div>
  `;
    appEl.innerHTML = appHtml;

    renderHeaderComponent({
      element: document.querySelector(".header-container"),
    });

    renderUploadImageComponent({
      element: document.querySelector(".upload-image-container"),
      onImageUrlChange: UpdateImageUrl,
    });

    document.getElementById("add-button").addEventListener("click", () => {
      const descriptionImg = document.getElementById("description").value;
      if (!imageUrl) {
        return alert("Загрузите фото");
      }
      if (!descriptionImg) {
        return alert("Опишите изображение");
      }
      onAddPostClick({
        description: descriptionImg,
        imageUrl: imageUrl,
      });
    });
  };
  render();
}
