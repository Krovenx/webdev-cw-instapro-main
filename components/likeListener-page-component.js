
export function likeListener() {

  const likeButtons = document.querySelectorAll('.like-button');

  likeButtons.forEach(button => {

    button.addEventListener('click', function() {

      const countElement = this.parentElement.querySelector('strong');
      const imgElement = this.querySelector('img');
      
      let currentCount = Number(countElement.textContent);
      if (imgElement.src.includes('not-active')) {
        currentCount += 1;
        imgElement.src = "./assets/images/like-active.svg"; 
      } else {
        currentCount -= 1; 
        imgElement.src = "./assets/images/like-not-active.svg"; 
      }
      countElement.textContent = currentCount;
    });
  });
}