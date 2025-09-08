
window.onload = function(){


      document.querySelector('#sbox input').addEventListener('keydown', search => {
      
     if (search.key === 'Enter') {
         window.location.href = `https://www.google.com/search?q=${encodeURIComponent(search.target.value)}`;
    }
    
    
  });

  const darkTheme = document.querySelector('#end1 a');

  darkTheme.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.toggle("lighttheme");



    if (document.body.classList.contains("lighttheme")) {
      darkTheme.textContent = "Dark theme: off";
    } 
    
    else {
      darkTheme.textContent = "Dark theme: on";
    }
  });

};




