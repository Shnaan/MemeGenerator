document.addEventListener('DOMContentLoaded',function(){
const memesContainer = document.getElementById("memes-container");
const imageUrl = document.getElementById("image-url");
const textTop = document.getElementById("text-on-top");
const textBottom = document.getElementById("text-on-bottom");

  document.querySelector('form').addEventListener('submit', function(event) {
      //override default form submit event
        event.preventDefault();
        console.log();

        //add new meme to memes container
    memesContainer.append(create_meme(imageUrl.value,textTop.value,textBottom.value));
               //reset form input fields
                event.target.reset();


           });

    memesContainer.addEventListener('dblclick',function(event){
        console.log('inside memecontainer',event.target);
      if (event.target.tagName==='IMG'){
        console.log(event.target.parentElement);
           event.target.parentElement.remove();
      }

    });






});

// function  return meme: create meme elements add all in image frame div
function create_meme(imageUrl,topText,bottomText){
let image_frame = document.createElement('div');
let image = document.createElement('img');
let top_div = document.createElement('div');
let top_text = document.createElement('h2');
let bottom_div = document.createElement('div');
let bottom_text = document.createElement('h2');

image.src = imageUrl;
top_div.classList.add('image-top-text');
top_text.innerText = topText;
top_div.append(top_text);
bottom_div.classList.add('image-bottom-text');
bottom_text.innerText = bottomText;
bottom_div.append(bottom_text);
image_frame.classList.add('image-frame');
image_frame.append(image);
image_frame.append(top_div);
image_frame.append(bottom_div);


return image_frame;


}