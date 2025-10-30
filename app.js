const themeToggle = document.querySelector(".theme-toggle");
const promptBtn = document.querySelector(".prompt-btn");
const generateBtn = document.querySelector(".generate-btn");
const promptInput = document.querySelector(".prompt-input");
const promptForm = document.querySelector(".prompt-form");
const modelSelect = document.querySelector("#model-select");
const countSelect = document.querySelector("#count-select");
const ratioSelect = document.querySelector("#ratio-select");
const gridGallery = document.querySelector(".gallery-grid");


const API_KEY="apiKey";



const examplePrompts = [
    "A mystical castle floating in the sky, connected by rainbow bridges with waterfalls cascading into the clouds",
    "A futuristic Tokyo street with neon holograms, cyber ninjas, and robots delivering food on flying scooters",
    "An enchanted winter village where snow glows in soft blue hues and reindeer pull sleds through twinkling lights",
    "A lost city deep in the jungle, covered in golden vines and glowing ancient runes on stone temples",
    "A Viking ship sailing through an icy fjord with northern lights glowing above and a sea serpent in the distance",
    "A time-traveling train passing through different eras, from the dinosaurs to a neon-lit cyberpunk future",
    "A mermaid festival under the ocean with jellyfish lanterns and bioluminescent creatures dancing around a coral stage",
    "A mysterious wizard's tower with floating orbs of light, magic potions, and spellbooks flying off the shelves",
    "A deep space station orbiting a black hole, with astronauts walking in zero gravity and alien traders visiting the market",
    "A desert oasis with golden sand dunes, ancient pyramids, and a magical genie emerging from a glowing lamp",
    "A Victorian-era laboratory filled with strange inventions, clockwork automatons, and green bubbling elixirs",
    "A dark enchanted forest where glowing fireflies reveal hidden paths leading to a secret fairy kingdom",
    "An epic battle between sky pirates on massive airships, firing cannons among swirling storm clouds",
    "A grand underground dwarven city carved into a glowing crystal cavern, with molten rivers and enormous golden forges",
    "A cosmic dragon soaring through a galaxy, with stars and nebulae reflecting off its shimmering, metallic scales",
    "A haunted carnival at midnight, with ghostly figures on a glowing carousel and a mischievous spirit running a game booth",
    "A peaceful Zen garden with koi ponds, bamboo groves, and a wise old monk meditating on a floating stone platform",
    "A spaceship crash-landed on an alien planet with glowing flora, strange creatures, and a mysterious ancient obelisk",
    "A fantasy tavern full of adventurers telling stories, a bard playing a lute, and a shadowy figure in the corner plotting something",
    "A snowy cabin deep in the mountains, with smoke curling from the chimney, warm candlelight inside, and a pack of wolves watching from the trees",
    "A futuristic underwater research facility with glass tunnels, glowing sea creatures, and a scientist discovering a hidden deep-sea civilization",
    "A neon-lit fantasy city where elves, dwarves, and cyber-enhanced beings coexist, with flying magic cars zooming through the sky",
    "A gothic vampire castle perched on a cliff, illuminated by the full moon, with bats circling above and eerie red mist rising from the ground",
    "A clockwork city powered by giant gears and steam, with floating air trams and mechanical birds soaring through the sky",
    "A forgotten temple hidden in an icy wasteland, with frozen warriors trapped in time and glowing crystals embedded in the walls",
    "A dreamlike landscape where gravity shifts, with floating islands, upside-down waterfalls, and massive celestial whales drifting through the sky",
    "A medieval alchemist’s workshop with bubbling potions, glowing crystals, and a giant spellbook open to an ancient, mysterious formula",
    "A hidden garden where giant glowing mushrooms grow, fireflies create constellations in the air, and a small fairy village thrives in the trees",
    "A towering treehouse village in the middle of a dense rainforest, with rope bridges, waterfalls, and lanterns lighting the paths at night",
    "A ghost ship drifting through the misty ocean, its sails tattered but glowing with eerie blue light, crewed by shadowy figures",
    "A cosmic forge where celestial blacksmiths craft weapons from stardust, surrounded by swirling galaxies and floating asteroids",
    "An ancient library hidden beneath a desert, with massive scrolls, golden statues of forgotten gods, and sand slowly drifting through the air",
    "A samurai warrior standing on a cliff at sunset, watching a storm approach over cherry blossom trees, his katana glowing with mystical energy",
    "A post-apocalyptic city overgrown with nature, where vines wrap around skyscrapers, animals roam freely, and survivors build treehouse settlements",
    "A neon cyber-dojo where futuristic warriors train with glowing katanas and cybernetic enhancements, surrounded by holographic landscapes",
    "A magical bakery where cakes float in the air, enchanted cookies giggle when eaten, and a friendly ghost serves customers with a smile",
    "A dragon-riding academy high above the clouds, where students practice aerial maneuvers while fire-breathing dragons weave through floating rings",
    "A futuristic utopian city with crystal spires, hover gardens, and a peaceful coexistence between humans and artificial intelligence beings",
    "A cursed pirate cove hidden in a dark jungle, with glowing treasure, haunted shipwrecks, and mischievous monkey spirits causing trouble",
    "A massive celestial tree whose roots stretch into the cosmos, where space travelers gather to hear the whispers of the universe",
    "A thunderstorm brewing over an ancient battlefield, where ghostly warriors rise from the ground to fight an endless, mythical war",
    "A robotic blacksmith in a volcanic forge, hammering a glowing plasma blade while molten lava flows beneath metal platforms",
    "A magical door floating in the middle of a starry void, leading to an unknown but wondrous world beyond its golden glow",
    "A surreal café where time flows differently, with floating teacups, cosmic baristas, and a mysterious menu that changes based on the customer's thoughts",
    "A lost world where dinosaurs and ancient civilizations coexist, with colossal stone statues and futuristic relics hidden in the jungle",
    "An ice palace made of shimmering blue crystal, guarded by giant snow leopards and enchanted frost spirits dancing in the halls",
    "A phoenix reborn in a fiery explosion, its golden feathers radiating light while the ashes swirl into new, magical forms",
    "A giant, abandoned amusement park overtaken by glowing plants and bioluminescent animals, where echoes of laughter still linger in the air",
  ];
  

themeToggle.addEventListener("click",()=>{
    const isDarkTheme = document.body.classList.toggle("dark-theme");
    themeToggle.querySelector("i").className = isDarkTheme ? "fa-solid fa-sun" : "fa-solid fa-moon";

})

promptBtn.addEventListener("click",()=>{
    const prompt = examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
    promptInput.value = prompt;
    promptInput.focus();
})

promptForm.addEventListener("submit",(e)=>{
    e.preventDefault();

    const selectedModel = modelSelect.value;
    const imageCount = parseInt(countSelect.value) || 1;
    const aspectRatio = ratioSelect.value || "1/1";
    const promptText = promptInput.value.trim();

    createImageCard(selectedModel,imageCount,aspectRatio,promptText);

})

const getImageDimensions = (aspectRatio, baseSize=512) => {
    const [width,height] = aspectRatio.split("/").map(Number);
    const scaleFactor = baseSize / Math.sqrt(width*height);

    let calculatedWidth = Math.round(width * scaleFactor);
    let calculatedHeight = Math.round(height * scaleFactor);

    calculatedHeight=Math.floor(calculatedHeight / 16) * 16;
    calculatedWidth=Math.floor(calculatedWidth / 16) * 16;

    return {width: calculatedWidth , height: calculatedHeight};

}

const updateImageCard = (imgIndex , imgUrl) => {
    const imgCard = document.getElementById(`img-card-${imgIndex}`);
    if(!imgCard) return;

    imgCard.classList.remove("loading");
    imgCard.innerHTML=`<img src="${imgUrl}" alt="" class="result-img">
                        <div class="img-overlay">
                            <a href="${imgUrl}" class="img-download-btn" download="${Date.now()}.png">
                                <i class="fa-solid fa-download"></i>
                            </a>
                        </div>`;
}

const generateImages = async (selectedModel,imageCount,aspectRatio,promptText) => {
    const MODEL_URL=`https://router.huggingface.co/hf-inference/models/${selectedModel}`;
    const {width, height} = getImageDimensions(aspectRatio);
    generateBtn.setAttribute("disabled" , "true");

    const imagePromises = Array.from({length: imageCount}, async(_,i) =>{
        try {
            const response = await fetch(MODEL_URL,{
                headers: {
                    Authorization:`Bearer ${API_KEY}`,
                    "Content-Type": "application/json",
                    // "x-use-cache": "false",
                },
                method: "POST",
                body: JSON.stringify({
                    inputs: promptText,
                    parameters: {width,height},
                    options: {wait_for_model: true, user_cache: false},
                }),
            });

            if(!response.ok) throw new Error((await response.json())?.error );
    
            const result = await response.blob();
            updateImageCard(i,URL.createObjectURL(result));
        } catch (error) {
            console.log(error);
            const imgCard = document.getElementById(`img-card-${i}`);
            imgCard.classList.replace("loading" , "error");
            imgCard.querySelector(".status-text").textContent="Generation failed!";

        }  

    })


    await Promise.allSettled(imagePromises); 
    generateBtn.removeAttribute("disabled");       
}

function createImageCard(selectedModel,imageCount,aspectRatio,promptText){
    gridGallery.innerHTML=``;

    for(let i=0; i<imageCount;i++){
        gridGallery.innerHTML += ` <div class="img-card loading" id="img-card-${i}" style="aspect-ratio: ${aspectRatio}">
        <div class="status-container">
            <div class="spinner"></div>
           <i class="fa-solid fa-triangle-exclamation"></i>
            <p class="status-text">Generating...</p>
        </div>
        
    </div>`;
    }

    generateImages(selectedModel,imageCount,aspectRatio,promptText);
   
}




