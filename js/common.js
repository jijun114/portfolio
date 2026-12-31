
// Header 불러오기
fetch('components/header.html')
  .then(response => response.text())
  .then(data => {
    document.querySelector('#header').innerHTML = data;
  });

// Footer 불러오기
fetch('components/footer.html')
  .then(response => response.text())
  .then(data => {
    document.querySelector('#footer').innerHTML = data;
  });
